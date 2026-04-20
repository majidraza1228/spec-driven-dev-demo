import test from "node:test";
import assert from "node:assert/strict";
import { calculateReadiness, renderSteps } from "../src/app.js";

test("calculateReadiness returns bounded percent", () => {
  const steps = [{}, {}, {}, {}, {}];
  assert.equal(calculateReadiness(steps, 3), 60);
  assert.equal(calculateReadiness(steps, -2), 0);
  assert.equal(calculateReadiness(steps, 9), 100);
});

test("renderSteps returns list item markup", () => {
  const html = renderSteps([{ name: "Specify", purpose: "Describe scope." }]);
  assert.match(html, /<li><strong>Specify<\/strong>: Describe scope\.<\/li>/);
});
