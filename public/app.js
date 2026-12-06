
const $ = selector => document.querySelector(selector);

const API = "/api";
const SUBJECTS = [
  "Algebra",
  "Geometriya",
  "Ona tili",
  "Adabiyot",
  "Biologiya",
  "Iqtisodiyot",
  "Geografiya",
  "Chizmachilik",
  "Rasm",
  "Ingliz tili",
  "Rus tili",
  "Matematika",
  "Jismoniy tarbiya",
  "Texnologiya",
  "Fizika",
  "O‘qish",
  "Kimyo",
  "Tarix",
  "O‘zbekiston tarixi",
  "Jahon tarixi",
  "Tarbiya",
  "Kelajak soati",
  "Informatika"
];

const CLASSES = [];
for (let i = 1; i <= 11; i++) {
  ["A", "B", "V"].forEach(group => CLASSES.push(`${i}-${group}`));
}

let selectedRole = "student";
let mode = "login";
let currentUser = null;
let activeSection = "home";
let scheduleReminderTimer = null;
let lastScheduleReminderKey = "";

const token = () => localStorage.getItem("schoolToken");

async function api(url, options = {}) {
  const headers = {
    ...(options.headers || {})
  };

  if (token()) headers.Authorization = `Bearer ${token()}`;

  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(API + url, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem("schoolToken");
    }
    throw new Error(data.error || "Xatolik yuz berdi");
  }

  return data;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}
function toArray(data, key) {
  if (Array.isArray(data)) return data;
  if (key && Array.isArray(data?.[key])) return data[key];
  return [];
}

function roleLabel(role) {
  return ({
    student: "O‘quvchi",
    teacher: "O‘qituvchi",
    admin: "Administrator"
  })[role] || role;
}

function classOptions(selected = "") {
  return CLASSES.map(c =>
    `<option value="${c}" ${c === selected ? "selected" : ""}>${c}</option>`
  ).join("");
}

function subjectOptions(selected = "") {
  return SUBJECTS.map(s =>
    `<option value="${escapeHTML(s)}" ${s === selected ? "selected" : ""}>${escapeHTML(s)}</option>`
  ).join("");
}

function avatarHTML(user, size = "") {
  const avatar = user?.avatar;
  const name = user?.fullName || "?";

  if (avatar) {
    return `<div class="avatar ${size}"><img src="${avatar}" alt="Profil rasmi"></div>`;
  }

  return `<div class="avatar ${size}">${escapeHTML(name.charAt(0).toUpperCase())}</div>`;
}

function showMessage(element, message, error = false) {
  if (!element) return;
  element.textContent = message;
  element.style.color = error ? "#c04444" : "#218a61";
}

function today() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function formatDate(date) {
  if (!date) return "—";
  const d = new Date(date + "T00:00:00");
  return Number.isNaN(d.getTime())
    ? escapeHTML(date)
    : d.toLocaleDateString("uz-UZ");
}

function gradeClass(value) {
  return `grade grade-${Number(value)}`;
}

function pageHeading(title, description = "") {
  return `
    <div class="page-heading">
      <div>
        <span class="top-label">33-MAKTAB PLATFORMASI</span>
        <h1>${escapeHTML(title)}</h1>
        <p>${escapeHTML(description)}</p>
      </div>
      <div class="heading-date">${new Date().toLocaleDateString("uz-UZ")}</div>
    </div>
  `;
}

function statCard(icon, label, value, description = "") {
  return `
    <div class="stat-card">
      <span>${icon}</span>
      <small>${escapeHTML(label)}</small>
      <strong>${escapeHTML(value)}</strong>
      <small>${escapeHTML(description)}</small>
    </div>
  `;
}

function emptyState(text) {
  return `<div class="panel"><p class="muted">${escapeHTML(text)}</p></div>`;
}

// AUTHENTICATION

function openAuth(role) {
  selectedRole = role;
  mode = "login";

  $("#homeHero").classList.add("hidden");
  $("#portals").classList.add("hidden");
  $("#dashboard").classList.add("hidden");
  $("#auth").classList.remove("hidden");

  $("#authTitle").textContent = `${roleLabel(role)} kabineti`;
  $("#tabs").classList.toggle("hidden", role === "admin");

  renderAuthFields();
}

function backHome() {
  $("#auth").classList.add("hidden");
  $("#dashboard").classList.add("hidden");
  $("#homeHero").classList.remove("hidden");
  $("#portals").classList.remove("hidden");
}

function setMode(nextMode) {
  mode = nextMode;

  document.querySelectorAll("#tabs button").forEach((button, index) => {
    button.classList.toggle(
      "active",
      (index === 0 && mode === "login") ||
      (index === 1 && mode === "register")
    );
  });

  renderAuthFields();
}

function renderAuthFields() {
  const extra = $("#extraFields");

  if (mode === "login" || selectedRole === "admin") {
    extra.innerHTML = "";
    return;
  }

  let html = `
    <label>Ism va familiya
      <input name="fullName" required minlength="3" placeholder="Masalan: Ali Valiyev">
    </label>
  `;

  if (selectedRole === "student") {
    html += `
      <label>Sinfingiz
        <select name="className" required>
          <option value="">Sinfni tanlang</option>
          ${classOptions()}
        </select>
      </label>
    `;
  } else {
    html += `
      <fieldset class="panel">
        <legend>Fanlaringizni tanlang</legend>
        <p class="muted">Kamida 1 ta, ko‘pi bilan 2 ta fan tanlang.</p>
        <div class="subject-options">
          ${SUBJECTS.map(subject => `
            <label>
              <input type="checkbox" name="subjects"
                value="${escapeHTML(subject)}">
              ${escapeHTML(subject)}
            </label>
          `).join("")}
        </div>
        <p id="subjectLimitMessage" class="message"></p>
      </fieldset>
    `;
  }

  extra.innerHTML = html;
   const subjectChecks = [
    ...extra.querySelectorAll('input[name="subjects"]')
  ];

  subjectChecks.forEach(check => {
    check.addEventListener("change", () => {
      const selected = subjectChecks.filter(item => item.checked);
      const message = $("#subjectLimitMessage");

      if (selected.length > 2) {
        check.checked = false;
        showMessage(message, "Faqat 2 ta fan tanlash mumkin.", true);
      } else {
        showMessage(message, `${selected.length} ta fan tanlandi.`);
      }
    });
  });
}

$("#authForm").addEventListener("submit", async event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);
  const data = Object.fromEntries(form.entries());
   if (mode === "register" && selectedRole === "teacher") {
    data.subjects = form.getAll("subjects");

    if (data.subjects.length < 1 || data.subjects.length > 2) {
      showMessage(
        $("#authMessage"),
        "1 yoki 2 ta fan tanlang.",
        true
      );
      return;
    }
  }

  const message = $("#authMessage");
  const submit = event.currentTarget.querySelector("button[type=submit]");

  submit.disabled = true;
  submit.textContent = "Tekshirilmoqda...";
  showMessage(message, "");

  try {
    const endpoint = mode === "register" ? "/register" : "/login";

    const result = await api(endpoint, {
      method: "POST",
      body: JSON.stringify({
        ...data,
        role: selectedRole
      })
    });

    localStorage.setItem("schoolToken", result.token);
    currentUser = result.user;

    $("#auth").classList.add("hidden");
    await loadDashboard();
  } catch (error) {
    showMessage(message, error.message, true);
  } finally {
    submit.disabled = false;
    submit.textContent = "Davom etish";
  }
});

// DASHBOARD

async function loadDashboard() {
  try {
    currentUser = await api("/me");

    $("#homeHero").classList.add("hidden");
    $("#portals").classList.add("hidden");
    $("#auth").classList.add("hidden");
    $("#dashboard").classList.remove("hidden");

   renderShell();
await renderSection("home");

if (currentUser.role === "teacher") {
  startTeacherScheduleReminder();
}
  } catch (error) {
    logout(false);
    backHome();
  }
}

