import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "./greeting.js";

test("greets the user by name", () => {
  assert.equal(greet("Rushi"), "Hello, Rushi!");
});
