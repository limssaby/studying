(function () {
  const STORAGE_KEY = "studying_cronograma";
  const dias = ["segunda", "terca", "quarta", "quinta", "sexta", "sabado", "domingo"];
  const labels = {
    segunda: "Seg",
    terca: "Ter",
    quarta: "Qua",
    quinta: "Qui",
    sexta: "Sex",
    sabado: "Sáb",
    domingo: "Dom",
  };
  const sugestoes = {
    segunda: ["Revisar Álgebra - 1h", "Ler capítulo de Biologia"],
    quarta: ["Prática de Programação - 2h"],
    sexta: ["Simulado geral - 1h"],
  };

  function getCronograma() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  }

  function saveCronograma(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function renderCronograma(container) {
    const { escapeHtml } = window.Studying;
    const saved = getCronograma();
    container.innerHTML = "";

    dias.forEach((dia) => {
      const coluna = document.createElement("div");
      coluna.className = "day";
      const tarefas = saved[dia] || sugestoes[dia] || [];

      coluna.innerHTML = `
        <h4>
          <span>${labels[dia]}</span>
          <span class="small-muted">${tarefas.length} tarefa(s)</span>
        </h4>
        <div id="list-${dia}"></div>
      `;

      const list = coluna.querySelector(`#list-${dia}`);
      if (!tarefas.length) {
        list.innerHTML = '<p class="small-muted">Sem tarefas.</p>';
      } else {
        tarefas.forEach((tarefa, index) => {
          const item = document.createElement("div");
          item.className = "task";
          item.innerHTML = `
            <span contenteditable="true" data-day="${dia}" data-index="${index}" style="flex:1;">${escapeHtml(
              tarefa
            )}</span>
            <button class="btn secondary" data-delete-day="${dia}" data-delete-index="${index}">Remover</button>
          `;
          list.appendChild(item);
        });
      }

      container.appendChild(coluna);
    });

    container.querySelectorAll("[data-delete-day]").forEach((button) => {
      button.addEventListener("click", () => {
        const data = getCronograma();
        const dia = button.dataset.deleteDay;
        const index = Number(button.dataset.deleteIndex);
        data[dia] = data[dia] || [];
        data[dia].splice(index, 1);
        saveCronograma(data);
        renderCronograma(container);
      });
    });

    container.querySelectorAll('[contenteditable="true"]').forEach((field) => {
      field.addEventListener("blur", () => {
        const texto = field.textContent.trim();
        const dia = field.dataset.day;
        const index = Number(field.dataset.index);
        const data = getCronograma();
        data[dia] = data[dia] || [];
        data[dia][index] = texto;
        saveCronograma(data);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const selectDia = document.getElementById("select-dia");
    const tarefaInput = document.getElementById("tarefa-text");
    const addButton = document.getElementById("add-tarefa");
    const saveButton = document.getElementById("salvar-cronograma");
    const grid = document.getElementById("schedule-grid");

    if (!selectDia || !tarefaInput || !addButton || !saveButton || !grid) {
      return;
    }

    addButton.addEventListener("click", () => {
      const texto = tarefaInput.value.trim();
      const dia = selectDia.value;

      if (!texto) {
        alert("Escreva uma tarefa antes de adicionar.");
        return;
      }

      const data = getCronograma();
      data[dia] = data[dia] || [];
      data[dia].push(texto);
      saveCronograma(data);
      tarefaInput.value = "";
      renderCronograma(grid);
    });

    saveButton.addEventListener("click", () => {
      alert("Cronograma salvo localmente no navegador.");
    });

    window.addEventListener("beforeunload", () => {
      const data = getCronograma();
      dias.forEach((dia) => {
        const list = document.getElementById(`list-${dia}`);
        if (!list) {
          return;
        }

        const tarefas = Array.from(list.querySelectorAll('[contenteditable="true"]')).map(
          (item) => item.textContent.trim()
        );

        if (tarefas.length) {
          data[dia] = tarefas;
        }
      });
      saveCronograma(data);
    });

    renderCronograma(grid);
  });
})();