function navigationItems(role) {
 if (role === "student") {
  return [
    ["home", "🏠", "Bosh sahifa"],
    ["tests", "📝", "Test topshirish"],
    ["grades", "📊", "Baholarim"],
    ["ranking", "🏆", "Reyting"],
    ["diplomas", "🎓", "Diplomlarim"],
    ["diploma-ranking", "🏅", "Diplom reytingi"],
    ["schedule", "📅", "Dars jadvali"],
    ["profile", "👤", "Profil"],
    ["security", "🔐", "Xavfsizlik"]
  ];
}

  if (role === "teacher") {
    return [
      ["home", "🏠", "Bosh sahifa"],
      ["journal", "📝", "Elektron jurnal"],
      ["grades", "📊", "Baholar"],
      ["diplomas", "🎓", "Diplomlarim"],
      ["diploma-ranking", "🏅", "Diplom reytingi"],
      ["schedule", "📅", "Dars jadvali"],
      ["profile", "👤", "Profil"],
      ["security", "🔐", "Xavfsizlik"]
    ];
  }

  return [
    ["home", "🏠", "Bosh sahifa"],
    ["users", "👥", "Foydalanuvchilar"],
    ["classes", "🏫", "Sinflar"],
    ["certificates-admin", "📋", "Diplom tekshiruvi"],
    ["schedule-admin", "📅", "Jadval boshqaruvi"],
    ["profile", "👤", "Profil"],
    ["security", "🔐", "Xavfsizlik"]
  ];
}

