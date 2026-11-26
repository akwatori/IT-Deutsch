"use strict";

const ui = Object.fromEntries([...document.querySelectorAll("[id]")].map((element) => [element.id, element]));
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const storageKey = "it-deutsch.learned.v1";
const learned = loadLearned();
let mode = "cards";
let session;
let quizAnswer = null;

function loadLearned() {
  let raw;
  try {
    raw = localStorage.getItem(storageKey);
  } catch {
    ui["storage-note"].hidden = false;
  }
  return Study.restore(raw, IT_CARDS);
}

function currentDeck() {
  const topic = ui.topic.value;
  return topic === "all" ? IT_CARDS : IT_CARDS.filter((card) => card.topic === topic);
}

function record(card) {
  if (learned.has(card.id)) return;
  learned.add(card.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...learned]));
  } catch {
    ui["storage-note"].hidden = false;
  }
}

function animateIn(element, offset = 6) {
  if (motionPreference.matches || !element.animate) return;
  for (const animation of element.getAnimations()) animation.cancel();
  element.animate(
    [{ opacity: 0.78, transform: `translateY(${offset}px)` }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 220, easing: "cubic-bezier(.2,.7,.25,1)" },
  );
}

function showAnswer(card) {
  ui.translation.textContent = card.translation;
  ui.example.textContent = card.example;
  ui["example-ru"].textContent = card.exampleRu;
  ui["card-prompt"].hidden = true;
  ui.answer.hidden = false;
  animateIn(ui.answer);
}

function renderProgress() {
  const deck = currentDeck();
  const count = deck.filter((card) => learned.has(card.id)).length;
  const meter = ui["progress-bar"];
  ui["progress-text"].textContent = `${count} из ${deck.length}`;
  meter.setAttribute("aria-valuemax", String(Math.max(1, deck.length)));
  meter.setAttribute("aria-valuenow", String(count));
  meter.style.setProperty("--fraction", String(deck.length ? count / deck.length : 0));
  ui["session-count"].textContent = `Пройдено ${session.done} из ${session.total}`;
}

function answerQuiz(event, option, card) {
  if (quizAnswer !== null || mode !== "quiz" || session.queue[0] !== card) return;
  quizAnswer = option.id === card.id;
  for (const choice of ui.choices.children) {
    choice.setAttribute("aria-disabled", "true");
    choice.tabIndex = -1;
    if (choice.dataset.option === card.id) {
      choice.dataset.tone = "correct";
      choice.setAttribute("aria-label", `${choice.textContent}, верный ответ`);
    }
  }

  if (quizAnswer) {
    record(card);
    renderProgress();
  } else {
    event.currentTarget.dataset.tone = "wrong";
    event.currentTarget.setAttribute("aria-label", `${option.translation}, неверный ответ`);
  }

  ui.feedback.dataset.tone = quizAnswer ? "correct" : "wrong";
  ui.feedback.textContent = quizAnswer
    ? "Верно."
    : `Верный ответ — «${card.translation}». Карточка появится снова в этой сессии.`;
  showAnswer(card);
  ui.next.hidden = false;
  if (event.detail === 0) ui.next.focus();
}

function createChoice(option, card) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "choice";
  button.dataset.option = option.id;
  button.textContent = option.translation;
  button.addEventListener("click", (event) => answerQuiz(event, option, card));
  return button;
}

function render({ focus = false, animate = true } = {}) {
  const card = session.queue[0];
  quizAnswer = null;
  ui.answer.hidden = true;
  ui.feedback.textContent = "";
  delete ui.feedback.dataset.tone;
  ui.again.hidden = ui.known.hidden = ui.next.hidden = true;
  ui.choices.replaceChildren();
  ui.choices.hidden = !card || mode !== "quiz";
  ui.reveal.hidden = !card || mode !== "cards";
  ui.restart.hidden = Boolean(card);
  ui.term.lang = card ? "de" : "ru";
  ui.term.textContent = card?.term ?? "Занятие завершено";
  ui["card-topic"].textContent = card ? IT_TOPICS[card.topic] : "";
  ui["card-prompt"].textContent = mode === "quiz" ? "Выбери перевод" : "Вспомни перевод";
  ui["card-prompt"].hidden = false;
  ui["card-header"].hidden = !card;

  if (!card) {
    ui.feedback.textContent = "Все карточки этой сессии пройдены.";
    ui.feedback.dataset.tone = "correct";
  } else if (mode === "quiz") {
    const options = Study.options(card, currentDeck());
    ui.choices.append(...options.map((option) => createChoice(option, card)));
  }

  renderProgress();
  if (focus) ui.term.focus();
  if (animate) animateIn(ui["card-content"]);
}

function advance(correct) {
  Study.grade(session, correct);
  render({ focus: true });
}

function start(options) {
  session = Study.start(currentDeck());
  render(options);
}

ui.reveal.addEventListener("click", () => {
  if (ui.reveal.hidden) return;
  showAnswer(session.queue[0]);
  ui.reveal.hidden = true;
  ui.again.hidden = ui.known.hidden = false;
  ui.translation.focus();
});
ui.again.addEventListener("click", () => {
  if (!ui.again.hidden) advance(false);
});
ui.known.addEventListener("click", () => {
  if (ui.known.hidden) return;
  record(session.queue[0]);
  advance(true);
});
ui.next.addEventListener("click", () => {
  if (quizAnswer !== null) advance(quizAnswer);
});
ui.restart.addEventListener("click", () => start({ focus: true }));
ui.topic.addEventListener("change", () => start());
for (const button of modeButtons) {
  button.addEventListener("click", () => {
    if (button.dataset.mode === mode) return;
    mode = button.dataset.mode;
    for (const item of modeButtons) item.setAttribute("aria-pressed", String(item === button));
    start();
  });
}

start({ animate: false });
