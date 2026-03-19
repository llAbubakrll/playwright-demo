import { test, expect } from "@playwright/test";

test("truthy and falsy values", async () => {
  const a = true;
  const b = null;

  expect(a).toBeTruthy(); // Passes
  expect(b).toBeFalsy(); // Passes
});