function renderShell() {
  const nav = navigationItems(currentUser.role);

  $("#dashboard").innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand">
          <div class="brand-mark">33</div>
          <div>
            <b>33 MAKTAB</b>
            <small>Ta’lim platformasi</small>
          </div>
        </div>

        <div class="side-user">
          ${avatarHTML(currentUser)}
          <div class="side-user-info">
            <b>${escapeHTML(currentUser.fullName)}</b>
            <small>${roleLabel(currentUser.role)}</small>
            <span class="online-indicator">● Online</span>
          </div>
        </div>

        <nav class="side-nav">
          ${nav.map(([id, icon, label]) => `
            <button class="nav-item ${id === activeSection ? "active" : ""}"
              data-section="${id}">
              <span>${icon}</span>${label}
            </button>
          `).join("")}
        </nav>

        <button class="side-logout" id="logoutButton">↪ Tizimdan chiqish</button>
      </aside>

      <section class="main-area">
        <header class="main-topbar">
          <div>
            <span class="top-label">SHAXSIY KABINET</span>
            <b>${roleLabel(currentUser.role)}</b>
          </div>
          <div class="top-user">
            <span class="live-dot"></span>
            <span>${escapeHTML(currentUser.fullName)}</span>
          </div>
        </header>

        <div class="content-area" id="contentArea">
          <div class="loading-card">Yuklanmoqda...</div>
        </div>
      </section>
    </div>
  `;

  document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
      renderSection(button.dataset.section);
    });
  });

  $("#logoutButton").addEventListener("click", () => logout());
}

async function renderSection(section) {
  activeSection = section;

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  const area = $("#contentArea");
  area.innerHTML = `<div class="loading-card">Ma’lumotlar yuklanmoqda...</div>`;

  try {
    switch (section) {
      case "tests":
  await renderTests();
  break;
        case "diplomas":
  await renderDiplomas();
  break;

case "diploma-ranking":
  await renderDiplomaRanking();
  break;

case "certificates-admin":
  await renderCertificatesAdmin();
  break;
      case "home":
        await renderHome();
        break;
      case "grades":
        await renderGrades();
        break;
      case "ranking":
        await renderRanking();
        break;
      case "journal":
        await renderJournal();
        break;
      case "schedule":
        await renderSchedule();
        break;
      case "users":
        await renderUsers();
        break;
      case "classes":
        await renderClasses();
        break;
      case "schedule-admin":
        await renderScheduleAdmin();
        break;
      case "profile":
        renderProfile();
        break;
      case "security":
        renderSecurity();
        break;
      default:
        area.innerHTML = emptyState("Bo‘lim topilmadi");
    }
  } catch (error) {
    area.innerHTML = `
      <div class="panel error-panel">
        <h2>Xatolik</h2>
        <p>${escapeHTML(error.message)}</p>
        <button class="primary" onclick="renderSection('${section}')">Qayta urinish</button>
      </div>
    `;
  }
}

// STUDENT HOME

async function renderHome() {
  const area = $("#contentArea");

  if (currentUser.role === "student") {
    const [gradesData, statsData, rankingData] = await Promise.all([
  api("/grades"),
  api("/grade-stats"),
  api("/ranking?scope=class")
]);

const grades = toArray(gradesData, "grades");
const ranking = toArray(rankingData, "ranking");
const stats = statsData?.stats || statsData || {};

const validGrades = grades.filter(g =>
  Number(g.grade) >= 6 && Number(g.grade) <= 10
);

const average = validGrades.length
  ? validGrades.reduce((sum, g) => sum + Number(g.grade), 0) / validGrades.length
  : 0;

    const myRank = ranking.find(s => s.isMe);

    area.innerHTML = `
      ${pageHeading("Bosh sahifa", "O‘qish natijalaringiz va yangiliklar")}

      <div class="welcome-card">
        <div>
          <span>33-O‘RTA TA’LIM MAKTABI</span>
          <h2>Xush kelibsiz, ${escapeHTML(currentUser.fullName)}!</h2>
          <p>${escapeHTML(currentUser.className)} sinf o‘quvchisi</p>
        </div>
        <div class="welcome-graphic">🎓</div>
      </div>

      <div class="stats-grid">
        ${statCard("📚", "Jami baholar", grades.length, "Barcha fanlar")}
        ${statCard("⭐", "O‘rtacha baho", average.toFixed(2), "6–10 baholash tizimi")}
        ${statCard("🏆", "Sinf reytingi", myRank ? `#${myRank.position}` : "—", "Sinfdagi o‘rningiz")}
        ${statCard("🏫", "Sinf", currentUser.className, "33-maktab")}
      </div>

      <div class="two-columns">
        <div class="panel">
          <h2>Sinf baholari statistikasi</h2>
${renderGradeBars(stats)}
<p class="muted">Jami qo‘yilgan baholar: ${Number(statsData?.total) || 0}</p>
        </div>

        <div class="panel">
          <h2>Oxirgi baholar</h2>
          ${grades.length ? grades.slice(0, 5).map(gradeRow).join("") : "<p class='muted'>Hozircha baholar mavjud emas.</p>"}
          <button class="secondary-action" onclick="renderSection('grades')">Barcha baholarni ko‘rish</button>
        </div>
      </div>
    `;
    return;
  }

  if (currentUser.role === "teacher") {
const [studentsData, gradesData, scheduleData] = await Promise.all([
  api("/students"),
  api("/grades"),
  api("/schedule")
]);

const students = toArray(studentsData, "students");
const grades = toArray(gradesData, "grades");
const schedule = toArray(scheduleData, "schedule");

    const classes = [...new Set(students.map(s => s.className))];

    area.innerHTML = `
      ${pageHeading("O‘qituvchi paneli", "Elektron jurnal va darslaringiz")}

      <div class="welcome-card teacher-welcome">
        <div>
          <span>O‘QITUVCHI KABINETI</span>
          <h2>Xush kelibsiz, ${escapeHTML(currentUser.fullName)}!</h2>
          <p>Fan: ${escapeHTML(currentUser.subject || "Biriktirilmagan")}</p>
        </div>
        <div class="welcome-graphic">📚</div>
      </div>

      <div class="stats-grid">
        ${statCard("👨‍🎓", "O‘quvchilar", students.length, "Biriktirilgan sinflarda")}
        ${statCard("🏫", "Sinflar", classes.length, "Sizga biriktirilgan")}
        ${statCard("📝", "Qo‘yilgan baholar", grades.length, "Jurnal bo‘yicha")}
        ${statCard("📅", "Darslar", schedule.length, "Jadvaldagi darslar")}
      </div>

      <div class="panel">
        <h2>Mening sinflarim</h2>
        <div class="class-list">
          ${classes.length
            ? classes.map(c => `<span class="class-chip">${escapeHTML(c)}</span>`).join("")
            : "<p class='muted'>Hozircha sinf biriktirilmagan.</p>"}
        </div>
        <button class="primary" onclick="renderSection('journal')">Elektron jurnalga o‘tish</button>
      </div>
    `;
    return;
  }

  const users = await api("/admin/users");
  const students = users.filter(u => u.role === "student");
  const teachers = users.filter(u => u.role === "teacher");
  const classes = [...new Set(students.map(s => s.className))];

  area.innerHTML = `
    ${pageHeading("Admin boshqaruv paneli", "33-maktab platformasi nazorati")}

    <div class="welcome-card admin-welcome">
      <div>
        <span>ADMINISTRATOR</span>
        <h2>Xush kelibsiz!</h2>
        <p>Maktab tizimini boshqarish</p>
      </div>
      <div class="welcome-graphic">🛡️</div>
    </div>

    <div class="stats-grid">
      ${statCard("👨‍🎓", "O‘quvchilar", students.length, "Ro‘yxatdan o‘tgan")}
      ${statCard("👩‍🏫", "O‘qituvchilar", teachers.length, "Ro‘yxatdan o‘tgan")}
      ${statCard("🏫", "Faol sinflar", classes.length, "O‘quvchilar mavjud")}
      ${statCard("👥", "Jami foydalanuvchi", users.length, "Barcha hisoblar")}
    </div>

    <div class="panel">
      <h2>Boshqaruv bo‘limlari</h2>
      <div class="admin-actions">
        <button onclick="renderSection('users')">👥 Foydalanuvchilarni boshqarish</button>
        <button onclick="renderSection('classes')">🏫 Sinflarni ko‘rish</button>
        <button onclick="renderSection('schedule-admin')">📅 Dars jadvalini boshqarish</button>
        <button onclick="renderSection('security')">🔐 Parolni almashtirish</button>
      </div>
    </div>
  `;
}

function renderGradeBars(stats = {}) {
  const total = [6, 7, 8, 9, 10].reduce(
    (sum, n) => sum + Number(stats[n] || 0),
    0
  );

  return [10, 9, 8, 7, 6].map(n => {
    const count = Number(stats[n] || 0);
    const width = total ? count / total * 100 : 0;

    return `
      <div class="bar-row">
        <b>${n}</b>
        <div class="bar-track">
          <i style="width:${width}%"></i>
        </div>
        <span>${count}</span>
      </div>
    `;
  }).join("");
}
function gradeRow(g) {
  return `
    <div class="grade-row">
      <div>
        <b>${escapeHTML(g.subject)}</b>
        <small>${formatDate(g.date)} · ${escapeHTML(g.teacherName || "O‘qituvchi")}</small>
      </div>
      <span class="${gradeClass(g.grade)}"
      style="${getGradeStyle(g.grade)}">${g.grade}</span>
    </div>
  `;
}

// GRADES

async function renderGrades() {
  const area = $("#contentArea");
  const grades = await api("/grades");

  area.innerHTML = `
    ${pageHeading(currentUser.role === "student" ? "Baholarim" : "Baholar", "Barcha baholar ro‘yxati")}
    <div class="panel">
      <div class="panel-title">
        <h2>Elektron baholar</h2>
        <span class="pill">${grades.length} ta baho</span>
      </div>

      ${grades.length
        ? grades.map(gradeRow).join("")
        : "<p class='muted'>Hozircha baholar yo‘q.</p>"}
    </div>
  `;
}

// RANKING

async function renderRanking() {
  const area = $("#contentArea");

  const className = currentUser.role === "student"
    ? currentUser.className
    : "";

  const [classRanking, globalRanking] = await Promise.all([
    api("/ranking?scope=class" + (className ? `&className=${encodeURIComponent(className)}` : "")),
    api("/ranking?scope=global")
  ]);

  area.innerHTML = `
    ${pageHeading("O‘quvchilar reytingi", "O‘rtacha baholar asosida shakllantiriladi")}

    <div class="panel">
      <div class="ranking-tabs">
        <button class="active" id="classRankTab">Sinf reytingi</button>
        <button id="globalRankTab">Maktab reytingi</button>
      </div>
      <div id="rankingContent"></div>
    </div>
  `;

  const content = $("#rankingContent");

  function showRanking(rows) {
    content.innerHTML = rows.length ? rows.map(s => `
      <div class="rank-row ${s.isMe ? "my-rank" : ""}">
        <b class="rank-number">#${s.position}</b>
        ${avatarHTML({ fullName: s.name, avatar: s.avatar }, "rank-avatar")}
        <div class="rank-person">
          <b>${escapeHTML(s.name)} ${s.isMe ? "(Siz)" : ""}</b>
          <small>${escapeHTML(s.className)} · ${s.gradeCount} ta baho</small>
        </div>
        <div class="rank-average">
          <b>${Number(s.average).toFixed(2)}</b>
          <small>O‘rtacha</small>
        </div>
      </div>
    `).join("") : "<p class='muted'>Reyting uchun ma’lumot yetarli emas.</p>";
  }

  const classTab = $("#classRankTab");
  const globalTab = $("#globalRankTab");

  classTab.onclick = () => {
    classTab.classList.add("active");
    globalTab.classList.remove("active");
    showRanking(classRanking);
  };

  globalTab.onclick = () => {
    globalTab.classList.add("active");
    classTab.classList.remove("active");
    showRanking(globalRanking);
  };

  showRanking(classRanking);
}

// TEACHER JOURNAL


async function renderJournal() {
  const area = $("#contentArea");
  const students = await api("/students");
  const classes = [...new Set(students.map(s => s.className))].sort();

  area.innerHTML = `
    ${pageHeading(
      "Elektron jurnal",
      "Sinfdagi o‘quvchilarga bir vaqtda baho qo‘ying"
    )}

    <div class="panel">
      <h2>Jurnal sozlamalari</h2>

      <div class="form-grid">
        <label>Sinf
          <select id="journalClass" required>
            <option value="">Sinfni tanlang</option>
            ${classes.map(c => `
              <option value="${escapeHTML(c)}">${escapeHTML(c)}</option>
            `).join("")}
          </select>
        </label>

        <label>Fan
          <select id="journalSubject" required>
          ${(currentUser.subjects?.length
  ? currentUser.subjects
  : currentUser.subject ? [currentUser.subject] : []
).map(subject => `
  <option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>
`).join("")}
          </select>
        </label>

        <label>Sana
          <input id="journalDate" type="date"
            value="${today()}" required>
        </label>
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">
        <h2>O‘quvchilar ro‘yxati</h2>
        <span class="pill" id="journalStudentCount">0 ta o‘quvchi</span>
      </div>
      <div class="form-grid">
  <label>Butun sinfga bir xil baho
    <select id="journalBulkGrade">
      <option value="">Bahoni tanlang</option>
      <option value="6">6</option>
      <option value="7">7</option>
      <option value="8">8</option>
      <option value="9">9</option>
      <option value="10">10</option>
    </select>
  </label>

  <button type="button" class="secondary-action"
    id="applyJournalBulkGrade">
    Barchaga qo‘llash
  </button>
</div>

      <form id="bulkGradeForm">
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>№</th>
                <th>O‘quvchi</th>
                <th>Baho</th>
                <th>Izoh</th>
              </tr>
            </thead>
            <tbody id="journalStudents">
              <tr>
                <td colspan="4">Avval sinfni tanlang.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <button class="primary" type="submit" id="bulkGradeButton">
          ✓ Barcha baholarni saqlash
        </button>
      </form>

      <p id="gradeMessage" class="message"></p>
    </div>
  `;

  const classSelect = $("#journalClass");
  const studentBody = $("#journalStudents");
  const countLabel = $("#journalStudentCount");
 $("#applyJournalBulkGrade").addEventListener("click", () => {
  const value = $("#journalBulkGrade").value;

  if (!value) {
    showMessage($("#gradeMessage"), "Avval bahoni tanlang.", true);
    return;
  }

  const gradeInputs = studentBody.querySelectorAll(".journal-grade");

  if (!gradeInputs.length) {
    showMessage($("#gradeMessage"), "Avval sinfni tanlang.", true);
    return;
  }

  gradeInputs.forEach(input => {
    input.value = value;
  });

  showMessage(
    $("#gradeMessage"),
    `Barcha ${gradeInputs.length} ta o‘quvchiga ${value} bahosi qo‘yildi. Endi saqlang.`
  );
});

  classSelect.addEventListener("change", () => {
    const selectedClass = classSelect.value;

    const filtered = students.filter(
      s => s.className === selectedClass
    );

    countLabel.textContent = `${filtered.length} ta o‘quvchi`;

    if (!filtered.length) {
      studentBody.innerHTML = `
        <tr>
          <td colspan="4">Bu sinfda o‘quvchilar topilmadi.</td>
        </tr>
      `;
      return;
    }

    studentBody.innerHTML = filtered.map((student, index) => `
      <tr data-student-id="${escapeHTML(student.id)}">
        <td>${index + 1}</td>

        <td>
          <b>${escapeHTML(student.fullName)}</b>
        </td>

        <td>
          <select class="journal-grade">
            <option value="">Baho</option>
            ${[6, 7, 8, 9, 10].map(n => `
              <option value="${n}">${n}</option>
            `).join("")}
          </select>
        </td>

        <td>
          <input
            class="journal-comment"
            maxlength="300"
            placeholder="Izoh"
          >
        </td>
      </tr>
    `).join("");
  });

  $("#bulkGradeForm").addEventListener("submit", async event => {
    event.preventDefault();

    const selectedClass = classSelect.value;
    const subject = $("#journalSubject").value;
    const date = $("#journalDate").value;
    const message = $("#gradeMessage");
    const button = $("#bulkGradeButton");

    if (!selectedClass) {
      showMessage(message, "Avval sinfni tanlang.", true);
      return;
    }

    if (!subject || !date) {
      showMessage(message, "Fan va sanani tanlang.", true);
      return;
    }

    const rows = [
      ...studentBody.querySelectorAll("tr[data-student-id]")
    ];

    const grades = rows
      .map(row => ({
        studentId: row.dataset.studentId,
        grade: Number(row.querySelector(".journal-grade").value),
        comment: row.querySelector(".journal-comment").value.trim()
      }))
      .filter(item => item.grade >= 6 && item.grade <= 10);

    if (!grades.length) {
      showMessage(
        message,
        "Kamida bitta o‘quvchiga baho qo‘ying.",
        true
      );
      return;
    }

    button.disabled = true;
    button.textContent = "Baholar saqlanmoqda...";

    try {
      const result = await api("/grades/bulk", {
        method: "POST",
        body: JSON.stringify({
          className: selectedClass,
          subject,
          date,
          grades
        })
      });

      showMessage(
        message,
        `${result.count || grades.length} ta baho muvaffaqiyatli saqlandi!`
      );

      rows.forEach(row => {
        row.querySelector(".journal-grade").value = "";
        row.querySelector(".journal-comment").value = "";
      });

    } catch (error) {
      showMessage(message, error.message, true);
    } finally {
      button.disabled = false;
      button.textContent = "✓ Barcha baholarni saqlash";
    }
  });
}


// TIMETABLE

async function renderSchedule() {
  const area = $("#contentArea");
  const rows = await api("/schedule");

  const days = [
    "", "Dushanba", "Seshanba", "Chorshanba",
    "Payshanba", "Juma", "Shanba"
  ];

  area.innerHTML = `
    ${pageHeading("Dars jadvali", "Haftalik mashg‘ulotlar")}

    <div class="panel">
      <h2>${currentUser.role === "student"
        ? escapeHTML(currentUser.className) + " sinfi jadvali"
        : "Mening darslarim"}</h2>

      ${rows.length ? days.slice(1).map((day, index) => {
        const lessons = rows.filter(s => Number(s.day) === index + 1);

        if (!lessons.length) return "";

        return `
          <div class="day-group">
            <h3>${day}</h3>
            ${lessons.map(s => `
              <div class="lesson-row">
                <span class="lesson-number">${s.lesson}</span>
                <div>
                  <b>${escapeHTML(s.subject)}</b>
                  <small>
                    ${currentUser.role === "student"
                      ? escapeHTML(s.teacherName)
                      : escapeHTML(s.className + " sinfi")}
                    ${s.room ? " · " + escapeHTML(s.room) : ""}
                  </small>
                </div>
                <span class="lesson-time">
                  ${escapeHTML(s.start || "")}${s.end ? "–" + escapeHTML(s.end) : ""}
                </span>
              </div>
            `).join("")}
          </div>
        `;
      }).join("") : "<p class='muted'>Dars jadvali hali kiritilmagan.</p>"}
    </div>
  `;
}

// ADMIN USERS

async function renderUsers() {
  const area = $("#contentArea");
  const users = await api("/admin/users");
  const teachers = users.filter(u => u.role === "teacher");
  const students = users.filter(u => u.role === "student");

  area.innerHTML = `
    ${pageHeading("Foydalanuvchilar", "O‘quvchilar va o‘qituvchilarni boshqarish")}

    <div class="panel">
      <h2>O‘qituvchilar</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th>Ism</th><th>Fan</th><th>Sinflar</th><th>Amal</th></tr>
          </thead>
          <tbody>
            ${teachers.map(t => `
              <tr>
                <td>${escapeHTML(t.fullName)}</td>
                <td>${escapeHTML(t.subject || "—")}</td>
                <td>
                  <input id="classes-${t.id}" value="${escapeHTML((t.classes || []).join(","))}" placeholder="5-A,6-B">
                </td>
                <td>
                  <button class="text-button" onclick="saveTeacher('${t.id}')">Saqlash</button>
                  <button class="delete" onclick="deleteUser('${t.id}')">O‘chirish</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <h2>O‘quvchilar</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th>Ism</th><th>Login</th><th>Sinf</th><th>Amal</th></tr>
          </thead>
          <tbody>
            ${students.map(s => `
              <tr>
                <td>${escapeHTML(s.fullName)}</td>
                <td>${escapeHTML(s.username)}</td>
                <td>
                  <select id="class-${s.id}">
                    ${classOptions(s.className)}
                  </select>
                </td>
                <td>
                  <button class="text-button" onclick="saveStudent('${s.id}')">Saqlash</button>
                  <button class="delete" onclick="deleteUser('${s.id}')">O‘chirish</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

async function saveTeacher(id) {
  const input = document.getElementById(`classes-${id}`);
  const classes = input.value.split(",").map(s => s.trim()).filter(Boolean);

  try {
    await api(`/admin/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ classes })
    });
    alert("O‘qituvchi sinflari saqlandi");
  } catch (error) {
    alert(error.message);
  }
}

async function saveStudent(id) {
  const className = document.getElementById(`class-${id}`).value;

  try {
    await api(`/admin/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ className })
    });
    alert("O‘quvchi sinfi saqlandi");
  } catch (error) {
    alert(error.message);
  }
}

