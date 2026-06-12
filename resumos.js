(function () {
  const STORAGE_KEY = "studying_resumos";

  function renderResumoSalvo(container, textarea) {
    const { escapeHtml } = window.Studying;
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"meuResumo":""}');

    if (!data.meuResumo) {
      container.innerHTML =
        '<p class="small-muted">Nenhum resumo pessoal salvo ainda.</p>';
      return;
    }

    container.innerHTML = `
      <div class="card">
        <h4>Seu resumo salvo</h4>
        <p style="margin-top: 10px;">${escapeHtml(data.meuResumo)}</p>
        <div class="resumo-actions" style="margin-top: 12px;">
          <button class="btn secondary" id="editar-resumo">Editar</button>
          <button class="btn danger" id="apagar-resumo">Apagar</button>
        </div>
      </div>
    `;

    document.getElementById("editar-resumo").addEventListener("click", () => {
      textarea.value = data.meuResumo;
      textarea.focus();
    });

    document.getElementById("apagar-resumo").addEventListener("click", () => {
      if (confirm("Deseja apagar o resumo salvo?")) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ meuResumo: "" }));
        renderResumoSalvo(container, textarea);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const textarea = document.getElementById("meu-resumo");
    const saveButton = document.getElementById("salvar-resumo");
    const clearButton = document.getElementById("limpar-resumo");
    const savedContainer = document.getElementById("meu-resumo-salvo");

    if (!textarea || !saveButton || !clearButton || !savedContainer) {
      return;
    }

    saveButton.addEventListener("click", () => {
      const texto = textarea.value.trim();
      if (!texto) {
        alert("Escreva algo antes de salvar o resumo.");
        return;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify({ meuResumo: texto }));
      textarea.value = "";
      renderResumoSalvo(savedContainer, textarea);
    });

    clearButton.addEventListener("click", () => {
      textarea.value = "";
    });

    renderResumoSalvo(savedContainer, textarea);
  });
})();