(function () {
  const C = CONTENT;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = C.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  document.title = `${C.name} | ${C.role}`;
  $("brand").textContent = C.name;
  $("name").textContent = C.name;
  $("role").textContent = C.role;
  $("tagline").textContent = C.tagline;
  $("location").textContent = C.location;

  // Profile photo with initials fallback if the image is missing
  const dp = $("dp"), fb = $("dp-fallback");
  fb.textContent = initials;
  dp.onerror = () => { dp.hidden = true; fb.hidden = false; };
  dp.src = C.dp;

  // Buttons
  const cta = [];
  if (C.resumeFile) cta.push(`<a class="btn primary" href="${esc(C.resumeFile)}" download>Download Resume</a>`);
  if (C.email) cta.push(`<a class="btn" href="mailto:${esc(C.email)}">Email me</a>`);
  if (C.links.linkedin) cta.push(`<a class="btn" href="${esc(C.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (C.links.github) cta.push(`<a class="btn" href="${esc(C.links.github)}" target="_blank" rel="noopener">GitHub</a>`);
  $("cta").innerHTML = cta.join("");

  // Sections: each renders only if it has content
  const sections = {
    about: () => C.about.map((p) => `<p>${esc(p)}</p>`).join(""),
    skills: () => Object.entries(C.skills).map(([k, v]) =>
      `<div class="skill-row"><span class="skill-label">${esc(k)}</span><div>${v.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`).join(""),
    experience: () => C.experience.map((e) =>
      `<article class="item"><div class="item-head"><strong>${esc(e.title)}</strong> <span>${esc(e.org)}</span><em>${esc(e.period)}</em></div>
       <ul>${(e.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul></article>`).join(""),
    projects: () => C.projects.map((p) =>
      `<article class="card"><h4>${esc(p.name)}</h4><p>${esc(p.description)}</p>
       <div>${(p.tech || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
       <div class="card-links">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Code</a>` : ""}${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>` : ""}</div></article>`).join(""),
    education: () => C.education.map((e) =>
      `<article class="item"><div class="item-head"><strong>${esc(e.title)}</strong> <span>${esc(e.org)}</span><em>${esc(e.period)}</em></div></article>`).join(""),
    certificates: () => C.certificates.map((c) =>
      `<article class="card"><h4>${esc(c.title)}</h4><p>${esc(c.org)} · ${esc(c.year)}</p>${c.link ? `<div class="card-links"><a href="${esc(c.link)}" target="_blank" rel="noopener">View</a></div>` : ""}</article>`).join(""),
    blog: () => C.blog.map((b) =>
      `<article class="card"><h4>${esc(b.title)}</h4><small>${esc(b.date)}</small><p>${esc(b.summary)}</p>${b.link ? `<div class="card-links"><a href="${esc(b.link)}" target="_blank" rel="noopener">Read</a></div>` : ""}</article>`).join(""),
    contact: () => `<p>Open to opportunities and collaborations.</p><p><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p>`,
  };

  const nav = [];
  Object.entries(sections).forEach(([key, render]) => {
    const data = C[key];
    const empty = Array.isArray(data) ? data.length === 0 : data && typeof data === "object" ? Object.keys(data).length === 0 : false;
    if (empty) { $(key).remove(); return; }
    $(key + "-body").innerHTML = render();
    nav.push(`<a href="#${key}">${key[0].toUpperCase() + key.slice(1)}</a>`);
  });
  $("nav").innerHTML = nav.join("");
  $("footer").textContent = `© ${new Date().getFullYear()} ${C.name}`;

  // Theme toggle (remembered)
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  $("theme").onclick = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  };
})();
