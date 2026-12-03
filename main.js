const BASE_URL = "https://macappindex.com";

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildUrl(mode, query) {
  const cleaned = String(query || "").trim();
  if (!cleaned) {
    return `${BASE_URL}/apps`;
  }
  const slug = slugify(cleaned);
  switch (mode) {
    case "app":
      return `${BASE_URL}/apps/${slug}`;
    case "alternatives":
      return `${BASE_URL}/apps/${slug}/alternatives`;
    case "category":
      return `${BASE_URL}/categories/${slug}`;
    case "search":
    default:
      return `${BASE_URL}/apps?q=${encodeURIComponent(cleaned)}`;
  }
}

module.exports.templateTags = [
  {
    name: "macappindex",
    displayName: "Mac App Index URL",
    description:
      "Build a Mac App Index search, app profile, category, or alternatives URL.",
    args: [
      {
        displayName: "Lookup Mode",
        type: "enum",
        defaultValue: "search",
        options: [
          { displayName: "Search Catalog (?q=)", value: "search" },
          { displayName: "App Page (/apps/[slug])", value: "app" },
          {
            displayName: "Alternatives (/apps/[slug]/alternatives)",
            value: "alternatives",
          },
          { displayName: "Category (/categories/[slug])", value: "category" },
        ],
      },
      {
        displayName: "App Name or Query",
        type: "string",
        defaultValue: "raycast",
        placeholder: "e.g. raycast, rectangle, ice",
      },
    ],
    run(_context, mode, query) {
      return buildUrl(mode, query);
    },
  },
];

module.exports.requestActions = [
  {
    label: "Search Mac App Index",
    icon: "fa-search",
    action: async (context, data) => {
      const defaultQuery = (data && data.request && data.request.name) || "";
      const query = await context.app.prompt("Search Mac App Index", {
        label: "Mac app name or keyword",
        defaultValue: defaultQuery,
        submitName: "Build URL",
      });
      if (!query) return;
      const targetUrl = buildUrl("search", query);
      await context.app.alert("Mac App Index Search URL", targetUrl);
    },
  },
];

module.exports._buildUrl = buildUrl;
