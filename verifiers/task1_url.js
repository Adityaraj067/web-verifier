function verifyGitHubURL({ url }) {
  try {
    const parsed = new URL(url);
    const decoded = decodeURIComponent(parsed.search);

    const tokens = decoded
      .replace(/\+/g, " ")
      .split(/\s+/)
      .map(t => t.toLowerCase());

    const checks = {
      repo: tokens.includes("repo:microsoft/playwright"),
      isIssue: tokens.includes("is:issue"),
      isOpen: tokens.includes("is:open"),
      label: tokens.includes("label:bug"),
      type: parsed.searchParams.get("type") === "issues"
    };

    const success = Object.values(checks).every(Boolean);

    return {
      success,
      reason: success
        ? "All required GitHub constraints found"
        : "Missing or incorrect constraints",
      evidence: {
        tokens,
        checks,
        timestamp: new Date().toISOString()
      }
    };

  } catch (err) {
    return {
      success: false,
      reason: "Invalid URL",
      evidence: { error: err.message }
    };
  }
}

module.exports = verifyGitHubURL;