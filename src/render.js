import { SITE_META, PLANS } from "./data.js";

export function renderPricingPage() {
  const cards = PLANS.map(
    (p) => `
    <section class="plan-card" data-plan="${p.id}">
      <h2>${p.name}</h2>
      <p class="price">$${p.pricePerSeat} / seat / month</p>
      <p class="tagline">${p.tagline}</p>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
      <a class="cta" href="${p.href}">${p.cta}</a>
    </section>`
  ).join("\n");

  const summaryRows = PLANS.map(
    (p) => `<tr><td>${p.name}</td><td>$${p.pricePerSeat}</td><td>${p.features.length} features</td></tr>`
  ).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${SITE_META.title}</title>
  <meta name="description" content="${SITE_META.description}" />
</head>
<body>
  <main>
    <h1>Plans that grow with you</h1>
    <div class="grid">${cards}</div>
    <table class="comparison">
      <thead><tr><th>Plan</th><th>Price</th><th>Included</th></tr></thead>
      <tbody>${summaryRows}</tbody>
    </table>
  </main>
</body>
</html>`;
}
