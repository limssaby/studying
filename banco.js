(function () {
  const questoesPorMateria = {
    matematica: [
      {
        pergunta:
          "Uma cozinheira faz 50 docinhos esféricos de 2 cm de diâmetro com uma receita-base. Para entregar 150 docinhos de 4 cm de diâmetro, quantas porções da receita ela deve preparar?",
        opcoes: ["2", "3", "6", "12", "24"],
        correta: "24",
      },
      {
        pergunta:
          "Uma caixa-d'água tem volume de 28 080 litros. Na maquete, ela mede 2 cm x 3,51 cm x 4 cm. Qual foi a escala usada?",
        opcoes: ["1 : 10", "1 : 100", "1 : 1 000", "1 : 10 000", "1 : 100 000"],
        correta: "1 : 100",
      },
    ],
    biologia: [
      {
        pergunta:
          "Corredores ecológicos conectam áreas fragmentadas para deslocamento de espécies e dispersão de sementes. Essa estratégia recupera a biodiversidade porque:",
        opcoes: [
          "propicia o fluxo gênico.",
          "intensifica o manejo de espécies.",
          "amplia o processo de ocupação humana.",
          "aumenta o número de indivíduos nas populações.",
          "favorece a formação de ilhas de proteção integral.",
        ],
        correta: "propicia o fluxo gênico.",
      },
      {
        pergunta:
          "Na distrofia muscular de Duchenne em gêmeas monozigóticas heterozigóticas, uma manifesta a doença e a outra não. Isso pode ser explicado por:",
        opcoes: [
          "dominância incompleta do alelo mutante.",
          "falha na separação dos cromossomos X.",
          "recombinação cromossômica embrionária.",
          "inativação aleatória de um dos cromossomos X.",
          "origem paterna distinta do cromossomo mutante.",
        ],
        correta: "inativação aleatória de um dos cromossomos X.",
      },
    ],
    quimica: [
      {
        pergunta:
          "As abelhas rainha e operária produzem ácidos sinalizadores diferentes, com mesma fórmula molecular, mas arranjo distinto dos átomos. A diferença está na:",
        opcoes: [
          "fórmula estrutural.",
          "fórmula molecular.",
          "identificação dos tipos de ligação.",
          "contagem do número de carbonos.",
          "identificação dos grupos funcionais.",
        ],
        correta: "fórmula estrutural.",
      },
      {
        pergunta:
          "Um fóssil de 30 g emite 6 750 emissões beta por hora. Sabendo que o carbono-14 reduz pela metade a cada 5 730 anos, qual é sua idade?",
        opcoes: ["450", "1 433", "11 460", "17 190", "27 000"],
        correta: "11 460",
      },
    ],
    fisica: [
      {
        pergunta:
          "Um balanço usa cordas com tensão de ruptura 25% maior que a tensão máxima calculada. Considerando massa de 24 kg, g = 10 m/s² e ângulo máximo de 90°, qual deve ser a tensão de ruptura escolhida?",
        opcoes: ["120 N", "300 N", "360 N", "450 N", "900 N"],
        correta: "450 N",
      },
    ],
    portugues: [
      {
        pergunta:
          "Em uma dissertação, qual alternativa apresenta um conectivo adequado para introduzir contraste entre ideias?",
        opcoes: ["Portanto", "Além disso", "No entanto", "Logo", "Assim"],
        correta: "No entanto",
      },
    ],
    historia: [
      {
        pergunta: "Em que ano ocorreu a Independência do Brasil?",
        opcoes: ["1500", "1822", "1889", "1930"],
        correta: "1822",
      },
    ],
  };

  function renderQuestoes(materia, container) {
    const { escapeHtml } = window.Studying;
    container.innerHTML = "";

    const questoes = questoesPorMateria[materia] || [];
    if (!questoes.length) {
      container.innerHTML =
        '<p class="small-muted">Ainda não há questões cadastradas para essa matéria.</p>';
      return;
    }

    questoes.forEach((questao, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <h4>Questão ${index + 1}</h4>
        <p>${escapeHtml(questao.pergunta)}</p>
        <div class="stack" style="margin-top: 12px;">
          ${questao.opcoes
            .map(
              (opcao) => `
                <button class="btn secondary opcao" data-correta="${escapeHtml(
                  questao.correta
                )}">
                  ${escapeHtml(opcao)}
                </button>
              `
            )
            .join("")}
        </div>
        <div class="feedback small-muted" style="margin-top: 12px;"></div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll(".opcao").forEach((button) => {
      button.addEventListener("click", () => {
        const card = button.closest(".card");
        const feedback = card.querySelector(".feedback");
        const correta = button.dataset.correta;
        const resposta = button.textContent.trim();

        if (resposta === correta) {
          feedback.innerHTML = `<strong style="color:${"#15803d"}">Resposta correta.</strong>`;
        } else {
          feedback.innerHTML = `<strong style="color:${"#b91c1c"}">Resposta incorreta.</strong> Correta: ${escapeHtml(
            correta
          )}`;
        }

        card.querySelectorAll(".opcao").forEach((item) => {
          item.disabled = true;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("materia-select");
    const container = document.getElementById("questoes-container");

    if (!select || !container) {
      return;
    }

    select.addEventListener("change", () => {
      if (!select.value) {
        container.innerHTML = "";
        return;
      }

      renderQuestoes(select.value, container);
    });
  });
})();