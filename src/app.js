import { createStore } from "./state/store.js";
import { mountCatalog } from "./features/catalog/listView.js";
import { mountInspector } from "./features/inspector/detailPane.js";
import { mountMohsLab } from "./features/mohsLab/scaleMatrix.js";
import { mountQuiz } from "./features/quiz/quizPanel.js";

const store = createStore();

const modeInspectorBtn = document.getElementById("mode-inspector");
const modeQuizBtn = document.getElementById("mode-quiz");
const inspectorView = document.getElementById("inspector-view");
const quizView = document.getElementById("quiz-view");

modeInspectorBtn.addEventListener("click", () => store.setState({ mode: "inspector" }));
modeQuizBtn.addEventListener("click", () => store.setState({ mode: "quiz" }));

store.subscribe((state) => {
  const isQuiz = state.mode === "quiz";
  inspectorView.classList.toggle("hidden", isQuiz);
  quizView.classList.toggle("hidden", !isQuiz);
  modeInspectorBtn.classList.toggle("active", !isQuiz);
  modeQuizBtn.classList.toggle("active", isQuiz);
  modeInspectorBtn.setAttribute("aria-selected", String(!isQuiz));
  modeQuizBtn.setAttribute("aria-selected", String(isQuiz));
});

mountCatalog(store);
mountInspector(store);
mountMohsLab(store);
mountQuiz(store);

async function boot() {
  try {
    const [specRes, quizRes] = await Promise.all([
      fetch("./data/specimens.json"),
      fetch("./data/quiz.json")
    ]);
    if (!specRes.ok || !quizRes.ok) {
      throw new Error("One or more data files could not be loaded.");
    }

    const [specimens, quiz] = await Promise.all([specRes.json(), quizRes.json()]);
    if (!Array.isArray(specimens) || !Array.isArray(quiz)) {
      throw new Error("The archive returned invalid data.");
    }

    const readIdFromHash = () => {
      const hashMatch = location.hash.match(/specimen=([^&]+)/);
      return hashMatch ? decodeURIComponent(hashMatch[1]) : specimens[0]?.id;
    };
    const initialId = readIdFromHash();
    store.setState({ specimens, quiz, selectedId: initialId, loading: false, error: null });

    window.addEventListener("hashchange", () => {
      const id = readIdFromHash();
      if (specimens.some((item) => item.id === id)) {
        store.setState({ selectedId: id, mode: "inspector" });
      }
    });
  } catch (error) {
    store.setState({ loading: false, error: error instanceof Error ? error.message : "Unable to load Lithos." });
    inspectorView.innerHTML = `
      <article class="dossier error-panel" role="alert">
        <p class="eyebrow">ARCHIVE ERROR</p>
        <h2>Unable to open the field guide</h2>
        <p>Check that this app is being served over HTTP and that the JSON files are available.</p>
      </article>
    `;
  }
}

boot();