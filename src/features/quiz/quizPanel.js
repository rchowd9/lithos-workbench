export function mountQuiz(store) {
  const view = document.getElementById("quiz-view");
  let index = 0;
  let score = 0;
  let answered = false;

  function render(state) {
    const questions = state.quiz;
    if (!questions.length) return;

    if (index >= questions.length) {
      view.innerHTML = `
        <div class="quiz-panel">
          <p class="eyebrow">SESSION COMPLETE</p>
          <h2>Score: ${score} / ${questions.length}</h2>
          <div class="quiz-progress" aria-label="${score} correct out of ${questions.length}"><span style="width:${Math.round((score / questions.length) * 100)}%"></span></div>
          <p style="margin-top:0.75rem;color:var(--ink-dim)">You answered ${score === questions.length ? "every question correctly." : `${score} of ${questions.length} correctly.`}</p>
          <button id="retry-quiz" class="primary-btn" type="button" style="margin-top:1rem">Run Again</button>
        </div>
      `;
      view.querySelector("#retry-quiz").addEventListener("click", () => {
        index = 0; score = 0; answered = false; render(state);
      });
      return;
    }

    const q = questions[index];
    view.innerHTML = `
      <div class="quiz-panel">
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;color:var(--amber)">
          <span>Specimen ${index + 1} of ${questions.length}</span>
          <span>Score: ${score}</span>
        </div>
        <h2 style="margin-top:0.6rem">${q.prompt}</h2>
        <div class="quiz-choices">
          ${q.options.map((opt, i) => `<button class="choice-btn" data-i="${i}" type="button">${opt}</button>`).join("")}
        </div>
        <p id="quiz-note" style="color:var(--ink-dim);min-height:1.4rem"></p>
        <button id="quiz-next" class="primary-btn hidden" type="button">Next</button>
      </div>
    `;

    view.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const pick = Number(btn.dataset.i);
        const buttons = [...view.querySelectorAll(".choice-btn")];
        buttons.forEach((b) => (b.disabled = true));
        if (pick === q.answer) {
          btn.classList.add("ok");
          score += 1;
        } else {
          btn.classList.add("bad");
          buttons[q.answer].classList.add("ok");
        }
        view.querySelector("#quiz-note").textContent = q.explanation;
        const next = view.querySelector("#quiz-next");
        next.classList.remove("hidden");
        next.addEventListener("click", () => {
          index += 1; answered = false; render(state);
        });
      });
    });
  }

  store.subscribe(render);
  return { render };
}