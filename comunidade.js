(function () {
  const STORAGE_KEY = "studying_comunidade";
  const perguntas = [
    { id: 1, text: "Como você organiza seu tempo de estudos?" },
    { id: 2, text: "Qual técnica de memorização funciona melhor para você?" },
    { id: 3, text: "Alguém tem dica prática para cálculo?" },
  ];

  function renderPerguntas(container) {
    const { escapeHtml } = window.Studying;
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    container.innerHTML = "";

    perguntas.forEach((pergunta) => {
      const replies = saved[pergunta.id] || [];
      const card = document.createElement("article");
      card.className = "question";
      card.innerHTML = `
        <strong>${escapeHtml(pergunta.text)}</strong>
        <div class="meta">Pergunta #${pergunta.id} • ${replies.length} resposta(s)</div>
        <div class="reply-list" id="replies-${pergunta.id}">
          ${
            replies.length
              ? replies
                  .map(
                    (reply) => `
                      <div class="reply">
                        <strong>${escapeHtml(reply.user || "Você")}</strong>
                        <p style="margin-top: 6px;">${escapeHtml(reply.text)}</p>
                      </div>
                    `
                  )
                  .join("")
              : '<small>Seja a primeira pessoa a responder.</small>'
          }
        </div>
        <div class="toolbar" style="margin-top: 12px;">
          <input class="input" id="resp-${pergunta.id}" placeholder="Escreva sua resposta..." />
          <button class="btn" data-qid="${pergunta.id}">Responder</button>
        </div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll("[data-qid]").forEach((button) => {
      button.addEventListener("click", () => {
        const qid = button.dataset.qid;
        const input = document.getElementById(`resp-${qid}`);
        const texto = input.value.trim();

        if (!texto) {
          alert("Escreva uma resposta antes de enviar.");
          return;
        }

        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        data[qid] = data[qid] || [];
        data[qid].push({
          user: "Você",
          text: texto,
          date: new Date().toISOString(),
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        renderPerguntas(container);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("questions-list");
    if (!container) {
      return;
    }

    renderPerguntas(container);
  });
})();