window.BISCOPE_CONFIG = {
  "site": {
    "title": "The Primegraph Chronicle",
    "motto": "Biscope · AI Research · Health & Longevity · Bengaluru Events · Postman Pulse · Portfolio",
    "editionLabel": "Bengaluru Edition",
    "city": "Bengaluru",
    "locale": "en-IN",
    "accentColor": "#b5381b",
    "driveFolderUrl": "https://drive.google.com/drive/folders/1_VPkdgYf_uPpA5vgk6OqfKUcnZAM747f?usp=sharing",
    "autoDiscoverDesks": true
  },
  "frontPage": {
    "leadDesk": "biscope",
    "secondaryDesk": "ai-research",
    "featureDesks": [
      "health",
      "events",
      "postman-pulse"
    ]
  },
  "desks": [
    {
      "id": "biscope",
      "type": "doc",
      "template": "briefing",
      "name": "Biscope",
      "shortName": "Biscope",
      "kicker": "World & Morning Dispatch",
      "subtitle": "Daily morning briefing covering Bengaluru weather, inbox triage, global geopolitics, markets, tech, security, and sports.",
      "description": "Morning briefing, weather, inbox triage, world news & quick hits.",
      "page": "biscope.html",
      "fallback": "data/biscope.md",
      "weatherLabel": "Bengaluru",
      "sanitizeInbox": true
    },
    {
      "id": "ai-research",
      "type": "doc",
      "template": "research",
      "name": "AI Research",
      "shortName": "AI Research",
      "kicker": "Science & AI Desk",
      "subtitle": "Weekly high-impact arXiv research papers and long-form AI safety & systems essays.",
      "description": "Weekly high-impact arXiv papers and long-form AI safety essays.",
      "page": "ai-research.html",
      "fallback": "data/ai-research.md"
    },
    {
      "id": "health",
      "type": "doc",
      "template": "health",
      "name": "Health & Longevity",
      "shortName": "Health & Longevity",
      "kicker": "Vitality & Science Desk",
      "subtitle": "Evidence-based midlife longevity science, clinical deep dives, and actionable health benchmarks.",
      "description": "Evidence-based midlife longevity science and clinical takeaways.",
      "page": "health.html",
      "fallback": "data/health-and-longevity.md"
    },
    {
      "id": "events",
      "type": "events-sheet",
      "name": "Bengaluru Events",
      "shortName": "Bengaluru Events",
      "kicker": "City Culture & Listings",
      "subtitle": "Curated guide to live performances, concerts, plays, and sports prioritized by location.",
      "description": "Interactive live tracker for concerts, theatre, and sports by zone.",
      "page": "events.html",
      "gid": "0",
      "fallback": "data/fallback-events.json",
      "city": "Bengaluru",
      "zones": [
        {
          "match": "Priority 1",
          "shortLabel": "P1 · East",
          "label": "Priority 1 · East"
        },
        {
          "match": "Priority 2",
          "shortLabel": "P2 · Central",
          "label": "Priority 2 · Central"
        },
        {
          "match": "Priority 3",
          "shortLabel": "P3 · Rest",
          "label": "Priority 3 · Rest"
        }
      ]
    },
    {
      "id": "postman-pulse",
      "type": "pulse-sheet",
      "name": "Postman Pulse",
      "shortName": "Postman Pulse",
      "kicker": "Developer Market Intelligence",
      "subtitle": "Daily organic sentiment, themes, and competitor benchmarking across developer channels.",
      "description": "Developer market intelligence, sentiment trends & competitor tracking.",
      "page": "postman-pulse.html",
      "fallback": "data/postman-pulse-fallback.json",
      "brandName": "Postman",
      "competitors": [
        {
          "key": "insomnia_score",
          "label": "Insomnia",
          "color": "#6d28d9"
        },
        {
          "key": "bruno_score",
          "label": "Bruno",
          "color": "#9a5204"
        },
        {
          "key": "hoppscotch_score",
          "label": "Hoppscotch",
          "color": "#166534"
        },
        {
          "key": "apidog_score",
          "label": "Apidog",
          "color": "#1e40af"
        }
      ]
    },
    {
      "id": "portfolio",
      "type": "doc",
      "template": "portfolio",
      "name": "Portfolio Advice",
      "shortName": "Portfolio",
      "kicker": "Markets & Wealth Desk",
      "subtitle": "Daily market overview, SIP guidance, priority actions, and filterable India portfolio decision table.",
      "description": "Market overview, SIP guidance, priority actions & India decision table.",
      "page": "portfolio.html",
      "fallback": "data/portfolio-advice.md"
    }
  ]
};
