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
});

mountCatalog(store);
mountInspector(store);
mountMohsLab(store);
mountQuiz(store);

async function boot() {
  const [specRes, quizRes] = await Promise.all([
    fetch("./data/specimens.json"),
    fetch("./data/quiz.json")
  ]);
  const [specimens, quiz] = await Promise.all([specRes.json(), quizRes.json()]);

  const hashMatch = location.hash.match(/specimen=([^&]+)/);
  const initialId = hashMatch ? decodeURIComponent(hashMatch[1]) : specimens[0]?.id;

  store.setState({ specimens, quiz, selectedId: initialId });
}

boot();