
const $ = (selector) => document.querySelector(selector);

const TOKEN_KEY = "schoolAdminToken";

let adminUser = null;
let currentPage = "overview";
let toastTimer = null;

const SUBJECTS = [
  // Hozirgi fanlar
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

  // Qo‘shimcha fanlar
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

const DAYS = [
  "Dushanba", "Seshanba", "Chorshanba",
  "Payshanba", "Juma", "Shanba"
];

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showToast(message, error = false) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.className = "toast show" + (error ? " error" : "");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function api(path, options = {}) {
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {})
  };

  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`/api${path}`, {
    ...options,
    headers
  });

  let data = {};

  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (response.status === 401) {
    clearToken();

    if (path !== "/login") {
      showLogin("Sessiya tugagan. Qayta kiring.");
    }

    throw new Error(data.error || "Login yoki parol noto‘g‘ri");
  }

  if (!response.ok) {
    throw new Error(data.error || "Serverda xatolik yuz berdi");
  }

  return data;
}

function showLogin(message = "") {
  const loginScreen = $("#loginScreen");
  const adminApp = $("#adminApp");
  const loginMessage = $("#loginMessage");

  if (loginScreen) loginScreen.classList.remove("hidden");
  if (adminApp) adminApp.classList.add("hidden");
  if (loginMessage) loginMessage.textContent = message;
}

function showDashboard(user) {
  adminUser = user;

  if ($("#adminName")) {
    $("#adminName").textContent =
      user.fullName || user.username || "Administrator";
  }

  $("#loginScreen")?.classList.add("hidden");
  $("#adminApp")?.classList.remove("hidden");

  navigate("overview");
}

/* LOGIN */

const loginForm = $("#loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const username = String(form.get("username") || "")
      .trim()
      .toLowerCase();

    const password = String(form.get("password") || "");

    const button = event.currentTarget.querySelector(
      'button[type="submit"]'
    );

    if (username !== "admin") {
      $("#loginMessage").textContent = "Admin loginini kiriting.";
      return;
    }

    if (!password) {
      $("#loginMessage").textContent = "Parolni kiriting.";
      return;
    }

    if (button) {
      button.disabled = true;
      button.textContent = "Tekshirilmoqda...";
    }

    $("#loginMessage").textContent = "";

    try {
      const data = await api("/login", {
        method: "POST",
        body: JSON.stringify({
          username,
          password,
          role: "admin"
        })
      });

      if (!data.user || data.user.role !== "admin") {
        throw new Error("Bu hisob administrator hisoblanmaydi.");
      }

      if (!data.token) {
        throw new Error("Server token qaytarmadi.");
      }

      saveToken(data.token);
      showDashboard(data.user);

    } catch (error) {
      $("#loginMessage").textContent = error.message;
    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = 'Tizimga kirish <span>→</span>';
      }
    }
  });
}

/* SESSION */

async function restoreSession() {
  if (!getToken()) {
    showLogin();
    return;
  }

  try {
    const user = await api("/me");

    if (!user || user.role !== "admin") {
      clearToken();
      showLogin("Bu sahifa faqat administratorlar uchun.");
      return;
    }

    showDashboard(user);

  } catch (error) {
    clearToken();
    showLogin("Sessiya tugagan. Qayta kiring.");
  }
}

/* NAVIGATION */

function navigate(page) {
  currentPage = page;

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const titles = {
    overview: "Boshqaruv paneli",
    users: "Foydalanuvchilar",
    classes: "Sinflar boshqaruvi",
    schedule: "Dars jadvali",
    security: "Xavfsizlik sozlamalari"
  };

  if ($("#pageTitle")) {
    $("#pageTitle").textContent = titles[page] || "Admin panel";
  }

  renderPage();
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.page);
  });
});

$("#logoutBtn")?.addEventListener("click", () => {
  clearToken();
  adminUser = null;
  showLogin("Tizimdan chiqdingiz.");
});

/* PAGE RENDER */

async function renderPage() {
  const content = $("#pageContent");
  if (!content) return;

  content.innerHTML =
    '<div class="loading">Ma’lumotlar yuklanmoqda...</div>';

  try {
    if (currentPage === "overview") await renderOverview();
    else if (currentPage === "users") await renderUsers();
    else if (currentPage === "classes") await renderClasses();
    else if (currentPage === "schedule") await renderSchedule();
    else if (currentPage === "security") renderSecurity();

  } catch (error) {
    content.innerHTML = `
      <div class="panel">
        <h3>Ma’lumotni yuklab bo‘lmadi</h3>
        <p>${escapeHTML(error.message)}</p>
        <button class="primary" onclick="renderPage()">
          Qayta urinish
        </button>
      </div>
    `;
  }
}

