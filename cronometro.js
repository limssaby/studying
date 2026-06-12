(function () {
  const STORAGE_KEY = "studying_cronometro_historico";
  let intervalId = null;
  let elapsedSeconds = 0;

  function renderHistorico(container) {
    const historico = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!historico.length) {
      container.innerHTML =
        '<p class="small-muted">Nenhuma sessão registrada ainda.</p>';
      return;
    }

    container.innerHTML = `
      <div class="card">
        <h4>Histórico de sessões</h4>
        <ul style="margin-top: 10px; padding-left: 18px;">
          ${historico
            .map(
              (item) =>
                `<li><strong>${item.exibicao}</strong> - ${item.data}</li>`
            )
            .join("")}
        </ul>
        <button class="btn secondary" id="limpar-historico" style="margin-top: 12px;">Limpar histórico</button>
      </div>
    `;

    document.getElementById("limpar-historico").addEventListener("click", () => {
      if (confirm("Deseja apagar o histórico do cronômetro?")) {
        localStorage.removeItem(STORAGE_KEY);
        renderHistorico(container);
      }
    });
  }

  function salvarSessao(container) {
    const { formatTime } = window.Studying;
    const historico = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    historico.push({
      tempo: elapsedSeconds,
      exibicao: formatTime(elapsedSeconds),
      data: new Date().toLocaleString("pt-BR"),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(historico));
    renderHistorico(container);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const { formatTime } = window.Studying;
    const display = document.getElementById("timer-display");
    const startButton = document.getElementById("start-timer");
    const stopButton = document.getElementById("stop-timer");
    const resetButton = document.getElementById("reset-timer");
    const historyContainer = document.getElementById("historico-cronometro");

    if (!display || !startButton || !stopButton || !resetButton || !historyContainer) {
      return;
    }

    startButton.addEventListener("click", () => {
      if (intervalId) {
        return;
      }

      intervalId = window.setInterval(() => {
        elapsedSeconds += 1;
        display.textContent = formatTime(elapsedSeconds);
      }, 1000);
    });

    stopButton.addEventListener("click", () => {
      if (!intervalId) {
        return;
      }

      clearInterval(intervalId);
      intervalId = null;

      if (elapsedSeconds > 0) {
        salvarSessao(historyContainer);
      }
    });

    resetButton.addEventListener("click", () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }

      elapsedSeconds = 0;
      display.textContent = formatTime(elapsedSeconds);
    });

    renderHistorico(historyContainer);
  });
})();