async function deleteUser(id) {
  if (!confirm("Bu foydalanuvchini o‘chirmoqchimisiz?")) return;

  try {
    await api(`/admin/users/${id}`, { method: "DELETE" });
    await renderUsers();
  } catch (error) {
    alert(error.message);
  }
}

// ADMIN CLASSES

async function renderClasses() {
  const area = $("#contentArea");
  const [classes, users] = await Promise.all([
    api("/classes"),
    api("/admin/users")
  ]);

  area.innerHTML = `
    ${pageHeading("Maktab sinflari", "1–11-sinflar va A/B/V guruhlari")}

    <div class="panel">
      <h2>Barcha sinflar</h2>
      <div class="class-list">
        ${CLASSES.map(c => {
          const count = users.filter(u => u.role === "student" && u.className === c).length;
          return `
            <span class="class-chip">${c} · ${count} o‘quvchi</span>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// ADMIN TIMETABLE

async function renderScheduleAdmin() {
  const area = $("#contentArea");
  const [users, rows] = await Promise.all([
    api("/admin/users"),
    api("/schedule")
  ]);

  const teachers = users.filter(u => u.role === "teacher");

  const days = [
    ["1", "Dushanba"], ["2", "Seshanba"], ["3", "Chorshanba"],
    ["4", "Payshanba"], ["5", "Juma"], ["6", "Shanba"]
  ];

  area.innerHTML = `
    ${pageHeading("Dars jadvali boshqaruvi", "Yangi darslarni jadvalga qo‘shing")}

    <div class="panel">
      <h2>Yangi dars qo‘shish</h2>

      <form id="scheduleForm" class="form-grid">
        <label>Sinf
          <select name="className" required>
            ${classOptions()}
          </select>
        </label>

        <label>O‘qituvchi
          <select name="teacherId" required>
            <option value="">O‘qituvchini tanlang</option>
            ${teachers.map(t => `
              <option value="${t.id}">${escapeHTML(t.fullName)}</option>
            `).join("")}
          </select>
        </label>

        <label>Fan
          <select name="subject" required>
            ${subjectOptions()}
          </select>
        </label>

        <label>Hafta kuni
          <select name="day" required>
            ${days.map(d => `<option value="${d[0]}">${d[1]}</option>`).join("")}
          </select>
        </label>

        <label>Dars raqami
          <select name="lesson" required>
            ${Array.from({ length: 10 }, (_, i) =>
              `<option value="${i + 1}">${i + 1}-dars</option>`
            ).join("")}
          </select>
        </label>

        <label>Xona
          <input name="room" placeholder="Masalan: 204">
        </label>

        <label>Boshlanish vaqti
         <input name="start" type="time" required>
        </label>

        <label>Tugash vaqti
        <input name="end" type="time" required>
        </label>

        <button class="primary" type="submit">Jadvalga qo‘shish</button>
      </form>

      <p id="scheduleMessage" class="message"></p>
    </div>

    <div class="panel">
      <h2>Jadvaldagi darslar</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th>Sinf</th><th>Fan</th><th>O‘qituvchi</th><th>Kun</th><th>Dars</th><th>Amal</th></tr>
          </thead>
          <tbody>
            ${rows.map(s => `
              <tr>
                <td>${escapeHTML(s.className)}</td>
                <td>${escapeHTML(s.subject)}</td>
                <td>${escapeHTML(s.teacherName)}</td>
                <td>${days.find(d => Number(d[0]) === Number(s.day))?.[1] || ""}</td>
                <td>${s.lesson}</td>
                <td><button class="delete" onclick="deleteSchedule('${s.id}')">O‘chirish</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  $("#scheduleForm").addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    data.day = Number(data.day);
    data.lesson = Number(data.lesson);

    try {
      await api("/admin/schedule", {
        method: "POST",
        body: JSON.stringify(data)
      });

      showMessage($("#scheduleMessage"), "Dars jadvalga qo‘shildi");
      await renderScheduleAdmin();
    } catch (error) {
      showMessage($("#scheduleMessage"), error.message, true);
    }
  });
}

