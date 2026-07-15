/* ==========================================================================
   EASTCSO — Reference Data
   This is the seed data used the FIRST time the site loads on a device.
   After that, everything lives in localStorage (see storage.js) so that
   admin edits (Create / Update / Delete) persist across visits.
   Edit this file only if you want to change the factory-reset defaults.
   ========================================================================== */

const DEFAULT_LEADERS = [
  // ---- Executive Organ ------------------------------------------------
  { id: "l01", name: "Mario Macha",       position: "President",        branch: "Executive Organ", ministry: "", phone: "+255 693 827 599", rank: 1 },
  { id: "l02", name: "Tumaini Hosea",     position: "Prime Minister",   branch: "Executive Organ", ministry: "", phone: "+255 689 624 944", rank: 2 },
  { id: "l03", name: "Nesta Msola",       position: "Vice President",   branch: "Executive Organ", ministry: "", phone: "+255 780 480 730", rank: 2 },
  { id: "l04", name: "Steven Ladislaus",  position: "Chief Secretary",  branch: "Executive Organ", ministry: "", phone: "+255 715 296 092", rank: 2 },

  // ---- Prime Minister's docket -----------------------------------------
  { id: "l05", name: "Brighton John",     position: "Minister",           branch: "Prime Minister", ministry: "Ministry for President's Office", phone: "+255 769 407 963", rank: 3 },
  { id: "l06", name: "Herieth Onesmo",    position: "Deputy Minister",    branch: "Prime Minister", ministry: "Ministry for President's Office", phone: "+255 740 614 737", rank: 3 },
  { id: "l07", name: "Khadija Tafawa",    position: "Minister",           branch: "Prime Minister", ministry: "Ministry for Health and Social Welfare", phone: "+255 616 377 053", rank: 3 },
  { id: "l08", name: "Bright Mtui",       position: "Deputy Minister",    branch: "Prime Minister", ministry: "Ministry for Health and Social Welfare", phone: "+255 696 606 266", rank: 3 },
  { id: "l09", name: "Benson Mushi",      position: "Minister",           branch: "Prime Minister", ministry: "Ministry for Education and Statistics", phone: "+255 716 024 322", rank: 3 },
  { id: "l10", name: "Stephano Kalolo",   position: "Deputy Minister",    branch: "Prime Minister", ministry: "Ministry for Education and Statistics", phone: "+255 773 703 533", rank: 3 },
  { id: "l11", name: "Revocatus Wilson",  position: "Secretary Minister", branch: "Prime Minister", ministry: "Ministry for Education and Statistics", phone: "+255 616 287 654", rank: 3 },

  // ---- Vice President's docket ------------------------------------------
  { id: "l12", name: "Anuwary Mwitike",   position: "Minister",           branch: "Vice President", ministry: "Ministry for Constitution, Justice and Legal Affairs", phone: "+255 626 008 501", rank: 3 },
  { id: "l13", name: "Asha Abdallah",     position: "Secretary Minister", branch: "Vice President", ministry: "Ministry for Constitution, Justice and Legal Affairs", phone: "+255 625 908 472", rank: 3 },
  { id: "l14", name: "Victoria Kasapila", position: "Minister",           branch: "Vice President", ministry: "Ministry for Foreign Affairs", phone: "+255 748 716 585", rank: 3 },
  { id: "l15", name: "Zainab Ali",        position: "Secretary Minister", branch: "Vice President", ministry: "Ministry for Foreign Affairs", phone: "+255 613 073 786", rank: 3 },
  { id: "l16", name: "Flavian Mapunda",   position: "Minister",           branch: "Vice President", ministry: "Ministry for Home Affairs", phone: "+255 622 765 789", rank: 3 },
  { id: "l17", name: "Ally",              position: "Secretary Minister", branch: "Vice President", ministry: "Ministry for Home Affairs", phone: "+255 657 823 053", rank: 3 },

  // ---- Chief Secretary's docket ------------------------------------------
  { id: "l18", name: "Fadhili Jefta",     position: "Minister",           branch: "Chief Secretary", ministry: "Ministry for Finance and Planning", phone: "+255 710 305 537", rank: 3 },
  { id: "l19", name: "Caroline Victor",   position: "Secretary Minister", branch: "Chief Secretary", ministry: "Ministry for Finance and Planning", phone: "+255 749 530 464", rank: 3 },
  { id: "l20", name: "Ahmad Kirusha",     position: "Minister",           branch: "Chief Secretary", ministry: "Ministry for Sports and Entertainments", phone: "+255 756 953 296", rank: 3 },
  { id: "l21", name: "Selemani Maulidi",  position: "Secretary Minister", branch: "Chief Secretary", ministry: "Ministry for Sports and Entertainments", phone: "+255 628 689 782", rank: 3 },
  { id: "l22", name: "Jamali Charles",    position: "Minister",           branch: "Chief Secretary", ministry: "Ministry for Transport and Communication", phone: "+255 763 438 429", rank: 3 },
  { id: "l23", name: "Leonard Damas",     position: "Secretary Minister", branch: "Chief Secretary", ministry: "Ministry for Transport and Communication", phone: "+255 621 059 812", rank: 3 },
];

