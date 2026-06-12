(function () {
  const STORAGE_KEY = "studying_apostilas";

  function carregarApostilas(listEl) {
    const { escapeHtml } = window.Studying;
    const arquivos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    listEl.innerHTML = "";

    if (!arquivos.length) {
      listEl.innerHTML =
        '<p class="small-muted">Nenhuma apostila enviada ainda.</p>';
      return;
    }

    arquivos.forEach((arquivo, index) => {
      const item = document.createElement("div");
      item.className = "file-item";
      item.innerHTML = `
        <div style="flex: 1;">
          <input class="rename-input" data-index="${index}" value="${escapeHtml(
            arquivo.name
          )}" />
          <small class="small-muted">${Math.round((arquivo.size || 0) / 1024)} KB</small>
        </div>
        <div class="file-actions">
          <a class="btn secondary ghost-link" href="${arquivo.url}" target="_blank" rel="noopener noreferrer">Abrir</a>
          <button class="btn danger" data-delete="${index}">Excluir</button>
        </div>
      `;
      listEl.appendChild(item);
    });

    listEl.querySelectorAll("[data-delete]").forEach((button) => {
      button.addEventListener("click", () => {
        const arquivosSalvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        arquivosSalvos.splice(Number(button.dataset.delete), 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arquivosSalvos));
        carregarApostilas(listEl);
      });
    });

    listEl.querySelectorAll(".rename-input").forEach((input) => {
      input.addEventListener("blur", () => {
        const novoNome = input.value.trim();
        const arquivosSalvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        const index = Number(input.dataset.index);

        if (!novoNome) {
          input.value = arquivosSalvos[index].name;
          return;
        }

        arquivosSalvos[index].name = novoNome;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(arquivosSalvos));
        carregarApostilas(listEl);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const fileInput = document.getElementById("file-upload");
    const listEl = document.getElementById("apostilas-list");
    const clearButton = document.getElementById("limpar-apostilas");

    if (!fileInput || !listEl || !clearButton) {
      return;
    }

    fileInput.addEventListener("change", (event) => {
      const selecionados = Array.from(event.target.files || []);
      const arquivosSalvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

      if (!selecionados.length) {
        return;
      }

      let processados = 0;

      selecionados.forEach((arquivo) => {
        const duplicado = arquivosSalvos.some(
          (item) => item.name === arquivo.name && item.size === arquivo.size
        );

        if (duplicado) {
          processados += 1;
          if (processados === selecionados.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(arquivosSalvos));
            carregarApostilas(listEl);
          }
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          arquivosSalvos.push({
            name: arquivo.name,
            url: reader.result,
            size: arquivo.size,
          });

          processados += 1;
          if (processados === selecionados.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(arquivosSalvos));
            carregarApostilas(listEl);
          }
        };

        reader.onerror = () => {
          processados += 1;
          if (processados === selecionados.length) {
            carregarApostilas(listEl);
          }
        };

        reader.readAsDataURL(arquivo);
      });

      event.target.value = "";
    });

    clearButton.addEventListener("click", () => {
      if (confirm("Deseja apagar todas as apostilas salvas?")) {
        localStorage.removeItem(STORAGE_KEY);
        carregarApostilas(listEl);
      }
    });

    carregarApostilas(listEl);
  });
})();