import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "./greeting.js";

test("greets the user by name", () => {
  assert.equal(greet("Rushi"), "Hello, Rushi!");
});

test("greets as guest when no name is provided", () => {
  assert.equal(greet(), "Hello, guest!");
});
