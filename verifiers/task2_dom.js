const { chromium } = require("playwright");

async function verifyWikipediaPage({ url }) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    await page.goto(url, { waitUntil: "domcontentloaded" });

    const title = await page.textContent("h1#firstHeading");

    let location = "";
    const rows = await page.$$(".infobox tr");

    for (let row of rows) {
      const th = await row.$("th");
      if (th) {
        const text = (await th.textContent()).toLowerCase();
        if (text.includes("location")) {
          const td = await row.$("td");
          location = await td.textContent();
          break;
        }
      }
    }

    const success =
      title?.toLowerCase().includes("taj mahal") &&
      location?.toLowerCase().includes("agra");

    return {
      success,
      reason: success
        ? "Page title contains 'Taj Mahal' and location contains 'Agra'"
        : "Mismatch in title or location",
      evidence: {
        pageTitle: title,
        extractedLocation: location,
        timestamp: new Date().toISOString()
      }
    };

  } catch (err) {
    return {
      success: false,
      reason: "Error loading page",
      evidence: { error: err.message }
    };
  } finally {
    await browser.close();
  }
}

module.exports = verifyWikipediaPage;