const DEFAULT_EVENTS = [
  { id: "e01", title: "Web Portal Project Presentations", date: "2026-07-06", location: "EASTC Main Hall", description: "Groups present their EASTCSO web portal projects to the module panel; individual and group scoring applies." },
  { id: "e02", title: "General Assembly — Semester Opening", date: "2026-08-10", location: "EASTC Auditorium", description: "All students meet the newly inaugurated executive organ and review the term's plan of activities." },
  { id: "e03", title: "Statistics Week Symposium", date: "2026-09-02", location: "EASTC Campus", description: "A week of talks, data-viz competitions and career panels hosted by the Ministry for Education and Statistics." },
];

const DEFAULT_ANNOUNCEMENTS = [
  { id: "a01", title: "Web Portal Submission Deadline", date: "2026-06-30", body: "All Web Design & Development groups must submit their EASTCSO portal link through Moodle by 30th June, 2026." },
  { id: "a02", title: "Leadership Contact Directory Updated", date: "2026-07-01", body: "Phone contacts for all Executive Organ members and ministers have been refreshed for the 2025/2026 term." },
  { id: "a03", title: "Student Services Desk Now Open", date: "2026-07-03", body: "The Ministry for President's Office is now handling ID re-issuance and welfare requests every weekday, 9:00–15:00." },
];

const DEFAULT_SERVICES = [
  { id: "s01", title: "Academic Support", description: "Peer tutoring, past-paper archives and study-group coordination run through the Ministry for Education and Statistics." },
  { id: "s02", title: "Health & Welfare Desk", description: "First point of contact for medical referrals, counselling requests and student welfare cases." },
  { id: "s03", title: "Legal & Constitutional Affairs", description: "Guidance on EASTCSO's constitution, disciplinary process and student rights." },
  { id: "s04", title: "Sports & Entertainment", description: "Organises inter-class tournaments, cultural nights and the annual sports gala." },
];

const BRANCH_ORDER = ["Executive Organ", "Prime Minister", "Vice President", "Chief Secretary"];

/* ==========================================================================
   Shared runtime constants
   ========================================================================== */
const hasGSAP = typeof window.gsap !== "undefined";
if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

const ADMIN_PASSWORD = "godspeed123";
const SESSION_KEY = "eastcso_admin_session";

/* ==========================================================================
   EASTCSO — Storage layer
   All CRUD operations funnel through here. Data is persisted in the
   browser's localStorage so admin changes survive page reloads on the
   same device/browser. There is no server, so "Update" and "Delete" are
   local to whoever is logged into the admin dashboard on that browser.
   ========================================================================== */

const STORE_KEYS = {
  leaders: "eastcso_leaders",
  events: "eastcso_events",
  announcements: "eastcso_announcements",
  services: "eastcso_services",
};

