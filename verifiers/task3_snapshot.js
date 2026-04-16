const cheerio = require("cheerio");

function verifySnapshot({ html }) {
  try {
    const $ = cheerio.load(html);

    // Extract values safely
    const priceAttr = $("[data-price]").attr("data-price");
    const cityAttr = $("[data-city]").attr("data-city");
    const bedroomsAttr = $("[data-bedrooms]").attr("data-bedrooms");

    const price = priceAttr ? parseInt(priceAttr) : null;
    const city = cityAttr ? cityAttr.trim() : "";
    const bedrooms = bedroomsAttr ? parseInt(bedroomsAttr) : null;

    const checks = {
      price: price !== null && price <= 3000,
      city: city.toLowerCase() === "pune",
      bedrooms: bedrooms === 2
    };

    const success = Object.values(checks).every(Boolean);

    return {
      success,
      reason: success
        ? `All constraints satisfied: price ${price} ≤ 3000, city '${city}', bedrooms ${bedrooms}`
        : "One or more constraints failed",
      evidence: {
        extracted: {
          price,
          city,
          bedrooms
        },
        checks,
        selectors: {
          price: "[data-price]",
          city: "[data-city]",
          bedrooms: "[data-bedrooms]"
        },
        timestamp: new Date().toISOString()
      }
    };

  } catch (err) {
    return {
      success: false,
      reason: "Error parsing HTML snapshot",
      evidence: { error: err.message }
    };
  }
}

module.exports = verifySnapshot;