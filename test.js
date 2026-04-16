// ======================
// TASK 1: URL VERIFIER
// ======================
const verifyURL = require("./verifiers/task1_url");

const urlTests = [
  {
    name: "Case 1 - Valid",
    url: "https://github.com/search?q=repo%3Amicrosoft%2Fplaywright+is%3Aissue+is%3Aopen+label%3Abug&type=issues"
  },
  {
    name: "Case 2 - PR instead of issue",
    url: "https://github.com/search?q=repo%3Amicrosoft%2Fplaywright+is%3Apr&type=issues"
  },
  {
    name: "Case 3 - Wrong label",
    url: "https://github.com/search?q=repo%3Amicrosoft%2Fplaywright+is%3Aissue+label%3Adocumentation&type=issues"
  },
  {
    name: "Case 4 - Order changed",
    url: "https://github.com/search?q=label%3Abug+is%3Aopen+repo%3Amicrosoft%2Fplaywright+is%3Aissue&type=issues"
  },
  {
    name: "Case 5 - Unencoded",
    url: "https://github.com/search?q=repo:microsoft/playwright+is:issue+is:open+label:bug&type=issues"
  }
];

console.log("\n================ URL TESTS ================");
urlTests.forEach(test => {
  console.log(`\n${test.name}`);
  console.log(verifyURL({ url: test.url }));
});


// ======================
// TASK 2: DOM VERIFIER
// ======================
const verifyDOM = require("./verifiers/task2_dom");

(async () => {
  console.log("\n================ DOM TESTS ================");

  const domTests = [
    {
      name: "Taj Mahal (PASS)",
      url: "https://en.wikipedia.org/wiki/Taj_Mahal"
    },
    {
      name: "Eiffel Tower (FAIL)",
      url: "https://en.wikipedia.org/wiki/Eiffel_Tower"
    },
    {
      name: "Agra (FAIL)",
      url: "https://en.wikipedia.org/wiki/Agra"
    }
  ];

  for (const test of domTests) {
    console.log(`\n${test.name}`);
    const result = await verifyDOM({ url: test.url });
    console.log(result);
  }


  // ======================
  // TASK 3: SNAPSHOT VERIFIER
  // ======================
  const verifySnapshot = require("./verifiers/task3_snapshot");

  console.log("\n================ SNAPSHOT TESTS ================");

  const htmlPass = `
  <div data-price="2800" data-city="Pune" data-bedrooms="2"></div>
  `;

  const htmlFail = `
  <div data-price="4500" data-city="Mumbai" data-bedrooms="3"></div>
  `;

  console.log("\nSnapshot PASS Case:");
  console.log(verifySnapshot({ html: htmlPass }));

  console.log("\nSnapshot FAIL Case:");
  console.log(verifySnapshot({ html: htmlFail }));

})();