function pageHeading(title, description) {
  return `
    <div class="page-heading">
      <div>
        <h1>${escapeHTML(title)}</h1>
        <p>${escapeHTML(description)}</p>
      </div>
    </div>
  `;
}

/* OVERVIEW */

async function renderOverview() {
  const [usersData, classesData] = await Promise.all([
    api("/admin/users"),
    api("/classes")
  ]);

  const users = Array.isArray(usersData) ? usersData : [];
  const classes = Array.isArray(classesData) ? classesData : [];

  const students = users.filter(user => user.role === "student");
  const teachers = users.filter(user => user.role === "teacher");

  $("#pageContent").innerHTML = `
    ${pageHeading(
      "Xush kelibsiz, administrator!",
      "33-maktab platformasining umumiy holati."
    )}

    <div class="stats-grid">
      <div class="stat-card">
        <span>🎓</span>
        <strong>${students.length}</strong>
        <small>O‘quvchilar</small>
      </div>

      <div class="stat-card">
        <span>📚</span>
        <strong>${teachers.length}</strong>
        <small>O‘qituvchilar</small>
      </div>

      <div class="stat-card">
        <span>🏫</span>
        <strong>${classes.length}</strong>
        <small>Sinflar</small>
      </div>

      <div class="stat-card">
        <span>👥</span>
        <strong>${users.length}</strong>
        <small>Jami foydalanuvchilar</small>
      </div>
    </div>

    <div class="grid-two">
      <div class="panel">
        <h3>Platforma holati</h3>
        <p>O‘quvchilar va o‘qituvchilarni boshqaring.</p>
        <button class="primary" onclick="navigate('users')">
          Foydalanuvchilar →
        </button>
      </div>

      <div class="panel">
        <h3>Sinflar boshqaruvi</h3>
        <p>1–11-sinflar va A/B/V guruhlari.</p>
        <button class="primary" onclick="navigate('classes')">
          Sinflar →
        </button>
      </div>
    </div>

    <div class="panel">
      <h3>Oxirgi foydalanuvchilar</h3>
      ${renderUserTable(users.slice(-8).reverse())}
    </div>
  `;
}

/* USERS */

function renderUserTable(users) {
  if (!users.length) {
    return '<div class="empty">Foydalanuvchilar topilmadi.</div>';
  }

  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Ism</th>
            <th>Login</th>
            <th>Rol</th>
            <th>Sinf / Fan</th>
            <th>Amallar</th>
          </tr>
        </thead>

        <tbody>
          ${users.map(user => `
            <tr>
              <td><b>${escapeHTML(user.fullName || "—")}</b></td>
              <td>${escapeHTML(user.username)}</td>
              <td>
                ${
                  user.role === "teacher"
                    ? "O‘qituvchi"
                    : user.role === "student"
                    ? "O‘quvchi"
                    : "Admin"
                }
              </td>
              <td>${escapeHTML(user.className || user.subject || "—")}</td>
              <td>
                <button
                  class="small-btn"
                  onclick="editUser('${escapeHTML(user.id)}')">
                  Tahrirlash
                </button>

                <button
                  class="small-btn danger"
                  onclick="deleteUser('${escapeHTML(user.id)}')">
                  O‘chirish
                </button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

async function renderUsers() {
  const data = await api("/admin/users");
  const users = Array.isArray(data) ? data : [];

  $("#pageContent").innerHTML = `
    ${pageHeading(
      "Foydalanuvchilar",
      "O‘quvchilar va o‘qituvchilarni boshqaring."
    )}

    <div class="panel">
      <div class="toolbar">
        <input
          id="userSearch"
          placeholder="Ism yoki login bo‘yicha qidirish..."
        >

        <select id="roleFilter">
          <option value="">Barcha rollar</option>
          <option value="student">O‘quvchilar</option>
          <option value="teacher">O‘qituvchilar</option>
        </select>
      </div>

      <div id="usersTable">
        ${renderUserTable(users)}
      </div>
    </div>
  `;

  const update = () => {
    const q = $("#userSearch").value.toLowerCase();
    const role = $("#roleFilter").value;

    const filtered = users.filter(user => {
      const text =
        `${user.fullName || ""} ${user.username || ""}`.toLowerCase();

      return text.includes(q) && (!role || user.role === role);
    });

    $("#usersTable").innerHTML = renderUserTable(filtered);
  };

  $("#userSearch").addEventListener("input", update);
  $("#roleFilter").addEventListener("change", update);
}

async function editUser(id) {
  try {
    const data = await api("/admin/users");
    const users = Array.isArray(data) ? data : [];

    const user = users.find(item => String(item.id) === String(id));

    if (!user) throw new Error("Foydalanuvchi topilmadi.");

    const fullName = prompt(
      "Foydalanuvchining to‘liq ismi:",
      user.fullName || ""
    );

    if (fullName === null) return;

    const changes = { fullName: fullName.trim() };

    if (user.role === "student") {
      const className = prompt(
        "Sinf (masalan, 7-A):",
        user.className || ""
      );

      if (className === null) return;
      changes.className = className.trim();
    }

    if (user.role === "teacher") {
      const subject = prompt("O‘qituvchi fani:", user.subject || "");

      if (subject === null) return;
      changes.subject = subject.trim();

      const classes = prompt(
        "Biriktirilgan sinflar (vergul bilan):",
        (user.classes || []).join(", ")
      );

      if (classes === null) return;

      changes.classes = classes
        .split(",")
        .map(value => value.trim())
        .filter(Boolean);
    }

    await api(`/admin/users/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(changes)
    });

    showToast("Foydalanuvchi yangilandi.");
    renderUsers();

  } catch (error) {
    showToast(error.message, true);
  }
}

