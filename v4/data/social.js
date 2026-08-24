/* MATCHA TIMES — social profile data.
   Inline script (not fetched JSON) so the page never depends on fetch()
   succeeding — it works identically over file://, a static host, or any
   server, and never leaves a section silently empty because a request
   was blocked. Only profile links confirmed on each country's own site
   are listed; countries with none are shown as "not yet listed" rather
   than omitted or invented. */
window.MT_SOCIAL = {
  "checkedDate": "2026-08-23",
  "sourceRule": "Only profile links found in the checked country-site HTML are included.",
  "visuals": [
    {
      "src": "assets/images/gallery/team-group-indoor.jpg",
      "alt": "A group of MATCHA TIMES team members inside a store.",
      "caption": "People, stores, and the daily ritual."
    },
    {
      "src": "assets/images/live/cup-closeup-hand.jpg",
      "alt": "A MATCHA TIMES drink being held at a counter.",
      "caption": "Everyday matcha."
    },
    {
      "src": "assets/images/store/storefront-evening-customers.jpg",
      "alt": "A MATCHA TIMES storefront with customers inside in the evening.",
      "caption": "Storefront after dark."
    }
  ],
  "countries": [
    {
      "country": "Japan",
      "sourceSite": "https://matcha-times-japan-asakusa.netlify.app/",
      "accounts": [
        { "platform": "Instagram", "handle": "@matchatimes.jp", "profileUrl": "https://www.instagram.com/matchatimes.jp/" }
      ]
    },
    {
      "country": "Cambodia",
      "sourceSite": "https://machatimescambodia.netlify.app/",
      "accounts": [
        { "platform": "Instagram", "handle": "@matchatimes.kh", "profileUrl": "https://www.instagram.com/matchatimes.kh/" },
        { "platform": "Facebook", "handle": "", "profileUrl": "https://web.facebook.com/profile.php?id=61566270028133" }
      ]
    },
    {
      "country": "Thailand",
      "sourceSite": "https://matcha-times-thailand.netlify.app/",
      "accounts": [
        { "platform": "Instagram", "handle": "@matchatimes.thailand", "profileUrl": "https://www.instagram.com/matchatimes.thailand/" }
      ]
    },
    {
      "country": "Indonesia",
      "sourceSite": "https://matcha-times-indonesia.netlify.app/",
      "accounts": [],
      "note": "No social profile link was found in the checked site HTML."
    },
    {
      "country": "Pakistan",
      "sourceSite": "https://matcha-times-pakistan.netlify.app/",
      "accounts": [],
      "note": "No social profile link was found in the checked site HTML."
    }
  ]
};
