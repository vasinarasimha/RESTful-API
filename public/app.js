const API_BASE = "/api/v1";
const STORAGE_KEY = "assignment_auth";
const page = document.body.dataset.page || "home";
const toast = document.getElementById("toast");

const protectedPages = new Set(["dashboard", "tasks", "task-form", "admin"]);
const guestPages = new Set(["register", "login"]);

const getAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch (error) {
    return null;
  }
};

const setAuth = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  renderAuthState();
};

const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEY);
  renderAuthState();
};

const showToast = (message, type = "success") => {
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.className = `toast ${type}`;

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.className = "toast hidden";
    toast.textContent = "";
  }, 3500);
};

const request = async (path, options = {}) => {
  const auth = getAuth();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (auth?.token) {
    headers.Authorization = `Bearer ${auth.token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
};

const redirectTo = (path) => {
  window.location.href = path;
};

const syncVisibility = (isAuthenticated) => {
  document.querySelectorAll("[data-auth-only]").forEach((element) => {
    element.classList.toggle("hidden", !isAuthenticated);
  });

  document.querySelectorAll("[data-guest-only]").forEach((element) => {
    element.classList.toggle("hidden", isAuthenticated);
  });
};

const renderAuthState = () => {
  const auth = getAuth();
  const isAuthenticated = Boolean(auth);

  document.querySelectorAll("[data-auth-status]").forEach((element) => {
    element.textContent = isAuthenticated ? "Authenticated" : "Logged out";
  });

  document.querySelectorAll("[data-current-user]").forEach((element) => {
    element.textContent = auth?.user?.email || "-";
  });

  document.querySelectorAll("[data-current-role]").forEach((element) => {
    element.textContent = auth?.user?.role || "-";
  });

  syncVisibility(isAuthenticated);
};

const ensureAccess = () => {
  const auth = getAuth();

  if (protectedPages.has(page) && !auth) {
    redirectTo("/login");
    return false;
  }

  if (guestPages.has(page) && auth) {
    redirectTo("/dashboard");
    return false;
  }

  return true;
};

const attachGlobalActions = () => {
  document.querySelectorAll("[data-action='logout']").forEach((button) => {
    button.addEventListener("click", () => {
      clearAuth();
      redirectTo("/login");
    });
  });

  const seedAdminHint = document.getElementById("seedAdminHint");
  if (seedAdminHint) {
    seedAdminHint.addEventListener("click", () => {
      showToast("Run `npm run seed:admin` after setup to create the admin user.");
    });
  }
};

const renderTasks = (tasks, tasksList) => {
  if (!tasksList) {
    return;
  }

  if (!tasks.length) {
    tasksList.className = "task-list empty-state";
    tasksList.textContent = "No tasks yet. Create one to get started.";
    return;
  }

  tasksList.className = "task-list";
  tasksList.innerHTML = tasks
    .map(
      (task) => `
        <article class="task-card">
          <div class="task-meta">
            <span class="status-pill">${task.status}</span>
            <span>${new Date(task.createdAt).toLocaleString()}</span>
          </div>
          <h3>${task.title}</h3>
          <p>${task.description || "No description provided."}</p>
          <div class="toolbar">
            <a href="/task-form?id=${task.id}">Edit</a>
            <button type="button" class="ghost" data-delete-task="${task.id}">Delete</button>
          </div>
        </article>
      `
    )
    .join("");
};

const loadTasks = async () => {
  const tasksList = document.getElementById("tasksList");
  if (!tasksList) {
    return;
  }

  try {
    const response = await request("/tasks");
    renderTasks(response.data, tasksList);
  } catch (error) {
    tasksList.className = "task-list empty-state";
    tasksList.textContent = "Unable to load tasks right now.";
    showToast(error.message, "error");
  }
};

const initRegisterPage = () => {
  const registerForm = document.getElementById("registerForm");
  if (!registerForm) {
    return;
  }

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
      name: registerForm.elements.name.value,
      email: registerForm.elements.email.value,
      password: registerForm.elements.password.value,
    };

    try {
      const response = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setAuth(response.data);
      registerForm.reset();
      redirectTo("/dashboard");
    } catch (error) {
      showToast(error.message, "error");
    }
  });
};

const initLoginPage = () => {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) {
    return;
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
      email: loginForm.elements.email.value,
      password: loginForm.elements.password.value,
    };

    try {
      const response = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setAuth(response.data);
      loginForm.reset();
      redirectTo("/dashboard");
    } catch (error) {
      showToast(error.message, "error");
    }
  });
};

const initDashboardPage = () => {
  const loadProfileBtn = document.getElementById("loadProfileBtn");
  const profileOutput = document.getElementById("profileOutput");

  if (!loadProfileBtn || !profileOutput) {
    return;
  }

  loadProfileBtn.addEventListener("click", async () => {
    try {
      const response = await request("/auth/me");
      const auth = getAuth();
      setAuth({
        ...auth,
        user: response.data,
      });
      profileOutput.textContent = JSON.stringify(response.data, null, 2);
      showToast("Profile loaded.");
    } catch (error) {
      showToast(error.message, "error");
    }
  });
};

const initTasksPage = () => {
  const refreshTasksBtn = document.getElementById("refreshTasksBtn");
  if (!refreshTasksBtn) {
    return;
  }

  refreshTasksBtn.addEventListener("click", loadTasks);

  document.addEventListener("click", async (event) => {
    const deleteButton = event.target.closest("[data-delete-task]");
    if (!deleteButton) {
      return;
    }

    try {
      await request(`/tasks/${deleteButton.dataset.deleteTask}`, {
        method: "DELETE",
      });
      showToast("Task deleted successfully.");
      await loadTasks();
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  loadTasks();
};

const initTaskFormPage = () => {
  const taskForm = document.getElementById("taskForm");
  const taskFormTitle = document.getElementById("taskFormTitle");
  const formIntro = document.getElementById("taskFormIntro");
  const cancelEditBtn = document.getElementById("cancelEditBtn");

  if (!taskForm || !taskFormTitle || !formIntro || !cancelEditBtn) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const taskId = params.get("id");

  const loadTask = async () => {
    if (!taskId) {
      return;
    }

    try {
      const response = await request(`/tasks/${taskId}`);
      const { data } = response;
      taskForm.elements.id.value = data.id;
      taskForm.elements.title.value = data.title;
      taskForm.elements.description.value = data.description || "";
      taskForm.elements.status.value = data.status;
      taskFormTitle.textContent = "Edit Task";
      formIntro.textContent = "Update the selected task, then save your changes.";
      cancelEditBtn.classList.remove("hidden");
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const currentTaskId = taskForm.elements.id.value;
    const payload = {
      title: taskForm.elements.title.value,
      description: taskForm.elements.description.value,
      status: taskForm.elements.status.value,
    };

    try {
      await request(currentTaskId ? `/tasks/${currentTaskId}` : "/tasks", {
        method: currentTaskId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      redirectTo("/tasks");
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  cancelEditBtn.addEventListener("click", () => {
    redirectTo("/tasks");
  });

  loadTask();
};

const initAdminPage = () => {
  const loadUsersBtn = document.getElementById("loadUsersBtn");
  const usersOutput = document.getElementById("usersOutput");

  if (!loadUsersBtn || !usersOutput) {
    return;
  }

  loadUsersBtn.addEventListener("click", async () => {
    try {
      const response = await request("/admin/users");
      usersOutput.textContent = JSON.stringify(response.data, null, 2);
      showToast("Loaded admin users endpoint.");
    } catch (error) {
      usersOutput.textContent = "[]";
      showToast(error.message, "error");
    }
  });
};

renderAuthState();

if (ensureAccess()) {
  attachGlobalActions();
  initRegisterPage();
  initLoginPage();
  initDashboardPage();
  initTasksPage();
  initTaskFormPage();
  initAdminPage();
}
