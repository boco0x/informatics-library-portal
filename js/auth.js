(function () {
  const DB_KEY = "reinsa_mock_users_db";
  const SESSION_KEY = "reinsa_current_user";

  // دالة لقراءة قاعدة البيانات الوهمية من localStorage
  function getUsersDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  // دالة لحفظ قاعدة البيانات الوهمية
  function saveUsersDB(users) {
    localStorage.setItem(DB_KEY, JSON.stringify(users));
  }

  // التعامل مع صفحة Register
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const regMessage = document.getElementById("regMessage");

    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const fullName = document.getElementById("regFullName").value.trim();
      const role = document.getElementById("regRole").value;
      const username = document.getElementById("regUsername").value.trim().toLowerCase();
      const password = document.getElementById("regPassword").value;

      if (!fullName || !username || !password) {
        regMessage.textContent = "Silakan lengkapi semua data pendaftaran.";
        return;
      }

      if (password.length < 4) {
        regMessage.textContent = "Password minimal 4 karakter.";
        return;
      }

      const users = getUsersDB();
      const alreadyExists = users.some(
        (u) => u.username === username && u.role === role
      );

      if (alreadyExists) {
        regMessage.textContent = "Akun dengan NIM/Email dan peran ini sudah terdaftar. Silakan login.";
        return;
      }

      users.push({
        fullName,
        role,
        username,
        password
      });

      saveUsersDB(users);
      regMessage.textContent = "Pendaftaran berhasil! Mengalihkan ke halaman masuk...";

      setTimeout(() => {
        const prefix = window.location.pathname.includes("/pages/") ? "../" : "";
        window.location.href = `${prefix}index.html`;
      }, 900);
    });
  }

  // التعامل مع صفحة Login (في index.html)
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const messageEl = document.getElementById("message");

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const role = document.getElementById("userRole").value;
      const username = document.getElementById("username").value.trim().toLowerCase();
      const password = document.getElementById("password").value;

      if (!username || !password) {
        messageEl.textContent = "Silakan isi NIM/Email dan password terlebih dahulu.";
        return;
      }

      const users = getUsersDB();

      // لو مفيش أي حساب مسجل أصلاً أو الحساب مش موجود
      const matchedUser = users.find(
        (u) => u.username === username && u.role === role
      );

      if (!matchedUser) {
        messageEl.innerHTML =
          'Akun belum terdaftar. Silakan <a href="pages/register.html">daftar (Register)</a> terlebih dahulu.';
        return;
      }

      if (matchedUser.password !== password) {
        messageEl.textContent = "Password salah. Silakan coba lagi.";
        return;
      }

      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          fullName: matchedUser.fullName,
          role: matchedUser.role,
          username: matchedUser.username
        })
      );

      messageEl.textContent = "Login berhasil! Mengalihkan ke dashboard...";
      setTimeout(() => {
        window.location.href = "pages/dashboard.html";
      }, 700);
    });
  }

  // زر إظهار/إخفاء الباسورد لو موجود
  const togglePasswordBtn = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", function () {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
    });
  }
})();
