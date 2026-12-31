import { expect, test } from "@playwright/test";

const lesson = "/system-design/load-balancing";
const problem = "/system-design/problems/url-shortener";
const codingProblem = "/coding/problems/two-sum";

test("home page loads with the site navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/CrackTechInterviews/);
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "System Design" })).toBeVisible();
});

test("landing hero plays the scenario on its own", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("2 / 6")).toBeVisible({ timeout: 6000 });
});

test("unknown URLs return a real 404", async ({ request, page }) => {
  for (const path of [
    "/system-design/typo",
    "/nope",
    "/concepts/nope",
    "/coding/problems/nope",
  ]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  await page.goto("/system-design/typo");
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("lesson page renders content, navigation, and a TOC", async ({ page }) => {
  await page.goto(lesson);
  await expect(
    page.getByRole("heading", { level: 1, name: "Load Balancing" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Lessons", exact: true }),
  ).toBeVisible();
  const toc = page.getByRole("navigation", { name: "On this page" }).last();
  await toc.getByRole("link", { name: "Trade-offs" }).click();
  await expect(page).toHaveURL(/#trade-offs$/);
});

test("theme toggle switches to dark and remembers it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("search palette finds and opens a concept", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("combobox", { name: "Search" }).fill("hash ring");
  await expect(
    page.getByRole("option", { name: /Consistent hashing/ }),
  ).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/concepts\/consistent-hashing$/);
});

test("search shows results for a query typed while the index loads", async ({
  page,
}) => {
  // Delay the index so the query is typed before it arrives.
  await page.route("/search-index.json", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("combobox", { name: "Search" }).fill("replication");
  await expect(
    page.getByRole("option", { name: /Replication lag/ }),
  ).toBeVisible();
});

test("concept hover card shows the definition", async ({ page }) => {
  await page.goto(lesson);
  await page.getByRole("button", { name: "Health checks" }).click();
  await expect(page.getByText(/A periodic probe/)).toBeVisible();
});

test("scenario player steps through frames", async ({ page }) => {
  await page.goto(lesson);
  const next = page.getByRole("button", { name: "Next step" });
  await expect(page.getByText("1 / 6")).toBeVisible();
  await next.click();
  await expect(page.getByText("2 / 6")).toBeVisible();
});

test("think-first hides the answer until revealed", async ({ page }) => {
  await page.goto(problem);
  await expect(page.getByText("Think first")).toBeVisible();
  await page.getByRole("button", { name: "Reveal the answer" }).click();
  await expect(page.getByText(/a counter encoded in base62/)).toBeVisible();
});

test("progress persists across reloads", async ({ page }) => {
  await page.goto(lesson);
  await page.getByRole("button", { name: "Mark complete" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Completed" })).toBeVisible();
});

test("mobile menu opens the site navigation @mobile", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(
    page.getByRole("dialog").getByRole("link", { name: "Problems" }),
  ).toBeVisible();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Dark theme" })
    .click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("coding hub groups problems by pattern and filters them", async ({
  page,
}) => {
  await page.goto("/coding");
  await expect(
    page.getByRole("heading", { level: 1, name: "Coding" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "Hashing" })
      .getByRole("link", { name: /Two Sum/ }),
  ).toBeVisible();
  // Planned problems are listed but don't link to a page yet.
  const tries = page.getByRole("region", { name: "Tries" });
  const planned = "Count distinct substrings of a string";
  await expect(tries.getByText(planned, { exact: true })).toBeVisible();
  await expect(tries.getByRole("link", { name: planned })).toHaveCount(0);
  await expect(tries.getByText("Coming soon").first()).toBeVisible();

  // Written problems link to their page.
  await expect(
    page
      .getByRole("region", { name: "Arrays" })
      .getByRole("link", { name: /Rotate Array/ }),
  ).toBeVisible();

  await page.getByRole("searchbox", { name: "Filter problems" }).fill("rain");
  await expect(page.getByText("1 problem", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Two Sum/ })).toHaveCount(0);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("button", { name: "Written only" }).click();
  await expect(page.getByText("Coming soon")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Two Sum/ })).toBeVisible();
});

test("coding solutions switch languages and remember the choice", async ({
  page,
}) => {
  await page.goto(codingProblem);
  // Think-first prompts are on by default, so code starts collapsed.
  await page.getByRole("button", { name: "Show code" }).first().click();
  const solution = page.getByRole("figure", { name: /Check every pair/ });
  await expect(
    solution.getByRole("tab", { name: "C++", selected: true }),
  ).toBeVisible();
  await expect(solution.getByRole("tabpanel")).toContainText("vector<int>");

  await solution.getByRole("tab", { name: "Python" }).click();
  await expect(solution.getByRole("tabpanel")).toContainText("def twoSum");

  await page.reload();
  await page.getByRole("button", { name: "Show code" }).first().click();
  await expect(
    page
      .getByRole("figure", { name: /Check every pair/ })
      .getByRole("tab", { name: "Python", selected: true }),
  ).toBeVisible();
});

test("coding problem fits a phone screen @mobile", async ({ page }) => {
  await page.goto(codingProblem);
  await page.getByRole("button", { name: "Show code" }).first().click();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
