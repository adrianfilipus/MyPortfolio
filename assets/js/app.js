/* =========================================================
   View logic: builds category sections, project cards, navigation,
   the detail modal, plus interactions (custom cursor, card tilt,
   index preview, reactive marquee).
   You never need to touch this file to add a project — edit data.js.
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* thumbnail / portrait come straight from data.js (static site, no upload panel) */
  const photoFor = (p) => p.thumb;
  const aboutPhoto = () => SITE.photo;

  const esc = (str) =>
    String(str == null ? "" : str).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  /* ---------- site copy ---------- */
  $$("[data-site]").forEach((el) => {
    const key = el.getAttribute("data-site");
    if (SITE[key]) el.textContent = SITE[key];
  });
  const allProjectsLink = String(SITE.allProjectsLink || "").trim();
  if (allProjectsLink) {
    $$("[data-all-projects-link]").forEach((link) => {
      link.href = allProjectsLink;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }
  $("#year").textContent = new Date().getFullYear();

  /* ---------- hero title: first word solid, the rest outlined ---------- */
  const words = String(SITE.name || "").trim().split(/\s+/).filter(Boolean);
  const nameEl = $('[data-hero-name="name"]');
  const lastEl = $('[data-hero-name="last"]');
  if (nameEl && lastEl) {
    if (words.length > 1) {
      lastEl.textContent = words.slice(1).join(" ");
    } else if (words.length === 1) {
      nameEl.textContent = words[0];
      lastEl.textContent = "Portfolio";
    }
    if (words.length) nameEl.textContent = words[0];
  }

  /* ---------- navigation ---------- */
  const navList = $("#nav-list");
  navList.innerHTML =
    CATEGORIES.map(
      (c) =>
        `<li><a href="#cat-${esc(c.id)}"><span class="nav-no">${esc(c.no)}</span>${esc(c.title)}</a></li>`
    ).join("") +
    `<li><a href="#about"><span class="nav-no">05</span>About</a></li>` +
    `<li><a href="#contact"><span class="nav-no">06</span>Contact</a></li>`;

  const navToggle = $("#nav-toggle");
  const siteNav = $("#site-nav");
  const closeNav = () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  };
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  siteNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeNav();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && siteNav.classList.contains("is-open")) closeNav();
  });

  /* ---------- index list + preview that follows the cursor ---------- */
  const countBy = (id) => PROJECTS.filter((p) => p.cat === id).length;
  const firstOf = (id) => PROJECTS.find((p) => p.cat === id);

  $("#toc").innerHTML = CATEGORIES.map((c) => {
    const first = firstOf(c.id);
    return `
    <li class="toc__row" data-accent="${esc(c.accent)}" data-preview="${esc(first ? photoFor(first) : "")}">
      <a href="#cat-${esc(c.id)}">
        <span class="toc__no">${esc(c.no)}</span>
        <span class="toc__title">${esc(c.title)}</span>
        <span class="toc__kicker">${esc(c.kicker)}</span>
        <span class="toc__count">${countBy(c.id)} projects</span>
        <span class="toc__arrow" aria-hidden="true">&rarr;</span>
      </a>
    </li>`;
  }).join("");

  const preview = $("#toc-preview");
  const previewImg = $("#toc-preview-img");
  if (fine && !reduce && preview) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      preview.style.setProperty("--px", cx + "px");
      preview.style.setProperty("--py", cy + "px");
      raf = requestAnimationFrame(loop);
    };
    $$(".toc__row").forEach((row) => {
      row.addEventListener("pointerenter", () => {
        const src = row.getAttribute("data-preview");
        if (!src) return;
        previewImg.src = src;
        preview.classList.add("is-on");
        if (!raf) loop();
      });
      row.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
    });
    document.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
    });
    document.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
  }

  /* ---------- one section per category ---------- */
  const sections = $("#work-sections");
  sections.innerHTML = CATEGORIES.map((c) => {
    const items = PROJECTS.filter((p) => p.cat === c.id);
    const cards = items.length
      ? items
          .map(
            (p, i) => `
        <article class="card${p.previewVideo ? " card--video-preview" : ""}" data-accent="${esc(c.accent)}">
          <button class="card__open" type="button" data-project="${esc(p.id)}"
                  aria-label="View project detail: ${esc(p.title)}"></button>
          <figure class="card__media" data-thumb-fit="${esc(p.thumbFit || "cover")}">
            <img src="${esc(photoFor(p))}" alt="Thumbnail for ${esc(p.title)}" loading="lazy" width="800" height="600">
            ${p.previewVideo ? `<video class="card__video-preview" muted loop playsinline preload="none" aria-hidden="true"><source src="${esc(p.previewVideo)}" type="video/mp4"></video>` : ""}
            <span class="card__idx" aria-hidden="true">${esc(c.no)}.${String(i + 1).padStart(2, "0")}</span>
          </figure>
          <div class="card__body">
            <h3 class="card__title">${esc(p.title)}</h3>
            <p class="card__meta"><span>${esc(p.client)}</span><span>${esc(p.year)}</span></p>
            <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
          <span class="card__cue" aria-hidden="true">&nearr;</span>
        </article>`
          )
          .join("")
      : `<p class="cat__empty">No projects in this category yet.</p>`;

    return `
    <section class="cat" id="cat-${esc(c.id)}" data-accent="${esc(c.accent)}" aria-labelledby="h-${esc(c.id)}">
      <div class="wrap">
        <header class="cat__head">
          <span class="cat__no" aria-hidden="true">${esc(c.no)}</span>
          <div class="cat__titles">
            <p class="cat__kicker">${esc(c.kicker)}</p>
            <h2 class="cat__title" id="h-${esc(c.id)}">${esc(c.title)}</h2>
          </div>
          <p class="cat__desc">${esc(c.description)}</p>
          <span class="cat__count">${items.length} projects</span>
        </header>
        <div class="grid">${cards}</div>
      </div>
    </section>`;
  }).join("");

  $$(".card--video-preview").forEach((card) => {
    const video = $(".card__video-preview", card);
    const playPreview = () => {
      const playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch((error) => {
          if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("Could not play the bumper card preview.", error);
          }
        });
      }
    };
    const stopPreview = () => {
      video.pause();
      if (video.readyState > 0) video.currentTime = 0;
    };

    card.addEventListener("pointerenter", playPreview);
    card.addEventListener("pointerleave", stopPreview);
    card.addEventListener("focusin", playPreview);
    card.addEventListener("focusout", stopPreview);
  });

  /* ---------- about ---------- */
  $("#about-text").innerHTML = (SITE.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#about-tools").innerHTML = (SITE.tools || []).map((t) => `<li>${esc(t)}</li>`).join("");
  $("#about-stats").innerHTML = (SITE.stats || [])
    .map((s) => `<div class="stat"><dt>${esc(s.label)}</dt><dd>${esc(s.num)}</dd></div>`)
    .join("");
  if (aboutPhoto()) {
    const fig = $("#about-photo");
    fig.innerHTML = `<img src="${esc(aboutPhoto())}" alt="Portrait of ${esc(SITE.name)}" width="600" height="750">`;
  }

  /* ---------- contact ---------- */
  const digits = (v) => String(v || "").replace(/[^0-9]/g, "");
  const handle = (v) => String(v || "").replace(/^@/, "").replace(/^https?:\/\/(www\.)?/, "");
  const contacts = [];
  if (SITE.contact) {
    if (SITE.contact.email)
      contacts.push({ label: "Email", value: SITE.contact.email, href: "mailto:" + SITE.contact.email });
    if (SITE.contact.whatsapp)
      contacts.push({
        label: "WhatsApp",
        value: "+" + digits(SITE.contact.whatsapp),
        href: "https://wa.me/" + digits(SITE.contact.whatsapp)
      });
    if (SITE.contact.instagram)
      contacts.push({
        label: "Instagram",
        value: SITE.contact.instagram,
        href: "https://instagram.com/" + handle(SITE.contact.instagram)
      });
    if (SITE.contact.behance)
      contacts.push({
        label: "Behance",
        value: SITE.contact.behance,
        href: "https://" + handle(SITE.contact.behance)
      });
    if (SITE.contact.linkedin)
      contacts.push({
        label: "LinkedIn",
        value: SITE.contact.linkedin,
        href: "https://www.linkedin.com/in/adrian-filipus-putra-tarigan-003aa0289/" + handle(SITE.contact.linkedin)
      });
  }
  const contactIcons = {
    Email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m4 7 8 6 8-6"/></svg>',
    WhatsApp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.4-4.1a8.2 8.2 0 1 1 14.8-4.4Z"/><path d="M9 8.5c.3-.5.6-.5.9-.5l.8 1.8c.1.3 0 .5-.4.9l-.5.5c.7 1.4 1.7 2.4 3.1 3.1l.5-.6c.3-.3.6-.4.9-.2l1.7.8c.3.2.3.5.2.8-.2.7-.9 1.3-1.6 1.4-1.4.2-3.5-1-5.2-2.7-1.7-1.7-2.9-3.8-2.7-5.2.1-.5 1-1.3 1.3-1.1Z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" class="contact__icon-dot"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5.5v.1M10 19v-5.2a3 3 0 0 1 6 0V19M10 10v9"/></svg>'
  };
  $("#contact-list").innerHTML = contacts
    .map(
      (c) => `
      <li class="contact__row">
        <a href="${esc(c.href)}" target="_blank" rel="noopener">
          <span class="contact__label" role="img" aria-label="${esc(c.label)}" title="${esc(c.label)}">${contactIcons[c.label] || esc(c.label)}</span>
          <span class="contact__value">${esc(c.value)}</span>
          <span class="contact__arrow" aria-hidden="true">&nearr;</span>
        </a>
      </li>`
    )
    .join("");

  /* ---------- project detail modal ---------- */
  const modal = $("#modal");
  const panel = $(".modal__panel", modal);
  let lastFocus = null;

  function openModal(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    const cat = CATEGORIES.find((c) => c.id === p.cat) || { title: "", no: "" };

    const modalImage = $("#modal-img");
    const modalVideo = $("#modal-video");
    const modalAudio = $("#modal-audio");
    $(".modal__media").dataset.thumbFit = p.thumbFit || "cover";
    $$(".card__video-preview").forEach((video) => video.pause());
    modalVideo.pause();
    modalVideo.hidden = true;
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalAudio.pause();
    modalAudio.hidden = true;
    modalAudio.removeAttribute("src");
    modalAudio.load();
    modalImage.hidden = false;
    modalImage.src = photoFor(p);
    modalImage.alt = "Thumbnail for " + p.title;
    if (p.previewVideo) {
      modalImage.hidden = true;
      modalVideo.hidden = false;
      modalVideo.src = p.previewVideo;
      modalVideo.load();
    } else if (p.audio) {
      modalAudio.hidden = false;
      modalAudio.src = p.audio;
      modalAudio.load();
    }
    $("#modal-kicker").textContent = cat.no ? cat.no + " — " + cat.title : cat.title;
    $("#modal-media-tag").textContent = p.audio ? "AUDIO AD" : "FRAME " + (cat.no || "00");
    $("#modal-title").textContent = p.title;
    $("#modal-desc").textContent = p.desc || "";
    const fact = (id, value) => {
      const dd = $("#" + id);
      dd.textContent = value || "";
      const row = dd.parentElement;
      row.hidden = !value;
    };
    fact("modal-client", p.client);
    fact("modal-year", p.year);
    fact("modal-role", p.role);
    fact("modal-tools", (p.tools || []).join(", "));
    $("#modal-tags").innerHTML = (p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");

    const link = $("#modal-link");
    if (p.link) {
      link.href = p.link;
      link.hidden = false;
    } else {
      link.hidden = true;
      link.removeAttribute("href");
    }

    panel.setAttribute("data-accent", cat.accent || "sky");
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("is-locked");
    if (p.previewVideo) {
      const playback = modalVideo.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch((error) => {
          if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
            console.error("Could not play the bumper project preview.", error);
          }
        });
      }
    }
    requestAnimationFrame(() => modal.classList.add("is-open"));
    panel.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    const modalVideo = $("#modal-video");
    modalVideo.pause();
    if (modalVideo.readyState > 0) modalVideo.currentTime = 0;
    const modalAudio = $("#modal-audio");
    modalAudio.pause();
    if (modalAudio.readyState > 0) modalAudio.currentTime = 0;
    setTimeout(() => {
      modal.hidden = true;
    }, 260);
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-project]");
    if (openBtn) {
      openModal(openBtn.getAttribute("data-project"));
      return;
    }
    if (e.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "Tab" && !modal.hidden) {
      const focusables = $$("button, a[href]", panel).filter((el) => !el.hidden);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- nav highlight + reveal on scroll ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    const revealables = $$(".card, .sec-head, .cat__head, .about__aside, .about__body, .contact__title, .contact__lead, .contact__row, .toc__row");
    revealables.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 6, 5) * 55 + "ms";
    });
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            entry.target.style.transitionDelay = "";
            revealObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealables.forEach((el) => revealObs.observe(el));
  }

  const navLinks = $$("#nav-list a");
  const watched = [$("#work"), $("#about"), $("#contact")].concat(
    CATEGORIES.map((c) => document.getElementById("cat-" + c.id))
  ).filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            const on = a.getAttribute("href") === "#" + id;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    watched.forEach((s) => spy.observe(s));
  }

  const head = $("#site-head");
  const progressBar = $("#progress-bar");
  const marqueeTrack = $("#marquee-track");
  let lastY = window.scrollY;
  let velocity = 0;

  const onScroll = () => {
    const y = window.scrollY;
    head.classList.toggle("is-scrolled", y > 24);
    velocity = clamp(y - lastY, -60, 60);
    lastY = y;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- marquee: always moving, faster while scrolling ---------- */
  if (marqueeTrack && !reduce) {
    let x = 0;
    let speed = 0.55;
    let loopW = 0;
    const measure = () => {
      const k = marqueeTrack.children;
      loopW = k.length > 8 ? k[8].offsetLeft - k[0].offsetLeft : marqueeTrack.scrollWidth / 2;
    };
    measure();
    window.addEventListener("resize", measure);
    const step = () => {
      speed += ((0.55 + Math.abs(velocity) * 0.16) - speed) * 0.08;
      velocity *= 0.9;
      x -= speed;
      if (loopW > 0 && Math.abs(x) >= loopW) x += loopW;
      marqueeTrack.style.transform = "translate3d(" + x + "px,0,0)";
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- cursor: gloved index finger ---------- */
  if (fine && !reduce) {
    const cursor = $("#cursor");
    const hand = cursor ? cursor.querySelector(".cursor__hand") : null;
    if (cursor && hand) {
      document.body.classList.add("has-cursor");

      /* hotspot = the fingertip inside the svg viewBox */
      const HOT = { x: 7, y: 6 };
      let cx = window.innerWidth / 2;
      let cy = window.innerHeight / 2;
      let shown = false;

      const place = () => {
        cursor.style.transform =
          "translate3d(" + (cx - HOT.x).toFixed(1) + "px," + (cy - HOT.y).toFixed(1) + "px,0)";
      };

      document.addEventListener(
        "pointermove",
        (e) => {
          cx = e.clientX;
          cy = e.clientY;
          if (!shown) {
            shown = true;
            cursor.classList.add("is-on");
            place();
          }
          place();
        },
        { passive: true }
      );

      document.addEventListener("pointerleave", () => cursor.classList.remove("is-on"));
      document.addEventListener("pointerenter", () => {
        if (shown) cursor.classList.add("is-on");
      });

      /* hover: anything clickable */
      const hoverables = "a, button, input, label, [role='button'], [data-project]";
      document.addEventListener(
        "pointerover",
        (e) => {
          if (e.target.closest && e.target.closest(hoverables)) {
            document.body.classList.add("cursor-hover");
          }
        },
        { passive: true }
      );
      document.addEventListener(
        "pointerout",
        (e) => {
          const to = e.relatedTarget;
          if (!to || !to.closest || !to.closest(hoverables)) {
            document.body.classList.remove("cursor-hover");
          }
        },
        { passive: true }
      );

      /* press: the glove pushes down */
      document.addEventListener("pointerdown", () => document.body.classList.add("cursor-press"));
      document.addEventListener("pointerup", () => document.body.classList.remove("cursor-press"));
      document.addEventListener("pointercancel", () => document.body.classList.remove("cursor-press"));
      window.addEventListener("blur", () => document.body.classList.remove("cursor-press"));
    }
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && !reduce) {
    $$("[data-magnet]").forEach((el) => {
      const strength = 10;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform =
          "translate(" + (dx * strength).toFixed(2) + "px," + (dy * strength).toFixed(2) + "px)";
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------- cards: 3D tilt that follows the cursor ---------- */
  if (fine && !reduce) {
    $$(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (px * 10).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * 10).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }

  /* ---------- surreal eye following the cursor ---------- */
  const eye = $("#eye");
  if (eye && fine && !reduce) {
    document.addEventListener(
      "pointermove",
      (e) => {
        const r = eye.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = clamp((e.clientX - cx) / 260, -1, 1);
        const dy = clamp((e.clientY - cy) / 200, -1, 1);
        eye.style.setProperty("--eye-x", dx.toFixed(3));
        eye.style.setProperty("--eye-y", dy.toFixed(3));
      },
      { passive: true }
    );
  }
})();