const Store = {
  /* ---- generic helpers ---- */
  _read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone(fallback);
      return JSON.parse(raw);
    } catch (err) {
      console.error("Store read failed for", key, err);
      return structuredClone(fallback);
    }
  },
  _write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error("Store write failed for", key, err);
      return false;
    }
  },
  _uid(prefix) {
    return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  },

  /* Seed localStorage on first visit only */
  init() {
    if (!localStorage.getItem(STORE_KEYS.leaders)) this._write(STORE_KEYS.leaders, DEFAULT_LEADERS);
    if (!localStorage.getItem(STORE_KEYS.events)) this._write(STORE_KEYS.events, DEFAULT_EVENTS);
    if (!localStorage.getItem(STORE_KEYS.announcements)) this._write(STORE_KEYS.announcements, DEFAULT_ANNOUNCEMENTS);
    if (!localStorage.getItem(STORE_KEYS.services)) this._write(STORE_KEYS.services, DEFAULT_SERVICES);
  },

  resetAll() {
    this._write(STORE_KEYS.leaders, DEFAULT_LEADERS);
    this._write(STORE_KEYS.events, DEFAULT_EVENTS);
    this._write(STORE_KEYS.announcements, DEFAULT_ANNOUNCEMENTS);
    this._write(STORE_KEYS.services, DEFAULT_SERVICES);
  },

  /* ---- Leaders CRUD ---- */
  getLeaders() { return this._read(STORE_KEYS.leaders, DEFAULT_LEADERS); },
  addLeader(leader) {
    const list = this.getLeaders();
    list.push({ ...leader, id: this._uid("l") });
    this._write(STORE_KEYS.leaders, list);
    return list;
  },
  updateLeader(id, patch) {
    const list = this.getLeaders().map((l) => (l.id === id ? { ...l, ...patch } : l));
    this._write(STORE_KEYS.leaders, list);
    return list;
  },
  deleteLeader(id) {
    const list = this.getLeaders().filter((l) => l.id !== id);
    this._write(STORE_KEYS.leaders, list);
    return list;
  },

  /* ---- Events CRUD ---- */
  getEvents() { return this._read(STORE_KEYS.events, DEFAULT_EVENTS); },
  addEvent(ev) {
    const list = this.getEvents();
    list.push({ ...ev, id: this._uid("e") });
    this._write(STORE_KEYS.events, list);
    return list;
  },
  updateEvent(id, patch) {
    const list = this.getEvents().map((e) => (e.id === id ? { ...e, ...patch } : e));
    this._write(STORE_KEYS.events, list);
    return list;
  },
  deleteEvent(id) {
    const list = this.getEvents().filter((e) => e.id !== id);
    this._write(STORE_KEYS.events, list);
    return list;
  },

  /* ---- Announcements CRUD ---- */
  getAnnouncements() { return this._read(STORE_KEYS.announcements, DEFAULT_ANNOUNCEMENTS); },
  addAnnouncement(a) {
    const list = this.getAnnouncements();
    list.push({ ...a, id: this._uid("a") });
    this._write(STORE_KEYS.announcements, list);
    return list;
  },
  updateAnnouncement(id, patch) {
    const list = this.getAnnouncements().map((a) => (a.id === id ? { ...a, ...patch } : a));
    this._write(STORE_KEYS.announcements, list);
    return list;
  },
  deleteAnnouncement(id) {
    const list = this.getAnnouncements().filter((a) => a.id !== id);
    this._write(STORE_KEYS.announcements, list);
    return list;
  },

  /* ---- Services (read + light edit) ---- */
  getServices() { return this._read(STORE_KEYS.services, DEFAULT_SERVICES); },
  updateServices(list) { this._write(STORE_KEYS.services, list); return list; },
};

Store.init();
function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return { day: "--", month: "" };
  return {
    day: d.getDate(),
    month: d.toLocaleString("en-US", { month: "short" }),
    full: d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
  };
}

