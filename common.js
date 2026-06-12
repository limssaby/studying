(function () {
  const pageConfig = {
    dashboard: {
      title: "Dashboard",
      description:
        "Visão geral da plataforma, atalhos rápidos e acompanhamento do seu ritmo de estudo.",
    },
    banco: {
      title: "Banco de Questões",
      description:
        "Escolha a matéria, responda às questões e receba feedback imediato.",
    },
    videoaulas: {
      title: "Videoaulas",
      description:
        "Espaço preparado para organizar trilhas de vídeo, playlists e progresso.",
    },
    apostilas: {
      title: "Apostilas",
      description:
        "Área para armazenar materiais e abrir seus arquivos enviados localmente.",
    },
    resumos: {
      title: "Resumos",
      description:
        "Consulte resumos prontos e escreva o seu próprio conteúdo salvo no navegador.",
    },
    cronograma: {
      title: "Cronograma Personalizado",
      description:
        "Monte sua semana de estudos e mantenha as tarefas organizadas por dia.",
    },
    comunidade: {
      title: "Comunidade",
      description:
        "Troque respostas rápidas com a comunidade e registre suas contribuições.",
    },
    cronometro: {
      title: "Cronômetro de Estudos",
      description:
        "Acompanhe sessões de foco e mantenha um histórico local das suas horas estudadas.",
    },
    config: {
      title: "Configurações",
      description:
        "Página reservada para preferências, personalização e ajustes futuros.",
    },
  };

  function escapeHtml(text) {
    return String(text || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatTime(totalSeconds) {
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0"
    );
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }

  function closeSidebarOnMobile() {
    if (window.innerWidth <= 900) {
      document.body.classList.remove("sidebar-open");
    }
  }

  function initLayout() {
    const page = document.body.dataset.page || "dashboard";
    const config = pageConfig[page] || pageConfig.dashboard;
    const titleEl = document.getElementById("page-title");
    const descEl = document.getElementById("page-description");
    const toggle = document.getElementById("sidebar-toggle");
    const main = document.getElementById("main");

    if (titleEl) {
      titleEl.textContent = config.title;
    }

    if (descEl) {
      descEl.textContent = config.description;
    }

    document
      .querySelectorAll(".menu a[data-page]")
      .forEach((link) => link.classList.toggle("active", link.dataset.page === page));

    if (toggle) {
      toggle.addEventListener("click", () => {
        document.body.classList.toggle("sidebar-open");
      });
    }

    if (main) {
      main.addEventListener("click", closeSidebarOnMobile);
    }
  }

  window.Studying = {
    escapeHtml,
    formatTime,
    initLayout,
    closeSidebarOnMobile,
  };

  document.addEventListener("DOMContentLoaded", initLayout);
})();