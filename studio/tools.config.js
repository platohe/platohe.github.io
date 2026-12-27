window.TOOLS_CONFIG = [
  {
    "name": "document |STUDIO",
    "description": "Microsoft Word-inspired rich document editor with native DOCX support, formatting, and layout tools.",
    "category": "Office",
    "icons": "📝",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "documentstudio",
    "path": "document",
    "thumbnail": "/thumbnails/document-studio.png",
    "accepts": [
      ".docx",
      ".odt",
      ".md",
      ".txt",
      ".rtf",
      ".html",
      ".epub"
    ],
    "mime": [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.oasis.opendocument.text",
      "text/markdown",
      "text/plain",
      "application/rtf",
      "text/html",
      "application/epub+zip"
    ]
  },
  {
    "name": "spreadsheet |STUDIO",
    "description": "Microsoft Excel-inspired spreadsheet engine with formulas, grid calculation, charting, and XLSX support.",
    "category": "Office",
    "icons": "📈",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "spreadsheetstudio",
    "path": "spreadsheet",
    "thumbnail": "/thumbnails/spreadsheet-studio.png",
    "accepts": [
      ".xlsx",
      ".csv",
      ".ods"
    ],
    "mime": [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/csv",
      "application/vnd.oasis.opendocument.spreadsheet"
    ]
  },
  {
    "name": "presentation |STUDIO",
    "description": "Microsoft PowerPoint-inspired slide deck presentation builder with slide layouts and transitions.",
    "category": "Office",
    "icons": "📽️",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "presentationstudio",
    "path": "presentation",
    "thumbnail": "/thumbnails/presentation-studio.png",
    "accepts": [
      ".pptx",
      ".ppt",
      ".odp",
      ".nxp",
      ".json"
    ],
    "mime": [
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "application/vnd.ms-powerpoint",
      "application/vnd.oasis.opendocument.presentation",
      "application/json"
    ]
  },
  {
    "name": "note |STUDIO",
    "description": "Microsoft OneNote-inspired digital notebook with notebooks, sections, and rich canvas notes.",
    "category": "Office",
    "icons": "📓",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "notestudio",
    "path": "note",
    "thumbnail": "/thumbnails/note-studio.png",
    "accepts": [
      ".md",
      ".txt",
      ".json"
    ],
    "mime": [
      "text/markdown",
      "text/plain",
      "application/json"
    ]
  },
  {
    "name": "pdf |STUDIO",
    "description": "Adobe Acrobat-inspired PDF editor, page management, PDF annotations, digital signatures, and forms.",
    "category": "Office",
    "icons": "📕",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "pdfstudio",
    "path": "pdf",
    "thumbnail": "/thumbnails/pdf-studio.png",
    "accepts": [
      ".pdf"
    ],
    "mime": [
      "application/pdf"
    ]
  },
  {
    "name": "task |STUDIO",
    "description": "Jira-inspired sprint planning and management tool with task tracking, burndown charts, and team collaboration.",
    "category": "Data",
    "icons": "🏃",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "taskstudio",
    "path": "task",
    "thumbnail": "/thumbnails/task-studio.png",
    "accepts": [
      ".csv",
      ".json"
    ],
    "mime": [
      "text/csv",
      "application/json"
    ]
  },
  {
    "name": "whiteboard |STUDIO",
    "description": "Infinite canvas graphic design, vector illustration, mind maps, and collaborative whiteboard.",
    "category": "Office",
    "icons": "🎨",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "whiteboardstudio",
    "path": "whiteboard",
    "thumbnail": "/thumbnails/whiteboard-studio.png",
    "accepts": [
      ".svg",
      ".json",
      ".drawio",
      ".png"
    ],
    "mime": [
      "image/svg+xml",
      "application/json",
      "application/x-drawio",
      "image/png"
    ]
  },
  {
    "name": "calendar |STUDIO",
    "description": "Microsoft Outlook web-inspired local calendar with day, week, month and agenda views, recurring events, quick-add, and ICS import/export.",
    "category": "Data",
    "icons": "📅",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "calendarstudio",
    "path": "calendar",
    "thumbnail": "/thumbnails/calendar-studio.png",
    "accepts": [
      ".ics"
    ],
    "mime": [
      "text/calendar"
    ]
  },
  {
    "name": "text |STUDIO",
    "description": "VS Code-inspired text editor with mini-map, and command palette.",
    "category": "Office",
    "icons": "💻",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "textstudio",
    "path": "text",
    "thumbnail": "/thumbnails/text-studio.png",
    "accepts": [
      ".txt",
      ".md",
      ".js",
      ".ts",
      ".jsx",
      ".tsx",
      ".json",
      ".html",
      ".css"
    ],
    "mime": [
      "text/plain",
      "text/markdown",
      "text/javascript",
      "application/json",
      "text/html",
      "text/css"
    ]
  },
  {
    "name": "audio |STUDIO",
    "description": "Professional audio editor with waveform visualization, multi-track mixing, and sound analysis.",
    "category": "Media",
    "icons": "🎵",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "audiostudio",
    "path": "audio",
    "thumbnail": "/thumbnails/audio-studio.png",
    "accepts": [
      ".wav",
      ".mp3",
      ".ogg",
      ".flac",
      ".m4a",
      ".mid",
      ".midi"
    ],
    "mime": [
      "audio/wav",
      "audio/mpeg",
      "audio/ogg",
      "audio/flac",
      "audio/mp4",
      "audio/midi"
    ]
  },
  {
    "name": "music |STUDIO",
    "description": "Pattern-based music workstation: audio-clock transport, synthesised instruments, step sequencer, patterns and local .nxm projects.",
    "category": "Media",
    "icons": "🎹",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "musicstudio",
    "path": "music",
    "thumbnail": "/thumbnails/music-studio.png",
    "accepts": [
      ".nxm",
      ".mid",
      ".midi",
      ".wav",
      ".mp3",
      ".gp",
      ".gp3",
      ".gp4",
      ".gp5",
      ".gp6",
      ".gp7",
      ".gp8",
      ".gpx",
      ".cap",
      ".capx",
      ".tef",
      ".alphatex",
      ".atex"
    ],
    "mime": [
      "application/json",
      "audio/midi",
      "audio/wav",
      "audio/mpeg"
    ]
  },
  {
    "name": "photo |STUDIO",
    "description": "Image manipulation, filters, photo enhancements, batch conversion, and layer composition.",
    "category": "Media",
    "icons": "🖼️",
    "favicon": "favicon.png",
    "show": true,
    "dir": "photostudio",
    "path": "photo",
    "thumbnail": "/thumbnails/photo-studio.png",
    "accepts": [
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
      ".gif",
      ".svg",
      ".bmp",
      ".psd"
    ],
    "mime": [
      "image/png",
      "image/jpeg",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "image/bmp",
      "image/vnd.adobe.photoshop"
    ]
  },
  {
    "name": "video |STUDIO",
    "description": "Full-fledged timeline video editor with multi-track sequencing, effects, transcoding, and WebCodecs export.",
    "category": "Media",
    "icons": "🎬",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "videostudio",
    "path": "video",
    "thumbnail": "/thumbnails/video-studio.png",
    "accepts": [
      ".mp4",
      ".webm",
      ".mov",
      ".mkv"
    ],
    "mime": [
      "video/mp4",
      "video/webm",
      "video/quicktime",
      "video/x-matroska"
    ]
  },
  {
    "name": "pipe |STUDIO",
    "description": "Universal data transformation pipeline, schema mapping, format conversion, and visual data flows.",
    "category": "Office",
    "icons": "📊",
    "favicon": "logo.svg",
    "show": true,
    "dir": "pipestudio",
    "path": "pipe",
    "thumbnail": "/thumbnails/pipe-studio.png",
    "accepts": [
      ".csv",
      ".json",
      ".xml",
      ".xlsx",
      ".eml",
      ".mbox",
      ".arrow",
      ".feather",
      ".ipc"
    ],
    "mime": [
      "text/csv",
      "application/json",
      "application/xml",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "message/rfc822",
      "application/vnd.apache.arrow.file"
    ]
  },
  {
    "name": "vault |STUDIO",
    "description": "Zero-knowledge encrypted password vault with AES-256-GCM encryption, TOTP 2FA, and password generator.",
    "category": "Data",
    "icons": "🔐",
    "favicon": "icon.svg",
    "show": true,
    "dir": "vaultstudio",
    "path": "vault",
    "thumbnail": "/thumbnails/vault-studio.png",
    "accepts": [
      ".json"
    ],
    "mime": [
      "application/json"
    ]
  },
  {
    "name": "archive |STUDIO",
    "description": "Your files, organized. Library, backup, compare, and sync — local-first, with optional cloud.",
    "category": "Data",
    "icons": "📁",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "archivestudio",
    "path": "archive",
    "thumbnail": "/thumbnails/archive-studio.png",
    "accepts": [
      ".zip",
      ".json",
      ".csv",
      ".docx",
      ".xlsx"
    ],
    "mime": [
      "application/zip",
      "application/json",
      "text/csv",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ]
  },
  {
    "name": "record |STUDIO",
    "description": "Local-first records, tables and apps — finance, inventory and recipes built in.",
    "category": "Data",
    "icons": "🗄️",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "recordstudio",
    "path": "record",
    "thumbnail": "/thumbnails/record-studio.png",
    "accepts": [
      ".nxr",
      ".nxi",
      ".nxf",
      ".json",
      ".csv",
      ".tsv"
    ],
    "mime": [
      "application/json",
      "text/csv",
      "text/tab-separated-values",
      "application/zip"
    ]
  },
  {
    "name": "reading |STUDIO",
    "description": "Read-it-later, bookmarks and RSS feeds — offline reader with highlights, all local.",
    "category": "Data",
    "icons": "📚",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "readingstudio",
    "path": "reading",
    "thumbnail": "/thumbnails/reading-studio.png",
    "accepts": [
      ".opml",
      ".json",
      ".csv",
      ".html",
      ".md",
      ".txt"
    ],
    "mime": [
      "text/x-opml",
      "application/json",
      "text/csv",
      "text/html",
      "text/markdown",
      "text/plain"
    ]
  },
  {
    "name": "knowledge |STUDIO",
    "description": "Upload documents, ask questions, get cited answers. A local-first knowledge base with quotes on every claim, publishable as one offline HTML file.",
    "category": "Data",
    "icons": "🧠",
    "favicon": "favicon.svg",
    "show": true,
    "dir": "knowledgestudio",
    "path": "knowledge",
    "thumbnail": "/thumbnails/knowledge-studio.png",
    "accepts": [
      ".pdf",
      ".docx",
      ".md",
      ".txt",
      ".html",
      ".csv",
      ".nxk"
    ],
    "mime": [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/markdown",
      "text/plain",
      "text/html",
      "text/csv",
      "application/json"
    ]
  }
];