/* ---------------------------------------------------------------------- */
/* RENDER: Leaders                                                        */
/* ---------------------------------------------------------------------- */
function renderLeaders() {
  const leaders = Store.getLeaders();
  const host = document.getElementById("leadersOutput");
  if (!host) return;
  host.innerHTML = "";

  BRANCH_ORDER.forEach((branch) => {
    const members = leaders.filter((l) => l.branch === branch);
    if (!members.length) return;

    const block = document.createElement("div");
    block.className = "branch-block reveal";
    block.innerHTML = `<div class="branch-title">${branch}</div>`;

    // group by ministry within a branch (executives have ministry === "")
    const ministries = [...new Set(members.map((m) => m.ministry))];
    const grid = document.createElement("div");
    grid.className = branch === "Executive Organ" ? "leader-grid exec-grid" : "leader-grid";

    ministries.forEach((min) => {
      members
        .filter((m) => m.ministry === min)
        .forEach((m) => grid.appendChild(leaderCard(m)));
    });

    block.appendChild(grid);
    host.appendChild(block);
  });

  // Executive quick-contact list in the sidebar
  const execHost = document.getElementById("execQuickOutput");
  if (execHost) {
    execHost.innerHTML = leaders
      .filter((l) => l.branch === "Executive Organ")
      .map((l) => `<li><a href="tel:${l.phone.replace(/\s+/g, "")}"><span>${l.name} — ${l.position}</span><span class="arrow">${l.phone}</span></a></li>`)
      .join("");
  }
}

function leaderCard(m) {
  const card = document.createElement("article");
  card.className = "leader-card";
  card.innerHTML = `
    <div class="avatar">${initials(m.name)}</div>
    <div class="position">${m.position}</div>
    <h4>${m.name}</h4>
    <div class="ministry">${m.ministry || ""}</div>
    <a class="phone" href="tel:${m.phone.replace(/\s+/g, "")}">${m.phone}</a>
  `;
  return card;
}

/* ---------------------------------------------------------------------- */
/* RENDER: Events                                                         */
/* ---------------------------------------------------------------------- */
function renderEvents() {
  const host = document.getElementById("eventsOutput");
  if (!host) return;
  const events = [...Store.getEvents()].sort((a, b) => a.date.localeCompare(b.date));

  if (!events.length) {
    host.innerHTML = `<p class="empty-note">No events scheduled yet. Check back soon.</p>`;
    return;
  }
  host.innerHTML = events.map((e) => {
    const d = fmtDate(e.date);
    return `
      <div class="feed-item reveal">
        <div class="feed-date"><span class="d">${d.day}</span><span class="m">${d.month}</span></div>
        <div>
          <h4>${e.title}</h4>
          <div class="meta">${d.full}${e.location ? " · " + e.location : ""}</div>
          <p>${e.description || ""}</p>
        </div>
      </div>`;
  }).join("");
}

/* ---------------------------------------------------------------------- */
/* RENDER: Announcements                                                  */
/* ---------------------------------------------------------------------- */
function renderAnnouncements() {
  const host = document.getElementById("announcementsOutput");
  if (!host) return;
  const items = [...Store.getAnnouncements()].sort((a, b) => b.date.localeCompare(a.date));

  if (!items.length) {
    host.innerHTML = `<p class="empty-note">No announcements right now.</p>`;
    return;
  }
  host.innerHTML = items.map((a) => `
    <div class="announcement-item reveal">
      <div class="meta">${fmtDate(a.date).full}</div>
      <h4>${a.title}</h4>
      <p>${a.body}</p>
    </div>`).join("");
}

/* ---------------------------------------------------------------------- */
/* RENDER: Services                                                       */
/* ---------------------------------------------------------------------- */
function renderServices() {
  const host = document.getElementById("servicesOutput");
  if (!host) return;
  const services = Store.getServices();
  host.innerHTML = services.map((s) => `<li><h4>${s.title}</h4><p>${s.description}</p></li>`).join("");
}

