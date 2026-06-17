async function api(path, options = {}) {
  const resp = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (resp.status === 204) return null;
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(friendlyError(data.detail, resp.status));
  }
  return data;
}

function friendlyError(detail, status) {
  const raw = typeof detail === "string" ? detail : "Nao foi possivel concluir a operacao.";
  if (status === 409) {
    if (raw.includes("cpf") || raw.includes("usuario_cpf")) {
      return "Este CPF ja esta cadastrado no sistema.";
    }
    if (raw.includes("emprestimo ativo")) {
      return "Este leitor ja possui emprestimo ativo desta obra.";
    }
    if (raw.includes("livro") || raw.includes("categoria")) {
      return "Nao e possivel excluir: existem obras vinculadas a esta categoria.";
    }
    return "Operacao nao permitida: registro duplicado ou vinculado.";
  }
  if (status === 404) return "Registro nao encontrado.";
  if (status === 503) return "Sistema temporariamente indisponivel.";
  return "Nao foi possivel concluir a operacao. Tente novamente.";
}

function showAlert(id, message, type = "error") {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = `alert alert-${type}`;
  el.textContent = message;
  el.classList.remove("hidden");
}

function hideAlert(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

function statusBadge(status) {
  const map = {
    EM_ANDAMENTO: "badge-andamento",
    DEVOLVIDO: "badge-devolvido",
    ATRASADO: "badge-atrasado",
  };
  const labels = {
    EM_ANDAMENTO: "Em andamento",
    DEVOLVIDO: "Devolvido",
    ATRASADO: "Atrasado",
  };
  return `<span class="badge ${map[status] || ""}">${labels[status] || status}</span>`;
}

function setActiveNav(page) {
  document.querySelectorAll("nav a[data-page]").forEach((a) => {
    a.classList.toggle("active", a.dataset.page === page);
  });
}

async function loadCategorias(id) {
  const cats = await api("/categorias");
  const sel = document.getElementById(id);
  if (sel) sel.innerHTML = cats.map((c) => `<option value="${c.id_categoria}">${c.nome}</option>`).join("");
  return cats;
}

async function loadUsuarios(id) {
  const users = await api("/usuarios");
  const labels = { ESTUDANTE: "Estudante", PROFESSOR: "Professor", FUNCIONARIO: "Funcionário" };
  const sel = document.getElementById(id);
  if (sel) {
    sel.innerHTML = users.map((u) => {
      const perfil = u.tipo ? ` (${labels[u.tipo] || u.tipo})` : "";
      return `<option value="${u.id_usuario}">${u.nome}${perfil}</option>`;
    }).join("");
  }
  return users;
}

async function loadLivrosSelect(id) {
  const livros = await api("/livros");
  const sel = document.getElementById(id);
  if (sel) sel.innerHTML = livros.map((l) => `<option value="${l.id_livro}">${l.titulo}</option>`).join("");
  return livros;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