async function deleteUser(id) {
  if (!confirm("Bu foydalanuvchini o‘chirishni tasdiqlaysizmi?")) {
    return;
  }

  try {
    await api(`/admin/users/${encodeURIComponent(id)}`, {
      method: "DELETE"
    });

    showToast("Foydalanuvchi o‘chirildi.");
    renderUsers();

  } catch (error) {
    showToast(error.message, true);
  }
}

/* CLASSES */

function makeClassNames() {
  const names = [];

  for (let grade = 1; grade <= 11; grade++) {
    for (const group of ["A", "B", "V"]) {
      names.push(`${grade}-${group}`);
    }
  }

  return names;
}

async function renderClasses() {
  const [classData, userData] = await Promise.all([
    api("/classes"),
    api("/admin/users")
  ]);

  const classes = Array.isArray(classData) ? classData : [];
  const users = Array.isArray(userData) ? userData : [];

  const students = users.filter(user => user.role === "student");

  const counts = {};

  students.forEach(student => {
    const name = student.className || "Noma’lum";
    counts[name] = (counts[name] || 0) + 1;
  });

  const allNames = makeClassNames();

  $("#pageContent").innerHTML = `
    ${pageHeading(
      "Sinflar",
      "Maktab sinflari va o‘quvchilar soni."
    )}

    <div class="panel">
      <h3>Sinf ro‘yxati</h3>
      <p>1–11-sinflar, A/B/V guruhlari.</p>

      <div class="class-grid">
        ${allNames.map(name => `
          <div class="class-card">
            <b>${escapeHTML(name)}</b>
            <small>${counts[name] || 0} nafar o‘quvchi</small>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/* SCHEDULE */

async function renderSchedule() {
  const [classData, userData, scheduleData] = await Promise.all([
    api("/classes"),
    api("/admin/users"),
    api("/schedule")
  ]);

  const classes = Array.isArray(classData) ? classData : [];
  const users = Array.isArray(userData) ? userData : [];
  const schedules = Array.isArray(scheduleData) ? scheduleData : [];

  const teachers = users.filter(user => user.role === "teacher");

  $("#pageContent").innerHTML = `
    ${pageHeading(
      "Dars jadvali",
      "Sinf va o‘qituvchilar uchun dars jadvalini yarating."
    )}

    <div class="panel">
      <h3>Yangi dars qo‘shish</h3>

      <form id="scheduleForm" class="form-grid">

        <label>Sinf
          <select name="className" required>
            <option value="">Sinfni tanlang</option>
            ${classes.map(name => `
              <option value="${escapeHTML(name)}">
                ${escapeHTML(name)}
              </option>
            `).join("")}
          </select>
        </label>

        <label>O‘qituvchi
          <select name="teacherId" required>
            <option value="">O‘qituvchini tanlang</option>
            ${teachers.map(user => `
              <option value="${escapeHTML(user.id)}">
                ${escapeHTML(user.fullName)} — ${escapeHTML(user.subject || "")}
              </option>
            `).join("")}
          </select>
        </label>

        <label>Fan
          <select name="subject" required>
            <option value="">Fanni tanlang</option>
            ${SUBJECTS.map(subject => `
              <option value="${escapeHTML(subject)}">
                ${escapeHTML(subject)}
              </option>
            `).join("")}
          </select>
        </label>

        <label>Hafta kuni
          <select name="day" required>
            ${DAYS.map((day, index) => `
              <option value="${index + 1}">${day}</option>
            `).join("")}
          </select>
        </label>

        <label>Dars raqami
          <select name="lesson" required>
            ${[1, 2, 3, 4, 5, 6, 7].map(n => `
              <option value="${n}">${n}-dars</option>
            `).join("")}
          </select>
        </label>

        <label>Xona
          <input name="room" placeholder="Masalan: 204-xona">
        </label>

        <label>Boshlanish vaqti
          <input name="start" type="time" value="08:00">
        </label>

        <label>Tugash vaqti
          <input name="end" type="time" value="08:45">
        </label>

        <button class="primary full-field" type="submit">
          + Jadvalga qo‘shish
        </button>
      </form>
    </div>

    <div class="panel">
      <h3>Mavjud darslar</h3>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Sinf</th>
              <th>Kun</th>
              <th>Dars</th>
              <th>Fan</th>
              <th>O‘qituvchi</th>
              <th>Xona</th>
              <th>Amal</th>
            </tr>
          </thead>

          <tbody>
            ${schedules.length ? schedules.map(item => `
              <tr>
                <td>${escapeHTML(item.className)}</td>
                <td>${escapeHTML(DAYS[(Number(item.day) || 1) - 1] || "—")}</td>
                <td>${escapeHTML(item.lesson)}</td>
                <td>${escapeHTML(item.subject)}</td>
                <td>${escapeHTML(item.teacherName || "—")}</td>
                <td>${escapeHTML(item.room || "—")}</td>
                <td>
                  <button
                    class="small-btn danger"
                    onclick="deleteSchedule('${escapeHTML(item.id)}')">
                    O‘chirish
                  </button>
                </td>
              </tr>
            `).join("") : `
              <tr>
                <td colspan="7">Darslar hali kiritilmagan.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;

  $("#scheduleForm").addEventListener("submit", async event => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());

    body.day = Number(body.day);
    body.lesson = Number(body.lesson);

    try {
      await api("/admin/schedule", {
        method: "POST",
        body: JSON.stringify(body)
      });

      showToast("Dars jadvalga qo‘shildi.");
      renderSchedule();

    } catch (error) {
      showToast(error.message, true);
    }
  });
}