/* ---------------------------------------------------------------------- */
/* MOTION: hero data-grid background                                      */
/* ---------------------------------------------------------------------- */
function buildHeroGrid() {
  const svg = document.getElementById("heroGridBg");
  if (!svg) return;
  const cols = 22, rows = 10, spacing = 46;
  svg.setAttribute("viewBox", `0 0 ${cols * spacing} ${rows * spacing}`);
  const frag = document.createDocumentFragment();
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", c * spacing + 10);
      dot.setAttribute("cy", r * spacing + 10);
      dot.setAttribute("r", 2.1);
      dot.setAttribute("fill", (r + c) % 7 === 0 ? "#17b890" : "#10182b");
      dot.setAttribute("opacity", (r + c) % 7 === 0 ? "0.35" : "0.08");
      frag.appendChild(dot);
      dots.push(dot);
    }
  }
  svg.appendChild(frag);

  if (hasGSAP) {
    gsap.to(dots.filter((_, i) => i % 7 === 0), {
      opacity: 0.75,
      duration: 1.6,
      stagger: { each: 0.05, from: "random", repeat: -1, yoyo: true },
      ease: "sine.inOut",
    });
  }
}

/* ---------------------------------------------------------------------- */
/* MOTION: counters + reveals                                             */
/* ---------------------------------------------------------------------- */
function animateCounters() {
  document.querySelectorAll(".hero-stats .num").forEach((el) => {
    const target = Number(el.dataset.count || 0);
    const obj = { v: 0 };
    if (hasGSAP) {
      gsap.to(obj, {
        v: target, duration: 1.4, ease: "power2.out",
        onUpdate: () => (el.textContent = Math.round(obj.v)),
      });
    } else {
      el.textContent = target;
    }
  });
}

function initReveals() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (hasGSAP && window.ScrollTrigger) {
    items.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => el.classList.add("is-visible"),
      });
    });
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  }
}

function staggerLeaderCards() {
  if (!hasGSAP || !window.ScrollTrigger) return;
  document.querySelectorAll(".leader-grid").forEach((grid) => {
    ScrollTrigger.create({
      trigger: grid,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.fromTo(grid.children, { opacity: 0, y: 22 }, {
          opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.06,
        });
      },
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Mobile nav                                                             */
/* ---------------------------------------------------------------------- */
function initNavToggle() {
  const btn = document.getElementById("navToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("navLinks")?.addEventListener("click", (e) => {
    if (e.target.tagName === "A") document.body.classList.remove("nav-open");
  });
}

/* ---------------------------------------------------------------------- */
/* Field schemas — drive the generic add/edit modal                       */
/* ---------------------------------------------------------------------- */
const SCHEMAS = {
  leaders: {
    label: "leader",
    fields: [
      { key: "name", label: "Full name", type: "text", required: true },
      { key: "position", label: "Position", type: "select", required: true,
        options: ["President", "Prime Minister", "Vice President", "Chief Secretary", "Minister", "Deputy Minister", "Secretary Minister"] },
      { key: "branch", label: "Branch", type: "select", required: true, options: BRANCH_ORDER },
      { key: "ministry", label: "Ministry (leave blank for Executive Organ)", type: "text" },
      { key: "phone", label: "Phone number", type: "text", required: true, placeholder: "+255 7xx xxx xxx" },
    ],
    getAll: () => Store.getLeaders(),
    add: (v) => Store.addLeader(v),
    update: (id, v) => Store.updateLeader(id, v),
    remove: (id) => Store.deleteLeader(id),
  },
  events: {
    label: "event",
    fields: [
      { key: "title", label: "Event title", type: "text", required: true },
      { key: "date", label: "Date", type: "date", required: true },
      { key: "location", label: "Location", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
    ],
    getAll: () => Store.getEvents(),
    add: (v) => Store.addEvent(v),
    update: (id, v) => Store.updateEvent(id, v),
    remove: (id) => Store.deleteEvent(id),
  },
  announcements: {
    label: "announcement",
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "date", label: "Date", type: "date", required: true },
      { key: "body", label: "Message", type: "textarea", required: true },
    ],
    getAll: () => Store.getAnnouncements(),
    add: (v) => Store.addAnnouncement(v),
    update: (id, v) => Store.updateAnnouncement(id, v),
    remove: (id) => Store.deleteAnnouncement(id),
  },
  services: {
    label: "service",
    fields: [
      { key: "title", label: "Service name", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
    ],
    getAll: () => Store.getServices(),
    add: (v) => {
      const list = Store.getServices();
      list.push({ ...v, id: `s${Date.now().toString(36)}` });
      return Store.updateServices(list);
    },
    update: (id, v) => {
      const list = Store.getServices().map((s) => (s.id === id ? { ...s, ...v } : s));
      return Store.updateServices(list);
    },
    remove: (id) => Store.updateServices(Store.getServices().filter((s) => s.id !== id)),
  },
};

let pendingDelete = null; // { type, id }


/* ---------------------------------------------------------------------- */
/* ADMIN MODE (password gate, same page as the public site)              */
/* ---------------------------------------------------------------------- */
function isAuthed() { return sessionStorage.getItem(SESSION_KEY) === "1"; }

const siteView = document.getElementById("siteView");
const adminView = document.getElementById("adminView");
const loginModalOverlay = document.getElementById("loginModalOverlay");

function openLoginModal() {
  loginModalOverlay.classList.add("open");
  setTimeout(() => document.getElementById("adminPassword").focus(), 150);
}
function closeLoginModal() {
  loginModalOverlay.classList.remove("open");
  document.getElementById("loginError").classList.remove("show");
  document.getElementById("loginForm").reset();
}

function enterAdminMode() {
  if (isAuthed()) {
    showAdminView();
  } else {
    openLoginModal();
  }
}

function showAdminView() {
  siteView.style.display = "none";
  adminView.hidden = false;
  document.body.classList.remove("nav-open");
  window.scrollTo(0, 0);
  renderAll();
}

function showSiteView() {
  adminView.hidden = true;
  siteView.style.display = "";
}

document.getElementById("adminModeBtn").addEventListener("click", enterAdminMode);
document.getElementById("quickAdminBtn").addEventListener("click", enterAdminMode);
document.getElementById("footerAdminBtn").addEventListener("click", enterAdminMode);
document.getElementById("loginCancelBtn").addEventListener("click", closeLoginModal);
loginModalOverlay.addEventListener("click", (e) => { if (e.target === loginModalOverlay) closeLoginModal(); });

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("adminPassword");
  const errBox = document.getElementById("loginError");
  if (input.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "1");
    errBox.classList.remove("show");
    input.value = "";
    closeLoginModal();
    showAdminView();
  } else {
    errBox.classList.add("show");
    if (hasGSAP) gsap.fromTo("#loginCard", { x: -8 }, { x: 0, duration: 0.4, ease: "elastic.out(1, 0.3)" });
    input.focus();
  }
});

