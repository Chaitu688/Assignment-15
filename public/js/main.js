const TOKEN_KEY = "jwt_token";
const USER_KEY = "auth_user";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

function setAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(String(str)));
  return div.innerHTML;
}

async function authFetch(url, options = {}) {
  const token = getToken();
  return fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
}

// Update navbar based on localStorage
function updateNav() {
  const user = getUser();
  const navAuth = document.getElementById("nav-auth");
  if (!navAuth) return;

  if (user) {
    navAuth.innerHTML = `
      <li class="nav-item d-flex align-items-center">
        <span class="navbar-text text-white-50 me-2">
          Welcome, <strong class="text-white">${escapeHtml(user.name)}</strong>
        </span>
      </li>
      <li class="nav-item">
        <button class="btn btn-outline-light btn-sm" id="logout-btn">Logout</button>
      </li>`;

    document.getElementById("logout-btn").addEventListener("click", () => {
      clearAuth();
      window.location.href = "/auth/login";
    });

    document.body.classList.add("is-logged-in");
  } else {
    navAuth.innerHTML = `
      <li class="nav-item">
        <a class="btn btn-outline-light btn-sm me-1" href="/auth/login">Login</a>
      </li>
      <li class="nav-item">
        <a class="btn btn-light btn-sm text-primary fw-semibold" href="/auth/signup">Sign Up</a>
      </li>`;
  }
}

// Handle add / edit form submissions via fetch
function initStudentForm() {
  const form = document.getElementById("student-form");
  if (!form) return;

  if (!getToken()) {
    window.location.href = "/auth/login";
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    const res = await authFetch(form.action, {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (res.status === 401) {
      clearAuth();
      window.location.href = "/auth/login";
      return;
    }

    const result = await res.json();

    if (res.ok) {
      window.location.href = `/students?message=${encodeURIComponent(result.message)}`;
    } else {
      const errorEl = document.getElementById("form-error");
      if (errorEl) {
        errorEl.textContent = result.message || "Something went wrong.";
        errorEl.classList.remove("d-none");
      }
    }
  });
}

// Handle delete buttons
function initDeleteButtons() {
  document.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("Are you sure you want to delete this student?")) return;

      const res = await authFetch(`/students/delete/${btn.dataset.deleteId}`);

      if (res.status === 401) {
        clearAuth();
        window.location.href = "/auth/login";
        return;
      }

      const result = await res.json();
      if (res.ok) {
        window.location.href = `/students?message=${encodeURIComponent(result.message)}`;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateNav();
  initStudentForm();
  initDeleteButtons();
});
