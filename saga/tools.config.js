window.TOOLS_CONFIG = [
  {
    "name": "Da Vinci - Approval Link",
    "description": "One deliverable, one link, clear status. Upload a PDF or image, get an approve or change request.",
    "tags": [
      "Review",
      "Approve"
    ],
    "figure": "Da Vinci",
    "born": 1452,
    "died": 1519,
    "scienceRank": 15,
    "scienceFocus": false,
    "icons": "✅",
    "show": true,
    "dir": "engines/artifact-response",
    "engine": "artifact-response",
    "path": "approval-link"
  },
  {
    "name": "Gutenberg - Letter Signing",
    "description": "One letter, many signers. Names reveal only when the threshold is met, or never, if the host chooses hidden signers.",
    "tags": [
      "Sign",
      "Anonymous"
    ],
    "figure": "Gutenberg",
    "born": 1400,
    "died": 1468,
    "scienceRank": 16,
    "scienceFocus": false,
    "icons": "✍️",
    "show": true,
    "dir": "engines/artifact-response",
    "engine": "artifact-response",
    "path": "letter-signing"
  },
  {
    "name": "Faraday - Status Page",
    "description": "One manual, expiring page for a client project or outage. Post updates, share one link, and let the page expire.",
    "tags": [
      "Broadcast"
    ],
    "figure": "Faraday",
    "born": 1791,
    "died": 1867,
    "scienceRank": 17,
    "scienceFocus": false,
    "icons": "📣",
    "show": true,
    "dir": "engines/shared-page",
    "engine": "shared-page",
    "path": "status-page"
  },
  {
    "name": "Turing - Review Panel",
    "description": "Volunteer reviewers score applications against weighted criteria. Blind review, conflict flags, balanced assignments, and a merged ranking with CSV and PDF export.",
    "tags": [
      "Review",
      "Panel"
    ],
    "figure": "Turing",
    "born": 1912,
    "died": 1954,
    "scienceRank": 1,
    "scienceFocus": true,
    "icons": "📊",
    "show": true,
    "dir": "review-panel",
    "path": "review-panel"
  },
  {
    "name": "Einstein - 360 Feedback",
    "description": "One 360 review cycle with strong rater anonymity. Minimum group size, merged groups, randomized comments, and a report available after close.",
    "tags": [
      "Anonymous",
      "Collect"
    ],
    "figure": "Einstein",
    "born": 1879,
    "died": 1955,
    "scienceRank": 10,
    "scienceFocus": true,
    "icons": "🧭",
    "show": true,
    "dir": "engines/rating-panel",
    "engine": "rating-panel",
    "path": "feedback-360"
  },
  {
    "name": "Darwin - Access Review",
    "description": "One access review campaign. Managers get a link with their team's access list, certify or revoke each row, and the host exports the evidence.",
    "tags": [
      "Review",
      "Confirm"
    ],
    "figure": "Darwin",
    "born": 1809,
    "died": 1882,
    "scienceRank": 18,
    "scienceFocus": false,
    "icons": "🔐",
    "show": true,
    "dir": "engines/checklist",
    "path": "access-review",
    "engine": "checklist"
  },
  {
    "name": "Maxwell - Asset Confirmation",
    "description": "One annual asset confirmation round. Staff confirm the assets they hold, with a photo, and finance sees the exceptions.",
    "tags": [
      "Confirm"
    ],
    "figure": "Maxwell",
    "born": 1831,
    "died": 1879,
    "scienceRank": 14,
    "scienceFocus": false,
    "icons": "📦",
    "show": true,
    "dir": "engines/checklist",
    "path": "asset-confirmation",
    "engine": "checklist"
  },
  {
    "name": "Lavoisier - Translation Review",
    "description": "One document translation review. Reviewers read source and translation side by side and approve or comment per segment.",
    "tags": [
      "Review",
      "Approve"
    ],
    "figure": "Lavoisier",
    "born": 1743,
    "died": 1794,
    "scienceRank": 9,
    "scienceFocus": true,
    "icons": "🌐",
    "show": true,
    "dir": "engines/checklist",
    "path": "translation-review",
    "engine": "checklist"
  },
  {
    "name": "Franklin - Commitments",
    "description": "One meeting's action items. Each owner, including external guests, confirms their item by link and the host sees the status.",
    "tags": [
      "Confirm"
    ],
    "figure": "Franklin",
    "born": 1706,
    "died": 1790,
    "scienceRank": 12,
    "scienceFocus": false,
    "icons": "📋",
    "show": true,
    "dir": "engines/checklist",
    "path": "meeting-commitments",
    "engine": "checklist"
  },
  {
    "name": "Newton - Event Page",
    "description": "One shared event with a link. Set the time and place, guests reply Going, Maybe, or Not going, and add the event to their calendar.",
    "tags": [
      "Schedule",
      "RSVP"
    ],
    "figure": "Newton",
    "born": 1643,
    "died": 1727,
    "era": "Enlightenment",
    "scienceRank": 13,
    "scienceFocus": false,
    "icons": "🗓️",
    "show": true,
    "dir": "engines/shared-page",
    "engine": "shared-page",
    "path": "event-page"
  },
  {
    "name": "Rousseau - Poll",
    "description": "One question, clear answer. Add options, share a link, and watch live vote counts. Single choice or multi choice, with JSON, CSV, and PDF export.",
    "tags": [
      "Vote",
      "Live"
    ],
    "figure": "Rousseau",
    "born": 1712,
    "died": 1778,
    "scienceRank": 7,
    "scienceFocus": true,
    "icons": "🗳️",
    "show": true,
    "dir": "engines/vote",
    "path": "poll",
    "engine": "vote"
  },
  {
    "name": "Socrates - Live Session",
    "description": "One live Q&A with polls. People ask questions and upvote the best ones. The host marks questions answered and starts live polls.",
    "tags": [
      "Vote",
      "Live"
    ],
    "figure": "Socrates",
    "born": -470,
    "died": -399,
    "scienceRank": 8,
    "scienceFocus": true,
    "icons": "💬",
    "show": true,
    "dir": "engines/vote",
    "path": "live-session",
    "engine": "vote"
  },
  {
    "name": "Curie - Intake",
    "description": "One request list. Each participant submits a text answer per requested item, and the host sees the inbox and exports it.",
    "tags": [
      "Collect"
    ],
    "figure": "Curie",
    "born": 1867,
    "died": 1934,
    "scienceRank": 6,
    "scienceFocus": true,
    "icons": "📥",
    "show": true,
    "dir": "engines/collect",
    "engine": "collect",
    "path": "intake"
  },
  {
    "name": "Copernicus - Sealed Submission",
    "description": "One prompt, many sealed answers. Nothing shows until the host reveals the round, then all answers show at once.",
    "tags": [
      "Anonymous",
      "Collect"
    ],
    "figure": "Copernicus",
    "born": 1473,
    "died": 1543,
    "scienceRank": 3,
    "scienceFocus": true,
    "icons": "🔒",
    "show": true,
    "dir": "engines/collect",
    "engine": "collect",
    "path": "sealed-submission"
  },
  {
    "name": "Shakespeare - Delphi Panel",
    "description": "One expert panel with repeated anonymous rating rounds and a group summary between rounds.",
    "tags": [
      "Panel",
      "Anonymous"
    ],
    "figure": "Shakespeare",
    "born": 1564,
    "died": 1616,
    "scienceRank": 2,
    "scienceFocus": true,
    "icons": "🔁",
    "show": true,
    "dir": "engines/rating-panel",
    "engine": "rating-panel",
    "path": "delphi"
  },
  {
    "name": "Archimedes - Auction",
    "description": "One auction. Bid on items, see the live high bid, and the close time extends on a late bid.",
    "tags": [
      "Bid",
      "Timed"
    ],
    "figure": "Archimedes",
    "born": -287,
    "died": -212,
    "scienceRank": 19,
    "scienceFocus": false,
    "icons": "🔨",
    "show": true,
    "dir": "auction",
    "path": "auction"
  },
  {
    "name": "Euler - Matching",
    "description": "One matching round. Participants give preferences, the host assigns pairs, and each pair gets an intro page.",
    "tags": [
      "Match",
      "Collect"
    ],
    "figure": "Euler",
    "born": 1707,
    "died": 1783,
    "scienceRank": 5,
    "scienceFocus": true,
    "icons": "🤝",
    "show": true,
    "dir": "matching",
    "path": "matching"
  },
  {
    "name": "Galileo - Quiz",
    "description": "One live quiz. The host starts each timed question, participants answer once, and a score and leaderboard show at the end.",
    "tags": [
      "Quiz",
      "Timed",
      "Live"
    ],
    "figure": "Galileo",
    "born": 1564,
    "died": 1642,
    "scienceRank": 4,
    "scienceFocus": true,
    "icons": "⏱️",
    "show": true,
    "dir": "quiz",
    "path": "quiz"
  },
  {
    "name": "Aristotle - Agenda Queue",
    "description": "One ordered agenda. Participants add topics, the host orders them and gives each a time slice with a timer.",
    "tags": [
      "Timed",
      "Schedule"
    ],
    "figure": "Aristotle",
    "born": -384,
    "died": -322,
    "scienceRank": 11,
    "scienceFocus": false,
    "icons": "🗂️",
    "show": true,
    "dir": "queue",
    "path": "queue"
  },
  {
    "name": "Dickens - Group Card",
    "description": "One shared card for a goodbye, birthday, wedding, or any occasion. Every participant adds a message, and the host prints the finished card.",
    "tags": [
      "Collect",
      "Sign"
    ],
    "figure": "Dickens",
    "born": 1812,
    "died": 1870,
    "scienceRank": 20,
    "scienceFocus": false,
    "icons": "💌",
    "show": true,
    "dir": "card",
    "path": "greeting-card"
  }
];