document.getElementById("viewSiteBtn").addEventListener("click", showSiteView);
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showSiteView();
});
/* ---------------------------------------------------------------------- */
/* NAV                                                                     */
/* ---------------------------------------------------------------------- */
document.getElementById("adminNav").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-panel]");
  if (!btn) return;
  document.querySelectorAll(".admin-nav button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".admin-panel").forEach((p) => p.classList.remove("active"));
  document.getElementById(`panel-${btn.dataset.panel}`).classList.add("active");
});

/* ---------------------------------------------------------------------- */
/* RENDER TABLES                                                          */
/* ---------------------------------------------------------------------- */
function renderAll() {
  renderLeadersTable();
  renderEventsTable();
  renderAnnouncementsTable();
  renderServicesTable();
}

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderLeadersTable() {
  const list = Store.getLeaders();
  document.getElementById("countLeaders").textContent = list.length;
  const body = document.getElementById("leadersTableBody");
  if (!list.length) { body.innerHTML = emptyRow(5, "No leaders yet — add the first one."); return; }
  body.innerHTML = list.map((l) => `
    <tr>
      <td><strong>${esc(l.name)}</strong></td>
      <td><span class="pill">${esc(l.position)}</span></td>
      <td>${esc(l.branch)}${l.ministry ? "<br><span style='color:var(--slate);font-size:.8rem'>" + esc(l.ministry) + "</span>" : ""}</td>
      <td style="font-family:var(--font-mono)">${esc(l.phone)}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-small" data-edit="leaders:${l.id}">Edit</button>
        <button class="btn btn-danger btn-small" data-delete="leaders:${l.id}">Delete</button>
      </td>
    </tr>`).join("");
}