async function deleteSchedule(id) {
  if (!confirm("Bu darsni jadvaldan o‘chirasizmi?")) {
    return;
  }

  try {
    await api(`/admin/schedule/${encodeURIComponent(id)}`, {
      method: "DELETE"
    });

    showToast("Dars o‘chirildi.");
    renderSchedule();

  } catch (error) {
    showToast(error.message, true);
  }
}

/* SECURITY */

function renderSecurity() {
  $("#pageContent").innerHTML = `
    ${pageHeading(
      "Xavfsizlik",
      "Admin hisobingiz parolini yangilang."
    )}

    <div class="panel" style="max-width:600px">
      <h3>🔐 Parolni almashtirish</h3>

      <form id="passwordForm">
        <label>Eski parol
          <input
            name="oldPassword"
            type="password"
            required
            autocomplete="current-password">
        </label>

        <label>Yangi parol
          <input
            name="newPassword"
            type="password"
            required
            minlength="8"
            autocomplete="new-password">
        </label>

        <label>Yangi parolni tasdiqlang
          <input
            name="confirmPassword"
            type="password"
            required
            minlength="8"
            autocomplete="new-password">
        </label>

        <button class="primary" type="submit">
          Parolni yangilash
        </button>
      </form>
    </div>
  `;

  $("#passwordForm").addEventListener("submit", async event => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const oldPassword = form.get("oldPassword");
    const newPassword = form.get("newPassword");
    const confirmPassword = form.get("confirmPassword");

    if (newPassword !== confirmPassword) {
      showToast("Yangi parollar mos kelmadi.", true);
      return;
    }

    try {
      await api("/change-password", {
        method: "POST",
        body: JSON.stringify({
          oldPassword,
          newPassword
        })
      });

      event.currentTarget.reset();
      showToast("Parol muvaffaqiyatli yangilandi.");

    } catch (error) {
      showToast(error.message, true);
    }
  });
}

/* START */

restoreSession();
