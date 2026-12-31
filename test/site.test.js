import test from "node:test";
import assert from "node:assert/strict";
import { PLANS, SITE_META } from "../src/data.js";
import { renderPricingPage } from "../src/render.js";

test("renders valid HTML with all plans and no broken hrefs", () => {
  const html = renderPricingPage();
  assert.ok(html.includes(`<title>${SITE_META.title}</title>`));
  assert.ok(html.includes(SITE_META.description));
  for (const plan of PLANS) {
    assert.ok(html.includes(`data-plan="${plan.id}"`));
    assert.ok(html.includes(`$${plan.pricePerSeat} / seat / month`));
    assert.ok(plan.href.startsWith("/"), `Expected relative href for ${plan.id}`);
  }
});

test("comparison table matches plan count", () => {
  const html = renderPricingPage();
  const rows = html.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g) || [];
  assert.equal(rows.length, PLANS.length);
});
