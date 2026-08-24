/* ==========================================================================
   NAMAF CONSULTING — page Actualités
   --------------------------------------------------------------------------
   ⚠️ DÉMO CÔTÉ CLIENT
   Les actualités sont stockées dans le localStorage du navigateur : elles ne
   sont visibles que sur CET ordinateur / CE navigateur, pas pour les autres
   visiteurs du site. Le mot de passe admin est écrit en clair dans ce fichier
   et n'offre AUCUNE sécurité réelle.
   C'est volontaire : ça permet de livrer une interface admin fonctionnelle
   tout de suite, sans serveur. Pour publier de vraies actualités visibles par
   tout le monde, il faut brancher un backend (voir README.md, section
   "Passer en production").
   ========================================================================== */

const STORAGE_KEY = "namaf_news_v1";
const ADMIN_SESSION_KEY = "namaf_admin_session";
const ADMIN_PASSWORD = "namaf2026"; // à changer / à remplacer par un vrai backend

const seedArticles = [
  {
    id: "seed-1",
    title: "Namaf Consulting renforce son support technique sur le Copperbelt",
    category: "Vie de l'entreprise",
    date: "2026-06-12",
    image: "",
    excerpt:
      "Une nouvelle équipe de techniciens rejoint nos ateliers de Lubumbashi pour accélérer les interventions sur site auprès de nos clients miniers.",
    content:
      "Une nouvelle équipe de techniciens rejoint nos ateliers de Lubumbashi pour accélérer les interventions sur site auprès de nos clients miniers. Cette montée en puissance s'inscrit dans notre engagement à réduire les temps d'arrêt de production et à garantir la disponibilité des équipements critiques.",
  },
  {
    id: "seed-2",
    title: "Partenariat élargi pour l'équipement de traitement de minerai",
    category: "Partenariats",
    date: "2026-04-03",
    image: "",
    excerpt:
      "Namaf Consulting élargit son portefeuille de concasseurs et cribles avec de nouveaux partenaires internationaux pour répondre à la demande croissante.",
    content:
      "Namaf Consulting élargit son portefeuille de concasseurs et cribles avec de nouveaux partenaires internationaux pour répondre à la demande croissante des sites miniers de la région du Katanga. Cette collaboration permet de proposer des équipements plus rapidement et à des standards de qualité renforcés.",
  },
  {
    id: "seed-3",
    title: "Journée sécurité 2026 : zéro incident sur nos chantiers",
    category: "Sécurité",
    date: "2026-02-18",
    image: "",
    excerpt:
      "Retour sur notre journée annuelle dédiée à la sécurité, un pilier de notre culture d'entreprise depuis notre création en 2011.",
    content:
      "Retour sur notre journée annuelle dédiée à la sécurité, un pilier de notre culture d'entreprise depuis notre création en 2011. Nos équipes techniques et administratives se sont réunies pour rappeler les procédures et partager les bonnes pratiques sur le terrain.",
  },
];

function loadNews() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedArticles));
    return [...seedArticles];
  }
  try {
    return JSON.parse(raw);
  } catch {
    return [...seedArticles];
  }
}

