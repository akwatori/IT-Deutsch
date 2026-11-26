const assert = require("node:assert/strict");
const test = require("node:test");
const { IT_CARDS, IT_TOPICS } = require("./cards.js");
const Study = require("./study.js");

test("the deck has five distinct cards for each topic", () => {
  assert.equal(IT_CARDS.length, 25);
  assert.equal(new Set(IT_CARDS.map((card) => card.id)).size, 25);
  for (const topic of Object.keys(IT_TOPICS)) {
    assert.equal(IT_CARDS.filter((card) => card.topic === topic).length, 5);
  }
});

test("a missed card moves to the end and is counted only after a correct answer", () => {
  const [first, second] = IT_CARDS;
  const session = Study.start([first, second]);
  Study.grade(session, false);
  assert.deepEqual(session.queue, [second, first]);
  assert.equal(session.done, 0);
  Study.grade(session, true);
  Study.grade(session, true);
  assert.deepEqual(session.queue, []);
  assert.equal(session.done, session.total);
});

test("each quiz question has four different choices and exactly one right answer", () => {
  for (const card of IT_CARDS) {
    const topic = IT_CARDS.filter((entry) => entry.topic === card.topic);
    const options = Study.options(card, topic, () => 0.4);
    assert.equal(options.length, 4);
    assert.equal(new Set(options.map((entry) => entry.translation)).size, 4);
    assert.equal(options.filter((entry) => entry.id === card.id).length, 1);
  }
});

test("quiz choices stay distinct when vocabulary shares a translation", () => {
  const [card, ...topic] = IT_CARDS.filter((entry) => entry.topic === "support");
  const duplicate = { ...topic[0], id: "second-ticket" };
  const choices = Study.options(card, [card, duplicate, ...topic], () => 0);
  assert.equal(new Set(choices.map((entry) => entry.translation)).size, 4);
});

test("saved progress accepts valid legacy IDs and recovers from damaged storage", () => {
  assert.deepEqual([...Study.restore('["ticket","stoerung","ticket","unknown",{}]', IT_CARDS)], ["ticket", "stoerung"]);
  for (const value of [undefined, "not JSON", "null", '"ticket"']) {
    assert.equal(Study.restore(value, IT_CARDS).size, 0);
  }
});
