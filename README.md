# Web Verifier Assessment

## 📌 Overview

This project implements three verification functions to determine whether a browser agent has landed on the correct page.

Each verifier returns:

* `success` (boolean)
* `reason` (string)
* `evidence` (detailed debug information)

The solution focuses on correctness, robustness, and clear evidence extraction.

---

## ⚙️ Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run tests

```bash
node test.js
```

---

## 📂 Project Structure

```
web-verifier/
│
├── verifiers/
│   ├── task1_url.js
│   ├── task2_dom.js
│   ├── task3_snapshot.js
│
├── test.js
├── README.md
├── package.json
```

---

## ✅ Task 1 — URL Verifier

### Objective

Verify that a GitHub search URL contains all required query constraints.

### Required Constraints

* `repo:microsoft/playwright`
* `is:issue`
* `is:open`
* `label:bug`
* `type=issues`

### Implementation Details

* Extracts only the `q` parameter from URL
* Decodes encoded values (`%3A`, `%2F`)
* Splits tokens using space / `+`
* Order-independent matching
* Ignores extra parameters safely

### Output Includes

* Extracted query string
* Parsed tokens
* Individual constraint checks

---

## ✅ Task 2 — Live DOM Verifier

### Objective

Verify Wikipedia page content using live DOM extraction.

### Required Constraints

* Page title contains **"Taj Mahal"**
* Infobox location contains **"Agra"**

### Implementation Details

* Uses Playwright for browser automation
* Extracts:

  * Title → `h1#firstHeading`
  * Location → infobox table row containing "Location"
* Iterates through table rows to find correct field
* Handles missing elements safely

### Output Includes

* Extracted page title
* Extracted location text
* Timestamp for verification

---

## ✅ Task 3 — Snapshot DOM Verifier

### Objective

Parse static HTML (no network calls) and validate listing data.

### Required Constraints

* Price ≤ 3000
* City = Pune (case-insensitive)
* Bedrooms = 2

### Implementation Details

* Uses Cheerio for fast HTML parsing
* Extracts data using attributes:

  * `[data-price]`
  * `[data-city]`
  * `[data-bedrooms]`
* Handles missing attributes gracefully

### Output Includes

* Extracted values (price, city, bedrooms)
* Validation checks
* Selectors used

---

## 🧪 Test Coverage

### URL Verifier

* Valid case
* PR instead of issue (fail)
* Wrong label (fail)
* Order variation (pass)
* Unencoded query (pass)

### DOM Verifier

* Taj Mahal page → PASS
* Eiffel Tower page → FAIL
* Agra page → FAIL

### Snapshot Verifier

* Valid listing → PASS
* Invalid listing → FAIL

---

## 🧠 Assumptions

* GitHub query tokens are separated by spaces or `+`
* Wikipedia infobox contains a "Location" field
* Snapshot HTML uses `data-*` attributes
* Input HTML is well-formed

---

## ⚠️ Notes to Reviewer

* No large-scale scraping implemented (as instructed)
* Focused strictly on verification logic
* Strong error handling using try/catch
* All outputs include detailed evidence
* Designed for readability and extensibility

---

## 🚀 Tech Stack

* Node.js
* Playwright
* Cheerio

---

## 🏁 Conclusion

This implementation ensures:

* High correctness with strict validation
* Robust handling of edge cases
* Clear and detailed evidence output

The solution is modular, readable, and aligned with the assessment requirements.