function renderEventsTable() {
  const list = [...Store.getEvents()].sort((a, b) => a.date.localeCompare(b.date));
  document.getElementById("countEvents").textContent = list.length;
  const body = document.getElementById("eventsTableBody");
  if (!list.length) { body.innerHTML = emptyRow(5, "No events yet — add the first one."); return; }
  body.innerHTML = list.map((e) => `
    <tr>
      <td style="font-family:var(--font-mono)">${esc(e.date)}</td>
      <td><strong>${esc(e.title)}</strong></td>
      <td>${esc(e.location || "—")}</td>
      <td style="max-width:280px">${esc(e.description || "")}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-small" data-edit="events:${e.id}">Edit</button>
        <button class="btn btn-danger btn-small" data-delete="events:${e.id}">Delete</button>
      </td>
    </tr>`).join("");
}

function renderAnnouncementsTable() {
  const list = [...Store.getAnnouncements()].sort((a, b) => b.date.localeCompare(a.date));
  document.getElementById("countAnnouncements").textContent = list.length;
  const body = document.getElementById("announcementsTableBody");
  if (!list.length) { body.innerHTML = emptyRow(4, "No announcements yet — add the first one."); return; }
  body.innerHTML = list.map((a) => `
    <tr>
      <td style="font-family:var(--font-mono)">${esc(a.date)}</td>
      <td><strong>${esc(a.title)}</strong></td>
      <td style="max-width:320px">${esc(a.body)}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-small" data-edit="announcements:${a.id}">Edit</button>
        <button class="btn btn-danger btn-small" data-delete="announcements:${a.id}">Delete</button>
      </td>
    </tr>`).join("");
}

function renderServicesTable() {
  const list = Store.getServices();
  document.getElementById("countServices").textContent = list.length;
  const body = document.getElementById("servicesTableBody");
  if (!list.length) { body.innerHTML = emptyRow(3, "No services yet — add the first one."); return; }
  body.innerHTML = list.map((s) => `
    <tr>
      <td><strong>${esc(s.title)}</strong></td>
      <td style="max-width:380px">${esc(s.description)}</td>
      <td class="row-actions">
        <button class="btn btn-ghost btn-small" data-edit="services:${s.id}">Edit</button>
        <button class="btn btn-danger btn-small" data-delete="services:${s.id}">Delete</button>
      </td>
    </tr>`).join("");
}

function emptyRow(colspan, text) {
  return `<tr class="empty-row"><td colspan="${colspan}">${text}</td></tr>`;
}

/* ---------------------------------------------------------------------- */
/* MODAL: add/edit form                                                   */
/* ---------------------------------------------------------------------- */
const formModal = document.getElementById("formModal");
const entityForm = document.getElementById("entityForm");
let activeType = null;
let activeId = null; // null => creating

function openForm(type, id) {
  activeType = type;
  activeId = id || null;
  const schema = SCHEMAS[type];
  const record = id ? schema.getAll().find((r) => r.id === id) : null;

  document.getElementById("formModalTitle").textContent = id ? `Edit ${schema.label}` : `Add ${schema.label}`;
  document.getElementById("formSaveBtn").textContent = id ? "Save changes" : "Add";

  entityForm.innerHTML = schema.fields.map((f) => {
    const val = esc(record ? record[f.key] : "");
    if (f.type === "textarea") {
      return `<div class="field"><label>${f.label}</label><textarea name="${f.key}" ${f.required ? "required" : ""}>${val}</textarea></div>`;
    }
    if (f.type === "select") {
      const opts = f.options.map((o) => `<option value="${esc(o)}" ${record && record[f.key] === o ? "selected" : ""}>${esc(o)}</option>`).join("");
      return `<div class="field"><label>${f.label}</label><select name="${f.key}" ${f.required ? "required" : ""}>${opts}</select></div>`;
    }
    return `<div class="field"><label>${f.label}</label><input type="${f.type}" name="${f.key}" value="${val}" placeholder="${f.placeholder || ""}" ${f.required ? "required" : ""} /></div>`;
  }).join("");

  formModal.classList.add("open");
  entityForm.querySelector("input,select,textarea")?.focus();
}

