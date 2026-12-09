/* =========================================================
   Hero 3D stage — a surreal object that breathes.
   Uses Three.js (local copy: assets/js/vendor/three.min.js).
   Falls back to the CSS 3D cube when WebGL is unavailable.
   ========================================================= */
(function () {
  "use strict";

  const canvas = document.getElementById("scene3d");
  const stage = document.getElementById("stage3d");
  if (!canvas || !stage) return;

  const hudRot = document.getElementById("hud-rot");
  const hudMode = document.getElementById("hud-mode");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const fallback = (why) => {
    stage.classList.add("is-fallback");
    if (hudMode) hudMode.textContent = "CSS3D";
    if (window.console && console.info) console.info("[scene3d] fallback:", why);
  };

  if (!window.THREE) return fallback("three.js did not load");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch (err) {
    return fallback("webgl unavailable");
  }
  if (!renderer.getContext()) return fallback("empty webgl context");

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6.9);

  const root = new THREE.Group();
  scene.add(root);

  /* --- core: an organic crystal that pulses --- */
  const blobGeo = new THREE.IcosahedronGeometry(1.16, 3);
  const base = blobGeo.attributes.position.array.slice(0);
  const blobMat = new THREE.MeshStandardMaterial({
    color: 0x95cba9,
    roughness: 0.66,
    metalness: 0.02,
    flatShading: true
  });
  const blob = new THREE.Mesh(blobGeo, blobMat);
  root.add(blob);

  /* --- wireframe cage (futuristic) --- */
  const cageGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.72, 1));
  const cage = new THREE.LineSegments(
    cageGeo,
    new THREE.LineBasicMaterial({ color: 0x14211b, transparent: true, opacity: 0.3 })
  );
  root.add(cage);

  /* --- thin rings: terracotta + sky --- */
  const ringA = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.012, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0xe88d67, transparent: true, opacity: 0.85 })
  );
  ringA.rotation.set(Math.PI / 2.3, 0.4, 0);
  root.add(ringA);

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(1.88, 0.01, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x14211b, transparent: true, opacity: 0.28 })
  );
  ringB.rotation.set(0.6, Math.PI / 2.6, 0.2);
  root.add(ringB);

  /* --- small satellites --- */
  const sat = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 20, 16),
    new THREE.MeshStandardMaterial({ color: 0xa7d8f2, roughness: 0.3, flatShading: true })
  );
  scene.add(sat);

  const sat2 = new THREE.Mesh(
    new THREE.TetrahedronGeometry(0.19, 0),
    new THREE.MeshStandardMaterial({ color: 0xe88d67, roughness: 0.5, flatShading: true })
  );
  scene.add(sat2);

  /* --- lighting --- */
  scene.add(new THREE.AmbientLight(0xfafcfb, 0.4));
  const key = new THREE.DirectionalLight(0xffffff, 0.72);
  key.position.set(4, 5, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xa7d8f2, 0.45);
  fill.position.set(-5, -2, 3);
  scene.add(fill);
  const rim = new THREE.PointLight(0xe88d67, 0.9, 12);
  rim.position.set(-2.5, 3.5, -3);
  scene.add(rim);

  /* --- pointer: rotation + camera parallax --- */
  let px = 0, py = 0;          // target (-1..1)
  let tx = 0, ty = 0;          // nilai halus
  const onPointer = (e) => {
    px = (e.clientX / window.innerWidth) * 2 - 1;
    py = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  /* --- size --- */
  const resize = () => {
    const r = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener("resize", resize);

  /* --- pause while off screen --- */
  let visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => entries.forEach((en) => { visible = en.isIntersecting; }),
      { threshold: 0.02 }
    ).observe(stage);
  }

  const clock = new THREE.Clock();
  let frame = 0;
  let rotShown = -999;

  const tick = () => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;

    const t = clock.getElapsedTime();
    tx += (px - tx) * 0.05;
    ty += (py - ty) * 0.05;

    if (!reduce) {
      /* surface morph: layered sine waves = organic but ordered */
      const pos = blobGeo.attributes.position;
      const arr = pos.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i], by = base[i + 1], bz = base[i + 2];
        const r = 1
          + 0.11 * Math.sin(2.1 * bx + t * 1.1)
          + 0.09 * Math.cos(1.7 * by + t * 0.85)
          + 0.06 * Math.sin(2.6 * bz - t * 0.65);
        arr[i] = bx * r;
        arr[i + 1] = by * r;
        arr[i + 2] = bz * r;
      }
      pos.needsUpdate = true;

      root.rotation.y = t * 0.28 + tx * 0.6;
      root.rotation.x = -0.18 + ty * 0.34;
      root.position.y = Math.sin(t * 0.8) * 0.06;

      cage.rotation.y = -t * 0.14;
      cage.rotation.z = t * 0.05;
      ringA.rotation.z = t * 0.22;
      ringB.rotation.x = 0.6 + t * 0.17;

      const a1 = t * 0.6;
      sat.position.set(Math.cos(a1) * 2.15, Math.sin(a1) * 1.1, Math.sin(a1) * 1.7);
      const a2 = t * 0.42 + 2.1;
      sat2.position.set(Math.sin(a2) * 1.9, Math.cos(a2) * 1.6, Math.cos(a2) * 1.3);
      sat2.rotation.set(t * 0.9, t * 0.7, 0);
    }

    camera.position.x = tx * 0.32;
    camera.position.y = -ty * 0.24;
    camera.lookAt(0, 0, 0);

    if (hudRot && frame % 6 === 0) {
      let deg = (root.rotation.y * 180) / Math.PI;
      deg = ((deg % 360) + 360) % 360;
      const shown = Math.round(deg * 10) / 10;
      if (shown !== rotShown) {
        rotShown = shown;
        hudRot.textContent = shown.toFixed(1).padStart(5, "0");
      }
    }
    frame++;

    renderer.render(scene, camera);
  };

  /* render one static frame first so there is never an empty box */
  renderer.render(scene, camera);
  if (reduce) window.addEventListener("resize", () => renderer.render(scene, camera));
  else requestAnimationFrame(tick);

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    fallback("webgl context lost");
  });
})();