function saveNews(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function isAdmin() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

/* ------------------------------------------------------------------------ */
/* Rendu de la grille publique                                              */
/* ------------------------------------------------------------------------ */
function renderGrid() {
  const grid = document.querySelector("#news-grid");
  if (!grid) return;
  const articles = loadNews().sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!articles.length) {
    grid.innerHTML = `<div class="empty-state">Aucune actualité publiée pour le moment.</div>`;
    return;
  }

  grid.innerHTML = articles
    .map(
      (a) => `
    <article class="news-card" data-reveal>
      <div class="thumb">
        ${
          a.image
            ? `<img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy">`
            : `<div class="img-placeholder">Photo : ${escapeHtml(a.category || "actualité")}</div>`
        }
      </div>
      <div class="body">
        <div class="meta">${escapeHtml(a.category || "Actualité")} · ${formatDate(a.date)}</div>
        <h3>${escapeHtml(a.title)}</h3>
        <p>${escapeHtml(a.excerpt)}</p>
        ${
          isAdmin()
            ? `<div class="actions">
                 <button type="button" data-edit="${a.id}">Modifier</button>
                 <button type="button" class="danger" data-delete="${a.id}">Supprimer</button>
               </div>`
            : ""
        }
      </div>
    </article>`
    )
    .join("");

  // Ré-active l'animation de révélation pour les cartes injectées dynamiquement
  grid.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));

  if (isAdmin()) {
    grid.querySelectorAll("[data-edit]").forEach((btn) =>
      btn.addEventListener("click", () => populateFormForEdit(btn.dataset.edit))
    );
    grid.querySelectorAll("[data-delete]").forEach((btn) =>
      btn.addEventListener("click", () => handleDelete(btn.dataset.delete))
    );
  }
}

function escapeHtml(str = "") {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ------------------------------------------------------------------------ */
/* Espace admin : login                                                     */
/* ------------------------------------------------------------------------ */
function renderAdminArea() {
  const loginBox = document.querySelector("#admin-login");
  const panel = document.querySelector("#admin-panel");
  const badge = document.querySelector("#admin-badge");
  if (!loginBox || !panel) return;

  if (isAdmin()) {
    loginBox.hidden = true;
    panel.hidden = false;
    if (badge) badge.hidden = false;
  } else {
    loginBox.hidden = false;
    panel.hidden = true;
    if (badge) badge.hidden = true;
  }
}

function handleLogin(e) {
  e.preventDefault();
  const input = document.querySelector("#admin-password");
  const msg = document.querySelector("#login-msg");
  if (input.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    input.value = "";
    msg.textContent = "";
    renderAdminArea();
    renderGrid();
  } else {
    msg.textContent = "Mot de passe incorrect.";
    msg.className = "form-msg err";
  }
}

function handleLogout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  renderAdminArea();
  renderGrid();
}

/* ------------------------------------------------------------------------ */
/* Espace admin : formulaire de publication / édition                       */
/* ------------------------------------------------------------------------ */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const msg = document.querySelector("#form-msg");
  const editingId = form.dataset.editingId || null;

  const article = {
    id: editingId || `art-${Date.now()}`,
    title: form.title.value.trim(),
    category: form.category.value.trim() || "Actualité",
    date: form.date.value || new Date().toISOString().slice(0, 10),
    image: form.image.value.trim(),
    excerpt: form.excerpt.value.trim(),
    content: form.content.value.trim(),
  };

  if (!article.title || !article.excerpt) {
    msg.textContent = "Le titre et le résumé sont obligatoires.";
    msg.className = "form-msg err";
    return;
  }

  const articles = loadNews();
  if (editingId) {
    const idx = articles.findIndex((a) => a.id === editingId);
    if (idx !== -1) articles[idx] = article;
  } else {
    articles.unshift(article);
  }
  saveNews(articles);

  msg.textContent = editingId ? "Actualité mise à jour." : "Actualité publiée.";
  msg.className = "form-msg ok";
  resetForm(form);
  renderGrid();
}

function populateFormForEdit(id) {
  const articles = loadNews();
  const article = articles.find((a) => a.id === id);
  if (!article) return;
  const form = document.querySelector("#news-form");
  form.title.value = article.title;
  form.category.value = article.category;
  form.date.value = article.date;
  form.image.value = article.image;
  form.excerpt.value = article.excerpt;
  form.content.value = article.content;
  form.dataset.editingId = article.id;
  document.querySelector("#form-submit-label").textContent = "Mettre à jour";
  openAdminModal();
}

function resetForm(form) {
  form.reset();
  delete form.dataset.editingId;
  document.querySelector("#form-submit-label").textContent = "Publier";
}

function handleDelete(id) {
  if (!confirm("Supprimer définitivement cette actualité ?")) return;
  const articles = loadNews().filter((a) => a.id !== id);
  saveNews(articles);
  renderGrid();
}

/* ------------------------------------------------------------------------ */
/* Modale espace admin                                                      */
/* ------------------------------------------------------------------------ */
function openAdminModal() {
  const modal = document.querySelector("#admin-modal");
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const firstField = isAdmin()
    ? document.querySelector("#title")
    : document.querySelector("#admin-password");
  if (firstField) firstField.focus();
}

function closeAdminModal() {
  const modal = document.querySelector("#admin-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

/* ------------------------------------------------------------------------ */
/* Initialisation                                                           */
/* ------------------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  renderGrid();
  renderAdminArea();

  const loginForm = document.querySelector("#login-form");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);

  const logoutBtn = document.querySelector("#logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

  const newsForm = document.querySelector("#news-form");
  if (newsForm) newsForm.addEventListener("submit", handleFormSubmit);

  const cancelEditBtn = document.querySelector("#cancel-edit");
  if (cancelEditBtn)
    cancelEditBtn.addEventListener("click", () => resetForm(newsForm));

  // Ouverture / fermeture de la modale
  const trigger = document.querySelector("#admin-trigger");
  if (trigger) trigger.addEventListener("click", openAdminModal);

  const closeBtn = document.querySelector("#modal-close");
  if (closeBtn) closeBtn.addEventListener("click", closeAdminModal);

  const overlay = document.querySelector("#admin-modal");
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeAdminModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAdminModal();
  });

  // Arrivée depuis index.html#admin : ouvre la modale automatiquement
  if (window.location.hash === "#admin") openAdminModal();
});