async function deleteSchedule(id) {
  if (!confirm("Ushbu darsni jadvaldan o‘chirmoqchimisiz?")) return;

  try {
    await api(`/admin/schedule/${id}`, { method: "DELETE" });
    await renderScheduleAdmin();
  } catch (error) {
    alert(error.message);
  }
}


// TEST TOPSHIRISH — 33-MAKTAB BOSQICHLI TEST TIZIMI

let activeTestAttempt = null;
let testCatalogCache = null;

function testStageStatus(stage) {
  if (stage.passed) return "passed";
  if (stage.activeAttempt) return "active";
  if (stage.completed && !stage.passed) return "retry";
  if (stage.locked || stage.canStart === false) return "locked";
  return "ready";
}

function testStageStatusText(stage) {
  const status = testStageStatus(stage);

  return {
    passed: "✓ Muvaffaqiyatli yakunlangan",
    active: "Davom ettirish mumkin",
    retry: "Qayta topshirish mumkin",
    locked: "🔒 Oldingi bosqichni yakunlang",
    ready: "Boshlash mumkin"
  }[status];
}

async function renderTests() {
  const area = $("#contentArea");

  if (currentUser.role !== "student") {
    area.innerHTML = emptyState("Test bo‘limi faqat o‘quvchilar uchun.");
    return;
  }

  try {
    const catalog = await api("/tests/catalog");
    testCatalogCache = catalog;

    const stages = Array.isArray(catalog.stages)
      ? catalog.stages
      : [];

    if (!stages.length) {
      area.innerHTML = `
        ${pageHeading("Test topshirish", "Bilimingizni sinab ko‘ring")}
        <div class="panel">
          <p class="muted">Hozircha test bosqichlari mavjud emas.</p>
        </div>
      `;
      return;
    }

    const passedCount = stages.filter(stage => stage.passed).length;
    const totalQuestions = Number(catalog.questionsPerStage) || 200;
    const segmentQuestions = Number(catalog.questionsPerSegment) || 20;
    const segmentCount = Number(catalog.segmentsPerStage) || 10;
    const passScore = Number(catalog.passScore) || 80;

    area.innerHTML = `
      ${pageHeading(
        "Test topshirish",
        "Rus tili va ingliz tili bo‘yicha bilimlaringizni sinang"
      )}

      <div class="welcome-card">
        <div>
          <span>33-MAKTAB · BILIM SINOVI</span>
          <h2>3 bosqichli test tizimi</h2>
          <p>Har bir bosqichda ${totalQuestions} ta savol mavjud.</p>
        </div>
        <div class="welcome-graphic">🎓</div>
      </div>

      <div class="stats-grid">
        ${statCard("📚", "Bosqichlar", stages.length, "Jami bosqich")}
        ${statCard("❓", "Savollar", totalQuestions * stages.length, "Barcha bosqichlarda")}
        ${statCard("🎯", "Diplom uchun", passScore + "%", "Minimal natija")}
        ${statCard("🏆", "Yakunlangan", passedCount, "Muvaffaqiyatli bosqich")}
      </div>

      <div class="panel">
        <h2>Test tartibi</h2>
        <div class="grade-row">
          <div>
            <b>Har bir bosqich</b>
            <small>${totalQuestions} ta savol · ${segmentCount} ta qism</small>
          </div>
          <span class="pill">${segmentQuestions} tadan</span>
        </div>
        <div class="grade-row">
          <div>
            <b>Natijalarni saqlash</b>
            <small>Har 20 ta savoldan keyin javoblaringiz saqlanadi</small>
          </div>
          <span class="pill">Avtomatik</span>
        </div>
        <div class="grade-row">
          <div>
            <b>Diplom olish</b>
            <small>Har bir bosqichda kamida ${passScore}% natija kerak</small>
          </div>
          <span class="pill">🎓</span>
        </div>
      </div>

      <div class="panel">
        <h2>Test bosqichlari</h2>
        <p class="muted">
          Bosqichlar ketma-ket ochiladi. Keyingi bosqichga o‘tish uchun
          oldingi bosqichdan kamida ${passScore}% natija olish kerak.
        </p>

        <div class="test-stage-list">
          ${stages.map((stage, index) => {
            const status = testStageStatus(stage);
            const active = stage.activeAttempt || null;
          const progress = active
  ? Number(
      active.progressPercent ??
      (
        Number(active.segmentNumber || 1) - 1
      ) / Number(active.segmentTotal || segmentCount) * 100
    )
  : stage.passed ? 100 : 0;

            const buttonText = {
              passed: "✓ Yakunlangan",
              active: "Davom ettirish",
              retry: "Qayta topshirish",
              locked: "🔒 Yopiq",
              ready: "Testni boshlash"
            }[status];

            return `
              <div class="panel test-stage-card">
                <div class="panel-title">
                  <h3>${escapeHTML(stage.title || ` ${index + 1}-bosqich`)}</h3>
                  <span class="pill">${escapeHTML(stage.gradeRange || "")}</span>
                </div>

                <p class="muted">
                  Rus tili va Ingliz tili · ${totalQuestions} ta savol
                </p>

                <div class="grade-row">
                  <div>
                    <b>${testStageStatusText(stage)}</b>
                    <small>
                      ${active
                        ? `${Number(active.segmentNumber || 1)} / ${Number(active.segmentTotal || segmentCount)}-qism`
                        : stage.passed
                          ? "Diplom olish sharti bajarilgan"
                          : "Har qismda 20 ta savol"}
                    </small>
                  </div>
                  <b>${progress}%</b>
                </div>

                <div class="bar-track">
                  <i style="width:${Math.max(0, Math.min(100, progress))}%"></i>
                </div>

                <button
                  class="${status === "locked" || status === "passed" ? "secondary-action" : "primary"}"
                  ${status === "locked" || status === "passed" ? "disabled" : ""}
                  onclick="startSchoolTest('${escapeHTML(stage.id)}')"
                >
                  ${buttonText}
                </button>
              </div>
            `;
          }).join("")}
        </div>

        <p id="testMessage" class="message"></p>
      </div>
    `;
  } catch (error) {
    area.innerHTML = `
      <div class="panel error-panel">
        <h2>Testlarni yuklashda xatolik</h2>
        <p>${escapeHTML(error.message)}</p>
        <button class="primary" onclick="renderTests()">Qayta urinish</button>
      </div>
    `;
  }
}