function closeForm() { formModal.classList.remove("open"); activeType = null; activeId = null; }

document.getElementById("addLeaderBtn").addEventListener("click", () => openForm("leaders"));
document.getElementById("addEventBtn").addEventListener("click", () => openForm("events"));
document.getElementById("addAnnouncementBtn").addEventListener("click", () => openForm("announcements"));
document.getElementById("addServiceBtn").addEventListener("click", () => openForm("services"));
document.getElementById("formCancelBtn").addEventListener("click", closeForm);
formModal.addEventListener("click", (e) => { if (e.target === formModal) closeForm(); });

entityForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const schema = SCHEMAS[activeType];
  const data = Object.fromEntries(new FormData(entityForm).entries());

  if (activeId) {
    schema.update(activeId, data);
    toast(`${cap(schema.label)} updated.`);
  } else {
    schema.add(data);
    toast(`${cap(schema.label)} added.`);
  }
  closeForm();
  renderAll();
});

/* ---------------------------------------------------------------------- */
/* MODAL: delete confirm                                                  */
/* ---------------------------------------------------------------------- */
const deleteModal = document.getElementById("deleteModal");

function openDelete(type, id) {
  pendingDelete = { type, id };
  const schema = SCHEMAS[type];
  const record = schema.getAll().find((r) => r.id === id);
  const name = record?.name || record?.title || "this entry";
  document.getElementById("deleteModalText").textContent = `"${name}" will be permanently removed. This can't be undone.`;
  deleteModal.classList.add("open");
}
function closeDelete() { deleteModal.classList.remove("open"); pendingDelete = null; }

document.getElementById("deleteCancelBtn").addEventListener("click", closeDelete);
deleteModal.addEventListener("click", (e) => { if (e.target === deleteModal) closeDelete(); });
document.getElementById("deleteConfirmBtn").addEventListener("click", () => {
  if (!pendingDelete) return;

  if (pendingDelete.type === "__reset__") {
    Store.resetAll();
    toast("All content reset to defaults.", true);
    closeDelete();
    renderAll();
    return;
  }

  const schema = SCHEMAS[pendingDelete.type];
  schema.remove(pendingDelete.id);
  toast(`${cap(schema.label)} deleted.`, true);
  closeDelete();
  renderAll();
});

/* Delegate edit/delete clicks from all four tables */
document.querySelectorAll("tbody[id$='TableBody']").forEach((tbody) => {
  tbody.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit]");
    const delBtn = e.target.closest("[data-delete]");
    if (editBtn) { const [type, id] = editBtn.dataset.edit.split(":"); openForm(type, id); }
    if (delBtn) { const [type, id] = delBtn.dataset.delete.split(":"); openDelete(type, id); }
  });
});

/* ---------------------------------------------------------------------- */
/* Reset to defaults                                                      */
/* ---------------------------------------------------------------------- */
document.getElementById("resetBtn").addEventListener("click", () => {
  pendingDelete = { type: "__reset__" };
  document.getElementById("deleteModalText").textContent = "All leaders, events, announcements and services will revert to the factory defaults. This can't be undone.";
  deleteModal.classList.add("open");
});

/* ---------------------------------------------------------------------- */
/* Toast helper                                                           */
/* ---------------------------------------------------------------------- */
function toast(msg, isErr) {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast" + (isErr ? " err" : "");
  el.textContent = msg;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 400);
  }, 2600);
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }


/* ---------------------------------------------------------------------- */
/* Boot                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  // Public site
  renderLeaders();
  renderEvents();
  renderAnnouncements();
  renderServices();
  buildHeroGrid();
  initNavToggle();
  initReveals();
  animateCounters();
  staggerLeaderCards();
  document.querySelectorAll(".leader-grid").forEach((g) => {
    [...g.children].forEach((c) => (c.style.opacity = hasGSAP ? "0" : "1"));
  });

  // Admin mode: if a session is already open on this browser, jump straight in
  if (isAuthed()) showAdminView();
});