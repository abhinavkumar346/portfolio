/* ==========================================================================
   app.js — reusable components (classic script, works without a server)
   Modal · createWheel (expandable square cards) · card builders · Education · Gallery · page chrome
   ========================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);

  /** Tiny DOM helper: h("div", {class:"x", text:"hi", onclick:fn, "aria-label":"y"}, child, ...) */
  function h(tag, props = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && e.append(c));
    return e;
  }
  const chips = (list) => h("div", { class: "chips" }, list.map((t) => h("span", { class: "chip", text: t })));
  const ext = (href, text, cls = "btn btn--ghost btn--sm") =>
    h("a", { class: cls, href, target: "_blank", rel: "noopener noreferrer", text, "aria-label": text.replace("↗", "") + "(opens in a new tab)" });

  /* ---------------- Modal (native <dialog>: focus trap, Esc, aria-modal for free) ---------------- */
  const Modal = (() => {
    const dlg = $("#modal"), title = $("#modal-title"), body = $("#modal-body");
    $(".modal__close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // backdrop click
    dlg.addEventListener("close", () => { document.body.style.overflow = ""; body.replaceChildren(); });
    return {
      open(heading, ...nodes) {
        title.textContent = heading; body.replaceChildren(...nodes);
        document.body.style.overflow = "hidden"; dlg.showModal(); body.scrollTop = 0;
      },
    };
  })();

  /** Image viewer content: the original image, never cropped or filtered. */
  const viewer = (src, alt, maxH) => h("img", { src, alt, style: `max-height:${maxH};width:auto;max-width:100%` });

  /* ---------------- Expandable wheel ----------------
     Rows are CSS grids. Expanding a card animates grid-template-columns, so the other cards in the
     row shrink and reflow instead of being overlapped. Hover (mouse), tap (touch), focus (keyboard).
     Below 640px the cards stack and expand vertically instead. */
  function createWheel(root, items, build, cols, fr = 2.1) {
    const mqLg = matchMedia("(min-width:1000px)"), mqMd = matchMedia("(min-width:640px)");
    let active = null, lastPointer = "mouse";
    const perRow = () => (mqLg.matches ? cols.lg : mqMd.matches ? cols.md : 1);
    const track = (n, idx) => Array.from({ length: n }, (_, k) => `minmax(0,${k === idx ? fr : 1}fr)`).join(" ");

    function close() {
      if (!active) return;
      const { card, row, n } = active;
      card.classList.remove("is-open"); if (card.tagName !== "A") card.setAttribute("aria-expanded", "false");
      if (n > 1) row.style.gridTemplateColumns = track(n, -1);
      active = null;
    }
    function open(card, row, j, n) {
      if (active && active.card === card) return;
      close();
      card.classList.add("is-open"); if (card.tagName !== "A") card.setAttribute("aria-expanded", "true");
      if (n > 1) row.style.gridTemplateColumns = track(n, j);
      active = { card, row, n };
    }
    function render() {
      close();
      const n = perRow();
      root.classList.toggle("is-stack", n === 1);
      root.replaceChildren();
      for (let i = 0; i < items.length; i += n) {
        const row = h("div", { class: "row" });
        row.style.setProperty("--n", n);
        row.style.gridTemplateColumns = track(n, -1);
        items.slice(i, i + n).forEach((item, j) => {
          const card = build(item);
          card.tabIndex = 0; if (card.tagName !== "A") card.setAttribute("aria-expanded", "false");
          card.addEventListener("pointerdown", (e) => (lastPointer = e.pointerType));
          card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && n > 1) open(card, row, j, n); });
          card.addEventListener("focusin", () => { if (card.matches(":focus-visible")) open(card, row, j, n); });
          card.addEventListener("click", (e) => {
            if (e.target.closest("a,button")) return;
            if (lastPointer !== "mouse" || n === 1) active && active.card === card ? close() : open(card, row, j, n);
          });
          card.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
            if ((e.key === "Enter" || e.key === " ") && e.target === card && card.tagName !== "A") { e.preventDefault(); active && active.card === card ? close() : open(card, row, j, n); }
          });
          row.append(card);
        });
        row.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && active && active.row === row) close(); });
        root.append(row);
      }
    }
    mqLg.addEventListener("change", render); mqMd.addEventListener("change", render);
    render();
  }

  /* ---------------- Card builders ---------------- */
  const iconImg = (f) => h("img", { class: "card__icon", src: "assets/icons/" + f, alt: "", loading: "lazy", width: 34, height: 34 });

  const skillCard = (c) => h("article", { class: "card card--skill", "aria-label": c.name + " skills" },
    h("div", { class: "card__head" },
      h("div", { class: "card__art" }, h("img", { src: "assets/logos/skills/" + c.logo, alt: "", width: 72, height: 72 })),
      h("h3", { class: "card__title", text: c.name }), h("p", { class: "card__kicker", text: c.items.length + " technologies" })),
    h("div", { class: "card__more" }, h("div", {}, h("div", { class: "logos" },
      c.items.map(([name, file]) => h("figure", {}, h("img", { src: "assets/icons/" + file, alt: "", loading: "lazy" }), h("figcaption", { text: name })))))));

  const certCard = (c) => h("article", { class: "card card--cert", "aria-label": c.title },
    h("div", { class: "card__head" }, iconImg("coursera.svg"), h("h3", { class: "card__title", text: c.title }), h("p", { class: "card__kicker", text: c.issuer })),
    h("div", { class: "card__more" }, h("div", {},
      h("p", { text: c.date + " — " + c.blurb }),
      h("div", { class: "actions" },
        h("button", { class: "btn btn--sm", text: "View certificate", "aria-label": "View certificate: " + c.title,
          onclick: () => Modal.open(c.title, viewer(c.image, "Certificate of completion: " + c.title + ", " + c.issuer, "72vh"),
            c.pdf ? h("div", { class: "meta" }, ext(c.pdf, "Open original PDF")) : "")}),
        ext(c.verify, "Verify ↗")))));

  const projectCard = (p) => h("article", { class: "card card--proj", "aria-label": p.name },
    h("div", { class: "card__head" }, iconImg(p.icon), h("h3", { class: "card__title", text: p.name })),
    h("p", { class: "card__short", text: p.short }), chips(p.tech),
    h("div", { class: "card__more" }, h("div", {}, h("div", { class: "actions" },
      h("button", { class: "btn btn--sm", text: "Project details", "aria-label": "Project details: " + p.name,
        onclick: () => Modal.open(p.name, h("p", { text: p.short }), p.more.map((t) => h("p", { text: t })), chips(p.tech),
          h("div", { class: "meta" }, ext(p.repo, "View repository on GitHub ↗", "btn btn--sm"))) }),
      ext(p.repo, "GitHub ↗")))));

  /* ---------------- Education (rectangular cards, expand vertically inside the grid) ---------------- */
  function educationCard(e) {
    const marksTable = (m) => {
      const main = m.subjects.filter((x) => !x[2]);
      const overall = (main.reduce((t, x) => t + x[1], 0) / main.length).toFixed(1);
      const tr = (name, value) => h("tr", {}, h("th", { scope: "row", text: name }), h("td", { text: value }));
      return h("table", { class: "marks" },
        h("caption", { text: m.label }),
        h("thead", {}, h("tr", {}, h("th", { scope: "col", text: "Subject" }), h("th", { scope: "col", text: "Percentage" }))),
        h("tbody", {}, m.subjects.map(([name, mark, extra]) => tr(name + (extra ? " (additional)" : ""), mark + "%"))),
        h("tfoot", {}, tr("Overall (" + main.length + " main subjects)", overall + "%")));
    };
    const showMarks = () => Modal.open(e.name + " — marks", ...e.marks.map(marksTable));
    /* Semester grades: the timeline steps double as tabs; pick a semester to see its subjects and grades. */
    const showGrades = () => {
      const TOTAL = 8, done = e.grades.length;
      const panel = h("div", { class: "gr__panel", role: "tabpanel", tabindex: 0 });
      const steps = [];
      const gradeTable = (g) => h("table", { class: "marks gr__table" },
        h("caption", { text: g.label + " · " + g.term }),
        h("thead", {}, h("tr", {}, h("th", { scope: "col", text: "Subject" }), h("th", { scope: "col", text: "Code" }), h("th", { scope: "col", text: "Grade" }))),
        h("tbody", {}, g.subjects.map(([n, c, gr]) => h("tr", {}, h("th", { scope: "row", text: n }), h("td", { class: "gr__code", text: c }),
          h("td", {}, h("span", { class: "gr__pill gr__pill--" + gr, text: gr }))))));
      const select = (i) => {
        steps.forEach((b, k) => { if (b) { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; } });
        panel.setAttribute("aria-labelledby", "gr-tab-" + i); panel.replaceChildren(gradeTable(e.grades[i]),
          h("p", { class: "gr__note", text: "Grade symbols are shown exactly as on the academic portal. All subjects: Completed with Success." }));
      };
      const line = h("ol", { class: "gr__timeline", role: "tablist", "aria-label": "Semesters, August 2024 to August 2028" });
      for (let i = 0; i < TOTAL; i++) {
        const g = e.grades[i], isNext = i === done;
        const state = g ? "Completed" : isNext ? "Current" : "Upcoming";
        const label = g ? g.label.replace("Semester ", "Sem ") : "Sem " + (i + 1);
        const term = g ? g.term : ["Autumn", "Spring"][i % 2] + " " + (2024 + Math.floor(i / 2)) + "–" + String(25 + Math.floor(i / 2));
        const b = h("button", { class: "gr__step gr__step--" + state.toLowerCase(), type: "button", role: "tab", id: "gr-tab-" + i, disabled: g ? null : "", "aria-selected": "false", tabindex: -1,
          "aria-label": label + ", " + term + ", " + state, onclick: () => select(i) },
          h("span", { class: "gr__dot", "aria-hidden": "true" }), h("b", { text: label }), h("small", { text: term }), h("em", { text: state }));
        steps.push(g ? b : null); line.append(h("li", {}, b));
      }
      line.addEventListener("keydown", (ev) => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        const cur = steps.findIndex((b) => b && b.getAttribute("aria-selected") === "true");
        const n = Math.min(done - 1, Math.max(0, cur + (ev.key === "ArrowRight" ? 1 : -1)));
        select(n); steps[n].focus(); ev.preventDefault();
      });
      Modal.open(e.name + " — grades", line, panel); select(done - 1);
    };
    const logo = h("img", { class: "edu__logo", src: e.logo, alt: e.marks ? "" : e.logoAlt, width: 60, height: 60 });
    const card = h("article", { class: "card", tabindex: 0, "aria-label": e.name, "aria-expanded": "false" },
      h("div", { class: "edu__top" },
        e.marks ? h("button", { class: "edu__logo-btn", "aria-label": e.logoAlt + " — view Class X and XII marks", onclick: showMarks }, logo) : logo,
        h("div", {}, h("h3", { text: e.name }), h("p", { class: "place", text: e.place }))),
      h("p", { class: "deg", text: e.summary }),
      h("div", { class: "edu__more" }, h("div", {},
        h("dl", {}, e.details.map(([k, v]) => h("div", {}, h("dt", { text: k }), h("dd", { text: v })))),
        e.marks ? h("p", { class: "actions" }, h("button", { class: "btn btn--sm", text: "View marks", onclick: showMarks })) : null,
        e.grades ? h("p", { class: "actions" }, h("button", { class: "btn btn--sm", text: "View grades", "aria-label": "View semester-wise grades", onclick: showGrades })) : null)));
    let last = "mouse";
    const set = (on) => { card.classList.toggle("is-open", on); card.setAttribute("aria-expanded", on); };
    card.addEventListener("pointerdown", (ev) => (last = ev.pointerType));
    card.addEventListener("pointerenter", (ev) => ev.pointerType === "mouse" && set(true));
    card.addEventListener("pointerleave", (ev) => ev.pointerType === "mouse" && set(false));
    card.addEventListener("focusin", () => card.matches(":focus-visible") && set(true));
    card.addEventListener("click", (ev) => { if (!ev.target.closest("a,button") && last !== "mouse") set(!card.classList.contains("is-open")); });
    card.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") set(false);
      if ((ev.key === "Enter" || ev.key === " ") && ev.target === card) { ev.preventDefault(); set(!card.classList.contains("is-open")); }
    });
    return card;
  }

  /* ---------------- Gallery ---------------- */
  const shot = (a) => h("button", { class: "shot", "aria-label": `Open sketch ${a.n} full size`,
      onclick: () => Modal.open("Sketch " + a.n + " · " + a.time, viewer(a.src, a.alt, "74vh"), h("p", { class: "sub", style: "margin:14px 0 0;text-align:center", text: a.medium + " · " + a.time })) },
    h("div", { class: "shot__img" }, h("img", { src: a.src, alt: a.alt, width: a.w, height: a.h, loading: "lazy", decoding: "async" })),
    h("div", { class: "shot__cap" }, h("b", { text: a.n }), h("span", { text: a.time + " · " + a.medium })));

  /* ---------------- Compose (in-page message form, Gmail-style; sends without leaving the site) ----------------
     Posts to FormSubmit (https://formsubmit.co), which forwards the message to D.links.email.
     If sending fails, a "Open in my email app" fallback keeps the mailto route available. */
  const Compose = (() => {
    const dlg = $("#compose"), form = $("#compose-form"), done = $("#compose-done"), status = $("#c-status"), send = $("#c-send");
    const field = (id) => $("#" + id);
    const reset = () => { form.reset(); form.hidden = false; done.hidden = true; status.textContent = ""; status.className = "compose__status"; send.disabled = false; send.textContent = "Send"; };
    const close = () => dlg.close();
    dlg.querySelector(".modal__close").addEventListener("click", close);
    $("#c-done").addEventListener("click", close);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
    dlg.addEventListener("close", () => { document.body.style.overflow = ""; reset(); });
    const fail = (msg, v) => {
      status.className = "compose__status is-error"; status.replaceChildren(msg + " ");
      const q = `subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message + "\n\n— " + v.name + " (" + v.email + ")")}`;
      status.append(h("a", { href: `mailto:${D.links.email}?${q}`, text: "Open in my email app" }));
    };
    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const v = { name: field("c-name").value.trim(), email: field("c-email").value.trim(), subject: field("c-subject").value.trim(), message: field("c-message").value.trim() };
      const bad = ["c-name", "c-email", "c-subject", "c-message"].find((id) => !field(id).value.trim() || !field(id).checkValidity());
      if (bad) { field(bad).focus(); status.className = "compose__status is-error"; status.textContent = bad === "c-email" ? "Please enter a valid email address." : "Please fill in every field."; return; }
      if (form.elements._honey.value) return; // bots fill the hidden field
      send.disabled = true; send.textContent = "Sending…"; status.className = "compose__status"; status.textContent = "";
      try {
        const res = await fetch("https://formsubmit.co/ajax/" + D.links.email, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: v.name, email: v.email, message: v.message, _subject: "Portfolio: " + v.subject, _template: "table", _captcha: "false" }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) === "false") throw new Error(data.message || "failed");
        form.hidden = true; done.hidden = false; $("#c-done").focus();
      } catch (e) {
        send.disabled = false; send.textContent = "Send"; fail("Couldn’t send right now.", v);
      }
    });
    return { open() { reset(); document.body.style.overflow = "hidden"; dlg.showModal(); field("c-name").focus(); } };
  })();

  /* ---------------- Page assembly ---------------- */
  $("#edu-grid").append(...D.education.map(educationCard));
  createWheel($("#skills-wheel"), D.skills, skillCard, { lg: 5, md: 3 }, 2);
  createWheel($("#projects-wheel"), D.projects, projectCard, { lg: 4, md: 2 }, 2.2);
  createWheel($("#certs-wheel"), D.certifications, certCard, { lg: 4, md: 2 }, 2.2);
  const profileCard = ([name, key, file]) => h("a", { class: "card profile profile--" + key, href: D.links[key], target: "_blank", rel: "noopener noreferrer", "aria-label": name + " profile (opens in a new tab)" },
    h("img", { src: "assets/icons/" + file, alt: "", width: 64, height: 64 }), h("span", { text: name }));
  createWheel($("#profiles-wheel"), [["LinkedIn", "linkedin", "linkedin-white.svg"], ["LeetCode", "leetcode", "leetcode.svg"], ["GitHub", "github", "github-white.svg"]], profileCard, { lg: 3, md: 3 }, 2);
  $("#gallery").append(...D.art.map(shot));
  $("#lessons").append(...D.lessons.map(([t, d]) => h("div", {}, h("h4", { text: t }), h("p", { text: d }))));
  $("#contact-links").append(
    h("a", { class: "btn", id: "email-btn", href: "mailto:" + D.links.email, text: "Email me", "aria-haspopup": "dialog",
      onclick: (ev) => { ev.preventDefault(); Compose.open(); } }));
  $("#yr").textContent = new Date().getFullYear();

  const toggle = $("#art-toggle"), more = $("#art-more");
  toggle.addEventListener("click", () => {
    const open = more.hidden; more.hidden = !open;
    toggle.setAttribute("aria-expanded", open); toggle.textContent = open ? "Show less" : "Read more";
  });

  /* nav */
  const nav = $("#nav"), btn = $(".nav__toggle"), links = $("#navlinks");
  btn.addEventListener("click", () => { const o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

  /* scroll-triggered reveals */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
})();
