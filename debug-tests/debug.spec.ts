import { test, expect } from "@playwright/test";

const BASE_URL = "https://app.staging.shipsticks.com";
const ORIGIN = "1234 Main Street, Los Angeles, CA, USA";
const DESTINATION = "4321 Main St, Miami Lakes, FL, USA";
const DELIVERY_DATE = "April 8, 2026";

test.describe("Debug: test_requires_completed_fields", () => {
  test("get_started button should be disabled on load", async ({ page }) => {
    await page.goto(BASE_URL);

    // Handle cookie banner if present
    try {
      const cookieBtn = page.getByRole("button", {
        name: /accept all cookies/i,
      });
      await cookieBtn.waitFor({ state: "visible", timeout: 5000 });
      await cookieBtn.click();
    } catch {}

    // This is what the Python test checks
    const getStartedButton = page
      .getByRole("button", { name: "Get started" })
      .first();
    const originField = page.getByRole("combobox", { name: "Where from?" });
    const heroHeading = page.getByRole("heading", {
      name: /Skip Baggage Claim/i,
    });

    await expect(heroHeading).toBeVisible({ timeout: 30000 });
    await expect(originField).toBeVisible();
    await expect(getStartedButton).toBeDisabled();
  });
});

test.describe("Debug: test_booking_flow[challenge]", () => {
  test("step 1 - home page to booking page", async ({ page }) => {
    await page.goto(BASE_URL);

    // Handle cookie banner if present
    try {
      const cookieBtn = page.getByRole("button", {
        name: /accept all cookies/i,
      });
      await cookieBtn.waitFor({ state: "visible", timeout: 5000 });
      await cookieBtn.click();
    } catch {}

    // Select one-way
    const tripTypeButton = page.getByRole("button", {
      name: /round trip|one way/i,
    });
    await tripTypeButton.click();
    const oneWayOption = page.getByRole("option", { name: "One way" });
    await oneWayOption.click();
    await expect(tripTypeButton).toContainText("One way");

    // Fill origin
    const originField = page.getByRole("combobox", { name: "Where from?" });
    await originField.fill(ORIGIN);
    const firstSuggestion = page.getByRole("option").first();
    await expect(firstSuggestion).toBeVisible({ timeout: 15000 });
    await firstSuggestion.click();
    await expect(originField).not.toHaveValue("");

    // Fill destination
    const destField = page.getByRole("combobox", { name: "Where to?" });
    await destField.fill(DESTINATION);
    await expect(firstSuggestion).toBeVisible({ timeout: 15000 });
    await firstSuggestion.click();
    await expect(destField).not.toHaveValue("");

    // Click Get started
    const getStartedButton = page
      .getByRole("button", { name: "Get started" })
      .first();
    await expect(getStartedButton).toBeEnabled();
    await getStartedButton.click();

    // Check booking page loaded
    const currentUrl = page.url();
    if (
      currentUrl.includes("validate.perfdrive.com") ||
      currentUrl.includes("shieldsquare")
    ) {
      throw new Error("Bot protection detected: " + currentUrl);
    }
    await expect(
      page.getByRole("heading", { name: "Shipping Options" }),
    ).toBeVisible({ timeout: 30000 });
  });

  test("step 2 - configure items on booking page", async ({ page }) => {
    await page.goto(BASE_URL + "/book/ship");

    try {
      const cookieBtn = page.getByRole("button", {
        name: /accept all cookies/i,
      });
      await cookieBtn.waitFor({ state: "visible", timeout: 5000 });
      await cookieBtn.click();
    } catch {}

    // Check for bot protection
    if (page.url().includes("validate.perfdrive.com")) {
      throw new Error("Bot protection: " + page.url());
    }

    await expect(
      page.getByRole("heading", { name: "Shipping Options" }),
    ).toBeVisible({ timeout: 30000 });

    // Dismiss weather warning if present
    try {
      const dismissBtn = page.getByRole("button", { name: "I understand" });
      await dismissBtn.waitFor({ state: "visible", timeout: 5000 });
      await dismissBtn.click();
    } catch {}

    // Add 1 Golf Bag - click Increase button
    const increaseBtn = page.getByRole("button", {
      name: /Increase Golf Bags count/i,
    });
    await page
      .getByRole("heading", { name: "Item Details" })
      .scrollIntoViewIfNeeded();
    await expect(increaseBtn).toBeEnabled();
    await increaseBtn.click();

    // Verify order summary appeared
    await expect(
      page.getByRole("heading", { name: "Order Summary" }),
    ).toBeVisible();

    // Select item size - find 'Golf Bags #1' label and click Standard button
    await page.waitForTimeout(500);
    const itemSection = page
      .locator('text="Golf Bags #1"')
      .locator("xpath=..")
      .first();
    await expect(itemSection).toBeVisible({ timeout: 10000 });
    const standardBtn = itemSection.getByRole("button", { name: /Standard/i });
    await expect(standardBtn).toBeVisible({ timeout: 10000 });
    await standardBtn.click();
  });
});
