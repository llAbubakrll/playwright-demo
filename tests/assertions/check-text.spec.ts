import { test, expect } from "@playwright/test";
import { text } from "node:stream/consumers";

test("Check element Text", async ({ page }) => {
  // Navigate to the target webpage
  await page.goto("https://selectors-practice.onrender.com/");

  // Verify the text content of the paragraph in the Text Section
  const isTextSectionParagraph = await page.locator("#textParagraph").textContent();
 
 // This is a sample text for Playwright assertions.
 
  expect(isTextSectionParagraph).toContain("sample text");
});
