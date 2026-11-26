"use strict";

const Study = {
  start(cards) {
    return { queue: [...cards], done: 0, total: cards.length };
  },

  grade(session, correct) {
    const card = session.queue.shift();
    if (!card) return;
    if (correct) session.done++;
    else session.queue.push(card);
  },

  options(card, cards, random = Math.random) {
    const translations = new Map(cards.map((item) => [item.translation, item]));
    translations.delete(card.translation);
    const distractors = [...translations.values()];
    const selected = [];
    while (selected.length < 3 && distractors.length) {
      const index = Math.floor(random() * distractors.length);
      const [item] = distractors.splice(index, 1);
      selected.push(item);
    }
    selected.splice(Math.floor(random() * (selected.length + 1)), 0, card);
    return selected;
  },

  restore(raw, cards) {
    try {
      const saved = JSON.parse(raw ?? "[]");
      if (!Array.isArray(saved)) return new Set();
      const valid = new Set(cards.map((card) => card.id));
      return new Set(saved.filter((id) => valid.has(id)));
    } catch {
      return new Set();
    }
  },
};

if (typeof module === "object" && module.exports) module.exports = Study;