async function startSchoolTest(stageId) {
  const area = $("#contentArea");

  try {
    const result = await api("/tests/start", {
      method: "POST",
      body: JSON.stringify({ stageId })
    });

const attempt = result?.attempt || result?.data?.attempt ||
  (Array.isArray(result?.questions) ? result : null);

if (!attempt) {
  throw new Error("Test ma’lumotlari serverdan kelmadi.");
}

activeTestAttempt = attempt;
renderStageSegment(activeTestAttempt);
  } catch (error) {
    const message = $("#testMessage");

    if (message) {
      showMessage(message, error.message, true);
    } else {
      area.innerHTML = `
        <div class="panel error-panel">
          <h2>Testni boshlashda xatolik</h2>
          <p>${escapeHTML(error.message)}</p>
          <button class="primary" onclick="renderTests()">Orqaga qaytish</button>
        </div>
      `;
    }
  }
}

function renderStageSegment(attempt) {
  const area = $("#contentArea");

  const questions = Array.isArray(attempt.questions)
    ? attempt.questions
    : [];

  if (!attempt.id || !questions.length) {
    area.innerHTML = `
      <div class="panel error-panel">
        <h2>Test savollari topilmadi</h2>
        <button class="primary" onclick="renderTests()">Orqaga qaytish</button>
      </div>
    `;
    return;
  }

  const segmentNumber = Number(attempt.segmentNumber) || 1;
  const segmentTotal = Number(attempt.segmentTotal) || 10;
  const totalQuestions = Number(attempt.totalStageQuestions) || 200;
  const answeredBefore = Number(attempt.answeredBefore) || 0;
  const progress = Number(attempt.progressPercent) || 0;

  area.innerHTML = `
    ${pageHeading(
      attempt.title || "Test bosqichi",
      `${attempt.gradeRange || ""} sinflar · Bilimingizni sinab ko‘ring`
    )}

    <div class="panel">
      <div class="panel-title">
        <h2>${escapeHTML(attempt.title || "Test")}</h2>
        <span class="pill">${segmentNumber} / ${segmentTotal}-qism</span>
      </div>

      <div class="grade-row">
        <div>
          <b>Umumiy test jarayoni</b>
          <small>${answeredBefore} / ${totalQuestions} ta savol bajarilgan</small>
        </div>
        <b>${progress}%</b>
      </div>

      <div class="bar-track">
        <i style="width:${Math.max(0, Math.min(100, progress))}%"></i>
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">
        <h2>${segmentNumber}-qism savollari</h2>
        <span class="pill">${questions.length} ta savol</span>
      </div>

      <p class="muted">
        Barcha savollarga javob bering. Javoblaringiz yuborilgandan keyin
        natija saqlanadi.
      </p>

      <form id="schoolTestForm">
        ${questions.map((question, index) => {
          const options = Array.isArray(question.a)
            ? question.a
            : Array.isArray(question.options)
              ? question.options
              : [];

          const questionText = question.q || question.text || "";
          const questionId = String(question.id);

          return `
            <div class="test-question">
              <small class="muted">
                ${escapeHTML(question.subject || "")}
              </small>

              <h3>${index + 1}. ${escapeHTML(questionText)}</h3>

              <div class="test-options">
                ${options.map((option, optionIndex) => {
                  const optionText = typeof option === "object"
                    ? option.text || option.value || option.label || ""
                    : option;

                  return `
                    <label class="test-option">
                      <input
                        type="radio"
                        name="question-${escapeHTML(questionId)}"
                        value="${optionIndex}"
                        required
                      >
                      <span>${escapeHTML(optionText)}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}

        <button class="primary" type="submit">
          ✓ ${segmentNumber === segmentTotal
            ? "Bosqichni yakunlash"
            : "Javoblarni saqlash va davom etish"}
        </button>
      </form>

      <p id="testSubmitMessage" class="message"></p>
    </div>
  `;

  $("#schoolTestForm").addEventListener("submit", event => {
    submitSchoolTest(event, attempt);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function submitSchoolTest(event, attempt) {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const message = $("#testSubmitMessage");

  const answers = {};

  for (const question of attempt.questions) {
    const questionId = String(question.id);

    const selected = form.querySelector(
      `input[name="question-${CSS.escape(questionId)}"]:checked`
    );

    if (!selected) {
      showMessage(
        message,
        "Iltimos, barcha 20 ta savolga javob bering.",
        true
      );

      const firstMissing = form.querySelector(
        `input[name="question-${CSS.escape(questionId)}"]`
      );

      firstMissing?.closest(".test-question")?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      return;
    }

    answers[questionId] = Number(selected.value);
  }

  button.disabled = true;
  button.textContent = "Javoblar saqlanmoqda...";

  try {
    const response = await api("/tests/submit", {
      method: "POST",
      body: JSON.stringify({
        attemptId: attempt.id,
        segmentNumber: Number(attempt.segmentNumber),
        answers
      })
    });

   if (response.success === false || response.ok === false) {
  throw new Error(response.error || "Javoblarni saqlash amalga oshmadi.");
}

const resultData = response.data || response;

if (resultData.finished) {
  renderStageFinalResult(resultData);
  activeTestAttempt = null;
  return;
}

const segmentResult = resultData.segmentResult || {};
const nextAttempt = resultData.attempt || resultData.nextAttempt;

    if (!nextAttempt) {
      throw new Error("Keyingi qism ma’lumotlari topilmadi.");
    }

    activeTestAttempt = nextAttempt;

    renderSegmentResult(segmentResult, nextAttempt);

  } catch (error) {
    showMessage(message, error.message, true);
    button.disabled = false;
    button.textContent = "✓ Javoblarni qayta yuborish";
  }
}

function renderSegmentResult(result, nextAttempt) {
  const area = $("#contentArea");

  const correct = Number(result.correct) || 0;
  const incorrect = Number(result.incorrect) || 0;
  const total = Number(result.total) || 20;
  const score = Number(result.score) || 0;

  area.innerHTML = `
    ${pageHeading("Qism natijasi", "Javoblaringiz muvaffaqiyatli saqlandi")}

    <div class="panel">
      <div class="security-icon">✓</div>
      <h2>${Number(result.segmentNumber) || 1}-qism yakunlandi!</h2>

      <div class="stats-grid">
        ${statCard("✅", "To‘g‘ri", correct, "Ta savol")}
        ${statCard("❌", "Noto‘g‘ri", incorrect, "Ta savol")}
        ${statCard("🎯", "Natija", score + "%", "Ushbu qism")}
      </div>

      <p class="message">
        Javoblaringiz saqlandi. Keyingi qismni davom ettirishingiz mumkin.
      </p>

      <button class="primary" id="nextSegmentButton">
        ${Number(nextAttempt.segmentNumber) === Number(nextAttempt.segmentTotal)
          ? "Oxirgi qismni boshlash"
          : "Keyingi 20 ta savolga o‘tish"}
      </button>

      <button class="secondary-action" id="testCatalogButton">
        Bosqichlar ro‘yxatiga qaytish
      </button>
    </div>
  `;

  $("#nextSegmentButton").addEventListener("click", () => {
    renderStageSegment(nextAttempt);
  });

  $("#testCatalogButton").addEventListener("click", () => {
    activeTestAttempt = null;
    renderTests();
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStageFinalResult(response) {
  const area = $("#contentArea");

  const result = response.result || {};
  const diploma = response.diploma || null;

  const score = Number(result.score) || 0;
  const correct = Number(result.correct) || 0;
  const incorrect = Number(result.incorrect) || 0;
  const total = Number(result.total) || 200;
  const passed = Boolean(result.passed);

  const segmentResults = Array.isArray(result.segmentResults)
    ? result.segmentResults
    : [];

  area.innerHTML = `
    ${pageHeading("Bosqich natijasi", "Test bosqichi yakunlandi")}

    <div class="panel">
      <div class="security-icon">${passed ? "🏆" : "📚"}</div>

      <h2>${passed ? "Tabriklaymiz! Siz bosqichdan o‘tdingiz!" : "Bosqich yakunlandi"}</h2>

      <div class="stats-grid">
        ${statCard("🎯", "Umumiy natija", score + "%", "200 ta savol bo‘yicha")}
        ${statCard("✅", "To‘g‘ri javoblar", correct, "Ta savol")}
        ${statCard("❌", "Noto‘g‘ri javoblar", incorrect, "Ta savol")}
        ${statCard("📚", "Jami savollar", total, "Ta savol")}
      </div>

      <p class="message">
        ${passed
          ? "Siz 80% yoki undan yuqori natija oldingiz. Bosqich muvaffaqiyatli yakunlandi."
          : "Diplom olish uchun kamida 80% natija kerak. Ushbu bosqichni qayta topshirishingiz mumkin."}
      </p>

      ${diploma ? `
        <div class="panel">
          <h2>🎓 Diplom berildi!</h2>
          <p>${escapeHTML(diploma.title || "33-MAKTAB diplomi")}</p>
          ${diploma.serial
            ? `<p>Seriya raqami: <b>${escapeHTML(diploma.serial)}</b></p>`
            : ""}
          <button class="primary" onclick="renderSection('diplomas')">
            Diplomlarimni ko‘rish
          </button>
        </div>
      ` : ""}

      ${segmentResults.length ? `
        <div class="panel">
          <h2>Qismlar natijasi</h2>
          ${segmentResults.map((segment, index) => `
            <div class="grade-row">
              <div>
                <b>${index + 1}-qism</b>
                <small>
                  ${Number(segment.correct) || 0} ta to‘g‘ri javob
                </small>
              </div>
              <span class="pill">
                ${Number(segment.score) || 0}%
              </span>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <button class="primary" onclick="renderTests()">
        Bosqichlar ro‘yxatiga qaytish
      </button>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}


// DIPLOMAS

function certificateStatus(status) {
  const labels = {
    approved: "Tasdiqlangan",
    pending: "Tekshirilmoqda",
    rejected: "Rad etilgan"
  };

  return labels[status] || status || "Noma’lum";
}

async function renderDiplomas() {
  const area = $("#contentArea");
  const result = await api("/certificates/me");
  const certificates = Array.isArray(result)
    ? result
    : result.certificates || [];

  area.innerHTML = `
    ${pageHeading("Diplomlarim", "Olingan va qo‘shilgan diplomlaringiz")}

    <div class="panel">
      <h2>Yangi diplom qo‘shish</h2>

      <form id="manualDiplomaForm" class="form-grid">
        <label>Diplom nomi
          <input name="title" required maxlength="120"
            placeholder="Masalan: Ingliz tili olimpiadasi">
        </label>

        <label>Diplom fayli havolasi
          <input name="fileUrl" type="url" required
            placeholder="https://...">
        </label>

        <label>Izoh
          <input name="description" maxlength="500"
            placeholder="Qo‘shimcha ma’lumot">
        </label>

        <button class="primary" type="submit">
          Diplomni yuborish
        </button>
      </form>

      <p id="diplomaMessage" class="message"></p>
      <p class="muted">
        Hozirgi server API diplom faylining HTTPS havolasini qabul qiladi.
        Faylning o‘zini yuklash uchun alohida fayl saqlash xizmati kerak.
      </p>
    </div>

    <div class="panel">
      <h2>Mening diplomlarim</h2>

      ${certificates.length ? certificates.map(c => `
        <div class="grade-row">
          <div>
            <b>${escapeHTML(c.title || c.subject || "Diplom")}</b>
            <small>
              ${c.source === "test" ? "Tizim testi" : "Qo‘lda qo‘shilgan"}
              · ${formatDate((c.createdAt || "").slice(0, 10))}
            </small>
            ${c.fileUrl ? `
              <small>
                <a href="${escapeHTML(c.fileUrl)}" target="_blank"
                   rel="noopener noreferrer">Diplomni ko‘rish</a>
              </small>
            ` : ""}
            ${c.reviewNote ? `
              <small>Admin izohi: ${escapeHTML(c.reviewNote)}</small>
            ` : ""}
          </div>
          <span class="pill">${certificateStatus(c.status)}</span>
        </div>
      `).join("") : `
        <p class="muted">Hozircha diplomlar mavjud emas.</p>
      `}
    </div>
  `;

  $("#manualDiplomaForm").addEventListener("submit", async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await api("/certificates/manual", {
        method: "POST",
        body: JSON.stringify(data)
      });

      showMessage(
        $("#diplomaMessage"),
        "Diplom admin tekshiruviga yuborildi!"
      );

      form.reset();
      await renderDiplomas();
    } catch (error) {
      showMessage($("#diplomaMessage"), error.message, true);
    }
  });
}

async function renderDiplomaRanking() {
  const area = $("#contentArea");

  const result = await api(
   `/diploma-ranking?role=${encodeURIComponent(
  currentUser.role === "teacher" ? "teacher" : "student"
)}`
  );

  const rows = Array.isArray(result)
    ? result
    : result.ranking || [];

  area.innerHTML = `
    ${pageHeading(
      "Diplom reytingi",
      "Tasdiqlangan diplomlar soni bo‘yicha reyting"
    )}

    <div class="panel">
      <h2>Eng faol ishtirokchilar</h2>

      ${rows.length ? rows.map((user, index) => `
        <div class="rank-row">
          <b class="rank-number">#${index + 1}</b>

          <div class="rank-person">
            <b>${escapeHTML(user.fullName)}</b>
            <small>
              ${escapeHTML(user.className || roleLabel(user.role))}
            </small>
          </div>

          <div class="rank-average">
            <b>${Number(user.diplomaCount)}</b>
            <small>Diplom</small>
          </div>
        </div>
      `).join("") : `
        <p class="muted">Hozircha reyting ma’lumotlari yo‘q.</p>
      `}
    </div>
  `;
}

async function renderCertificatesAdmin() {
  const area = $("#contentArea");
  const result = await api("/admin/certificates");

  const certificates = Array.isArray(result)
    ? result
    : result.certificates || [];

  area.innerHTML = `
    ${pageHeading(
      "Diplomlarni tekshirish",
      "Foydalanuvchilar yuborgan diplomlarni tasdiqlang yoki rad eting"
    )}

    <div class="panel">
      <h2>Kutilayotgan diplomlar (${certificates.length})</h2>

      ${certificates.length ? certificates.map(c => `
        <div class="grade-row">
          <div>
            <b>${escapeHTML(c.title)}</b>
            <small>
              ${escapeHTML(c.fullName)}
              · ${escapeHTML(roleLabel(c.role))}
              · ${escapeHTML(c.className || "")}
            </small>

            ${c.fileUrl ? `
              <small>
                <a href="${escapeHTML(c.fileUrl)}" target="_blank"
                   rel="noopener noreferrer">Diplom faylini ko‘rish</a>
              </small>
            ` : ""}

            <small>${escapeHTML(c.description || "")}</small>
          </div>

          <div class="admin-actions">
            <button class="primary"
              onclick="reviewCertificate('${c.id}', 'approved')">
              Tasdiqlash
            </button>

            <button class="delete"
              onclick="reviewCertificate('${c.id}', 'rejected')">
              Rad etish
            </button>
          </div>
        </div>
      `).join("") : `
        <p class="muted">Tekshirish uchun yangi diplom yo‘q.</p>
      `}
    </div>
  `;
}

async function reviewCertificate(id, decision) {
  let note = "";

  if (decision === "rejected") {
    note = prompt("Rad etish sababini yozing:") || "";
    if (!note.trim()) return;
  }

  try {
    await api(`/admin/certificates/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: decision, note })
    });

    alert(
      decision === "approved"
        ? "Diplom tasdiqlandi!"
        : "Diplom rad etildi."
    );

    await renderCertificatesAdmin();
  } catch (error) {
    alert(error.message);
  }
}

// PROFILE

function renderProfile() {
  const area = $("#contentArea");

  area.innerHTML = `
    ${pageHeading("Mening profilim", "Shaxsiy ma’lumotlaringizni boshqaring")}

    <div class="panel">
      <div class="profile-large">
        ${avatarHTML(currentUser, "large")}
        <div>
          <h2>${escapeHTML(currentUser.fullName)}</h2>
          <p>${roleLabel(currentUser.role)} · ${escapeHTML(currentUser.username)}</p>
        </div>
      </div>

      <form id="profileForm">
        <label>Ism va familiya
          <input name="fullName" value="${escapeHTML(currentUser.fullName)}" required minlength="3">
        </label>

        ${currentUser.role === "student"
          ? `<label>Sinf<input value="${escapeHTML(currentUser.className)}" disabled></label>`
          : ""}

        ${currentUser.role === "teacher"
          ? `<label>Fan<input value="${escapeHTML(currentUser.subject)}" disabled></label>`
          : ""}

        <label>Profil rasmi
          <input name="avatarFile" type="file" accept="image/png,image/jpeg,image/webp">
        </label>

        <button class="primary" type="submit">Profilni saqlash</button>
      </form>

      <p id="profileMessage" class="message"></p>
    </div>
  `;

  $("#profileForm").addEventListener("submit", async event => {
    event.preventDefault();

    const form = event.currentTarget;
    const fullName = form.elements.fullName.value.trim();
    const file = form.elements.avatarFile.files[0];

    try {
      let avatar = currentUser.avatar || "";

      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          throw new Error("Rasm 2 MB dan kichik bo‘lishi kerak");
        }

        avatar = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      currentUser = await api("/profile", {
        method: "PATCH",
        body: JSON.stringify({ fullName, avatar })
      });

      renderShell();
      await renderSection("profile");
      showMessage($("#profileMessage"), "Profil muvaffaqiyatli yangilandi");
    } catch (error) {
      showMessage($("#profileMessage"), error.message, true);
    }
  });
}

// SECURITY

function renderSecurity() {
  const area = $("#contentArea");

  area.innerHTML = `
    ${pageHeading("Xavfsizlik", "Hisobingiz parolini yangilang")}

    <div class="panel security-panel">
      <div class="security-icon">🔐</div>
      <h2>Parolni almashtirish</h2>

      <form id="passwordForm">
        <label>Eski parol
          <input name="oldPassword" type="password" required>
        </label>

        <label>Yangi parol
          <input name="newPassword" type="password" minlength="8" required>
        </label>

        <label>Yangi parolni takrorlang
          <input name="confirmPassword" type="password" minlength="8" required>
        </label>

        <button class="primary" type="submit">Parolni yangilash</button>
      </form>

      <p id="passwordMessage" class="message"></p>
    </div>
  `;

  $("#passwordForm").addEventListener("submit", async event => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    if (data.newPassword !== data.confirmPassword) {
      showMessage($("#passwordMessage"), "Yangi parollar bir xil emas", true);
      return;
    }

    try {
      await api("/change-password", {
        method: "POST",
        body: JSON.stringify({
          oldPassword: data.oldPassword,
          newPassword: data.newPassword
        })
      });

      event.currentTarget.reset();
      showMessage($("#passwordMessage"), "Parol muvaffaqiyatli almashtirildi");
    } catch (error) {
      showMessage($("#passwordMessage"), error.message, true);
    }
  });
}

// LOGOUT

function logout(goHome = true) {
  localStorage.removeItem("schoolToken");
  currentUser = null;
  activeSection = "home";
 if (scheduleReminderTimer) {
  clearInterval(scheduleReminderTimer);
  scheduleReminderTimer = null;
}

lastScheduleReminderKey = "";

const reminder = document.getElementById("teacherScheduleReminder");
if (reminder) reminder.remove();

  $("#dashboard").classList.add("hidden");

  if (goHome) {
    $("#homeHero").classList.remove("hidden");
    $("#portals").classList.remove("hidden");
  }
}

// SESSION RESTORE

(async function init() {
  if (token()) {
    await loadDashboard();
  }
})();

setInterval(() => {
  if (token()) {
    api("/heartbeat", { method: "POST" }).catch(() => {});
  }
}, 60000);

// 33-MAKTAB BAHO RANGLARI
function getGradeColor(grade) {
  const value = Number(grade);

  if (value >= 9 && value <= 10) return "green";
  if (value >= 8) return "blue";
  if (value >= 7) return "yellow";
  if (value >= 6) return "orange";

  return "";
}

function getGradeStyle(grade) {
  const colors = {
    green: "background:#168447;color:white;",
    blue: "background:#2878D0;color:white;",
    yellow: "background:#E6B52B;color:#222;",
    orange: "background:#E87524;color:white;"
  };

  return colors[getGradeColor(grade)] || "";
}
async function checkTeacherScheduleReminder() {
  if (!currentUser || currentUser.role !== "teacher") return;

  try {
    const data = await api("/schedule/current");

    if (!data || !Array.isArray(data.lessons)) return;

    const lesson = data.lessons[0];

    if (!lesson) {
      lastScheduleReminderKey = "";
      return;
    }

    const key = [
      data.day,
      lesson.className,
      lesson.subject,
      lesson.lesson,
      lesson.start
    ].join("-");

    if (lastScheduleReminderKey === key) return;

    lastScheduleReminderKey = key;

    const old = document.getElementById("teacherScheduleReminder");
    if (old) old.remove();

    const reminder = document.createElement("div");
    reminder.id = "teacherScheduleReminder";

    reminder.style.cssText = `
      background: linear-gradient(135deg, #28204f, #172d50);
      border: 1px solid #895cff;
      border-radius: 14px;
      padding: 16px;
      margin: 12px 0;
      color: white;
    `;

    reminder.innerHTML = `
      <div style="font-weight:700;font-size:16px;margin-bottom:8px">
        📚 Dars vaqti!
      </div>
      <div>
        <b>${escapeHtml(lesson.className || "")}</b> —
        ${escapeHtml(lesson.subject || "")}
      </div>
      <div style="margin-top:6px">
        Xona: ${escapeHtml(lesson.room || "Belgilanmagan")}
      </div>
      <div>
        Vaqt: ${escapeHtml(lesson.start || "")} – 
        ${escapeHtml(lesson.end || "")}
      </div>
    `;

    const content = document.getElementById("contentArea");

    if (content && activeSection === "home") {
      content.prepend(reminder);
    }

  } catch (error) {
    console.error("Dars eslatmasi:", error);
  }
}

function startTeacherScheduleReminder() {
  if (!currentUser || currentUser.role !== "teacher") return;

  if (scheduleReminderTimer) {
    clearInterval(scheduleReminderTimer);
  }

  checkTeacherScheduleReminder();

  scheduleReminderTimer = setInterval(
    checkTeacherScheduleReminder,
    30000
  );
}
// ===== 33-MAKTAB WELCOME SCREEN =====

(() => {
  const welcome = document.getElementById("welcomeScreen");

  if (!welcome) return;

  const duration = 3600;

  window.addEventListener("load", () => {
    setTimeout(() => {
      welcome.classList.add("hide");

      setTimeout(() => {
        welcome.remove();
      }, 900);
    }, duration);
  });
})();
