/**
 * REASEY APPS — single source of truth for the /apps catalog and the
 * /apps/[slug] download pages.
 *
 * HOW TO ADD OR UPDATE AN APP
 * ---------------------------------------------------------------
 * 1. Copy an entry below and give it a unique `slug` (used in the URL).
 * 2. Put the app icon at /public/apps/<slug>/icon.png (256×256 PNG).
 * 3. Upload the installer somewhere that can host large files
 *    (GitHub Releases or Cloudflare R2 — see docs/APPS.md; Cloudflare
 *    Pages itself cannot serve files over 25 MB) and paste the link into
 *    `downloads[].url`. An empty `url` shows "Download link coming soon".
 * 4. Paste a YouTube video ID into `demo.youtubeId` to show the demo video.
 * 5. Optional: put a PDF user guide at /public/apps/<slug>/guide.pdf and
 *    set `guidePdf`.
 *
 * Every feature, version and size below was taken from the app's own
 * source, README, installer script or release notes. Fields that are not
 * known yet are left empty on purpose — do not fill them with guesses.
 */

export type LicenseType = "free" | "trial" | "web";
export type AppStatus = "available" | "coming-soon";

export type AppDownload = {
  /** Button label, e.g. "Windows Installer" */
  label: string;
  kind: "installer" | "portable" | "other";
  /** File name the user will receive */
  fileName: string;
  /** Human-readable size, e.g. "28 MB". Leave empty if unknown. */
  size?: string;
  /** Direct download URL. Empty = "coming soon" state. */
  url: string;
};

export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: "Video & AI" | "Documents & PDF" | "File Tools" | "Social Media";
  icon?: string;
  platforms: string[];
  version?: string;
  status: AppStatus;
  license: {
    type: LicenseType;
    /** Short badge text */
    label: string;
    /** Bullet points explaining the licence / trial */
    details: string[];
  };
  downloads: AppDownload[];
  demo?: {
    /** YouTube video ID (the part after v= in the URL) */
    youtubeId?: string;
    title?: string;
  };
  /** Path to a PDF guide under /public, e.g. "/apps/<slug>/guide.pdf" */
  guidePdf?: string;
  features: { title: string; description: string }[];
  gettingStarted: { title: string; description: string }[];
  requirements: string[];
  /** Extra notes shown in the documentation section */
  notes?: string[];
  /** For apps that have their own dedicated page outside /apps */
  externalPage?: string;
};

export const apps: AppEntry[] = [
  // ---------------------------------------------------------------
  {
    slug: "reasey-dubber-pro",
    name: "REASEY Dubber Pro",
    tagline: "Khmer AI dubbing for Windows",
    summary:
      "REASEY Dubber Pro turns foreign-language videos (Chinese, English and more) into Khmer-dubbed videos. It transcribes the dialogue, translates it into Khmer, generates Khmer voices and renders the finished video — all from one workspace on your own PC.",
    category: "Video & AI",
    icon: "/apps/reasey-dubber-pro/icon.png",
    platforms: ["Windows"],
    version: "3.9.0",
    status: "available",
    license: {
      type: "trial",
      label: "7-day free trial",
      details: [
        "Start a 7-day free trial directly inside the app.",
        "One free trial per computer.",
        "After the trial, a licence key is required to keep using REASEY Dubber Pro. Contact ADSolution to get a licence.",
        "An internet connection is needed to start the trial and to activate a licence.",
      ],
    },
    downloads: [
      {
        label: "Windows Installer",
        kind: "installer",
        fileName: "REASEY_Dubber_Pro_Setup_v3.9.0.exe",
        url: "",
      },
      {
        label: "Portable (no install)",
        kind: "portable",
        fileName: "REASEY Dubber Pro Portable.exe",
        size: "207 MB",
        url: "",
      },
    ],
    demo: { youtubeId: "", title: "REASEY Dubber Pro — demo" },
    features: [
      {
        title: "Transcribe",
        description:
          "Speech-to-text with local Whisper or Google Gemini, with speaker detection. A Hybrid mode is recommended for most videos.",
      },
      {
        title: "Translate to Khmer",
        description:
          "Dialogue is translated into natural Khmer with Google Gemini and a local translation memory. Edit any Khmer line directly in the Dialogue table.",
      },
      {
        title: "Khmer voices",
        description:
          "Generate Khmer voices with a choice of voice engines, including free Edge TTS. Lines that are too long are flagged and can be fixed automatically.",
      },
      {
        title: "Timeline, subtitles & export",
        description:
          "Timeline editing, Khmer subtitles and MP4 export of the finished dubbed video.",
      },
      {
        title: "Batch episodes",
        description:
          "Add a whole folder of episodes, then process them all with Cook all. Auto Pilot can keep a long run going unattended.",
      },
      {
        title: "Merge into editions",
        description:
          "Combine many episodes into a few long videos — for example 50 episodes into 5 editions of 10 — or use custom episode ranges.",
      },
      {
        title: "Import from links",
        description:
          "Add videos from files, a folder, or a link (YouTube, Douyin, TikTok).",
      },
      {
        title: "Creative studios",
        description:
          "Narration Studio, Motion Studio and Recap Studio turn Khmer text and translated episodes into narration, explainer videos and recaps.",
      },
    ],
    gettingStarted: [
      {
        title: "Add a Gemini API key",
        description:
          "Open Settings → API Keys, paste your key, click Add and save. Free keys are available from Google AI Studio; adding more keys gives more quota.",
      },
      {
        title: "Add your videos",
        description:
          "Click Upload a Folder (a folder with all episodes), add individual files, or paste a link. Each episode appears in the Episodes panel.",
      },
      {
        title: "Transcribe → Translate",
        description:
          "In the Dialogue panel choose Hybrid, click Transcribe, then Translate. Double-click any DUB TEXT cell to edit the Khmer.",
      },
      {
        title: "Generate voice",
        description:
          "Choose a voice engine in the bottom bar and click Generate Voice. Use Fix rushed for lines that are too long.",
      },
      {
        title: "Export",
        description:
          "Click Export This → Export dubbed video (MP4), or use Cook all to process every episode. Press F1 in the app at any time for the built-in guide.",
      },
    ],
    requirements: [
      "Windows PC (64-bit)",
      "Internet connection for the trial / licence check and for Google Gemini",
      "A Google Gemini API key (free keys are available from Google AI Studio)",
    ],
    notes: [
      "Only clone your own voice or a voice you have permission to use, and only use pictures and music you have the rights to.",
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "reasey-converter",
    name: "REASEY Converter",
    tagline: "Offline PDF & document toolkit for Windows",
    summary:
      "REASEY Converter is a Windows desktop PDF utility. Convert, merge, split, compress, edit and OCR PDF files — with all processing running locally on your PC. No cloud services and no online APIs.",
    category: "Documents & PDF",
    icon: "/apps/reasey-converter/icon.png",
    platforms: ["Windows"],
    version: "1.8.0",
    status: "available",
    license: {
      type: "free",
      label: "Free",
      details: ["Free to download and use."],
    },
    downloads: [
      {
        label: "Windows Installer",
        kind: "installer",
        fileName: "REASEY Converter-1.8.0-setup.exe",
        size: "131 MB",
        url: "",
      },
      {
        label: "Portable (no install)",
        kind: "portable",
        fileName: "REASEY Converter-1.8.0-portable.exe",
        size: "130 MB",
        url: "",
      },
    ],
    demo: { youtubeId: "", title: "REASEY Converter — demo" },
    features: [
      {
        title: "Convert PDF to images & text",
        description:
          "PDF → JPEG, PNG, WebP, TIFF and plain text, with DPI presets (150 / 300 / 600) and quality controls.",
      },
      {
        title: "Offline OCR — Khmer & English",
        description:
          "Create searchable PDFs or extract text from scanned documents and images, in English, Khmer or mixed English + Khmer — fully offline.",
      },
      {
        title: "PDF tools",
        description:
          "Merge, split, rearrange, delete and rotate pages, compress PDFs, and build a PDF from multiple images.",
      },
      {
        title: "PDF Editor",
        description:
          "Non-destructive annotation and document reconstruction.",
      },
      {
        title: "Batch Processing Center",
        description:
          "Queue many files for conversion, OCR, compression or rotation, with progress tracking, pause / resume and collision-safe output.",
      },
      {
        title: "Compare & quality check",
        description:
          "Side-by-side text and visual comparison of two PDFs, plus a PDF health score with OCR review. Export reports to CSV or TXT.",
      },
      {
        title: "Image Converter",
        description: "Convert images between common formats.",
      },
      {
        title: "Khmer Unicode support",
        description:
          "Khmer consonants, vowels, Coeng subscripts, numerals and currency symbols are handled across the processing pipeline.",
      },
    ],
    gettingStarted: [
      {
        title: "Install or run portable",
        description:
          "Run the installer, or start the portable version directly without installing.",
      },
      {
        title: "Pick a tool",
        description:
          "Choose a module from the sidebar — for example PDF → JPEG, Merge PDF, OCR or Batch Processing.",
      },
      {
        title: "Add your files",
        description: "Click Add, or drag & drop PDFs or images into the workspace.",
      },
      {
        title: "Run and open the result",
        description:
          "Start the operation, then use Open Output Folder to find the results.",
      },
    ],
    requirements: ["Windows 10 (version 1809 or later) or Windows 11"],
    notes: [
      "All processing runs locally — your documents are not uploaded anywhere.",
    ],
  },

  // ---------------------------------------------------------------
  {
    slug: "reasey-renameflow",
    name: "REASEY RenameFlow",
    tagline: "Batch file renaming for Windows",
    summary:
      "REASEY RenameFlow renames hundreds or thousands of files quickly and safely. Preview every change before it happens, and undo a rename if you need to.",
    category: "File Tools",
    icon: "/apps/reasey-renameflow/icon.png",
    platforms: ["Windows"],
    version: "1.0.0",
    status: "available",
    license: {
      type: "free",
      label: "Free",
      details: ["Free to download and use."],
    },
    downloads: [
      {
        label: "Windows Installer",
        kind: "installer",
        fileName: "REASEY-RenameFlow-Setup.exe",
        size: "28 MB",
        url: "",
      },
      {
        label: "Portable (no install)",
        kind: "portable",
        fileName: "REASEY-RenameFlow-Portable.exe",
        size: "38 MB",
        url: "",
      },
    ],
    demo: { youtubeId: "", title: "REASEY RenameFlow — demo" },
    features: [
      {
        title: "Sequential & random numbering",
        description:
          "Product_001.jpg, Product_002.jpg … or random numbers, unique or not.",
      },
      {
        title: "Find & replace",
        description:
          "Replace any text in file names — case-sensitive or with regular expressions.",
      },
      {
        title: "Remove text & characters",
        description:
          "Strip characters, numbers or patterns; remove the first / last N characters, or everything before / after a delimiter such as |.",
      },
      {
        title: "Preview before renaming",
        description: "See every change before it is applied.",
      },
      {
        title: "Undo",
        description: "Restore the previous file names after a rename.",
      },
      {
        title: "Subfolders & sorting",
        description:
          "Optionally include subfolders, and sort by name, date, size or type before renaming.",
      },
      {
        title: "Safe by design",
        description:
          "Never changes file contents or extensions unless you choose to, and warns about duplicate or conflicting names.",
      },
      {
        title: "Unicode file names",
        description: "Works with Khmer, CJK and other Unicode file names.",
      },
    ],
    gettingStarted: [
      {
        title: "Add files",
        description: "Choose the folder or files you want to rename.",
      },
      {
        title: "Set your rules",
        description:
          "Pick numbering, find & replace or remove options, and how files should be sorted.",
      },
      {
        title: "Preview",
        description: "Check the new names and any conflict warnings.",
      },
      {
        title: "Rename — or undo",
        description: "Apply the rename. If something is not right, use Undo.",
      },
    ],
    requirements: ["Windows 10 or Windows 11 (64-bit)"],
  },

  // ---------------------------------------------------------------
  {
    slug: "reasey-uploader",
    name: "REASEY Uploader",
    tagline: "Facebook Page publishing workflow",
    summary:
      "A publishing workflow application that helps authorized users connect, manage, schedule and publish content to Facebook Pages.",
    category: "Social Media",
    platforms: ["Web"],
    status: "available",
    license: {
      type: "web",
      label: "Web app",
      details: [],
    },
    downloads: [],
    features: [],
    gettingStarted: [],
    requirements: [],
    externalPage: "/app-uploader",
  },

  // ---------------------------------------------------------------
  // TODO (owner): add the real description, features, platform and licence for
  // "REASEY Flutter", then change status to "available".
  {
    slug: "reasey-flutter",
    name: "REASEY Flutter",
    tagline: "Details coming soon",
    summary:
      "Information about this application will be published here soon.",
    category: "Video & AI",
    platforms: [],
    status: "coming-soon",
    license: { type: "free", label: "Coming soon", details: [] },
    downloads: [],
    features: [],
    gettingStarted: [],
    requirements: [],
  },
];

export const licenseFilters = [
  { key: "all", label: "All apps" },
  { key: "free", label: "Free" },
  { key: "trial", label: "Free trial" },
] as const;

export type LicenseFilterKey = (typeof licenseFilters)[number]["key"];

/** Apps that get their own /apps/<slug> page */
export const detailApps = apps.filter((a) => !a.externalPage && a.status === "available");

export const appHref = (a: AppEntry) => a.externalPage ?? `/apps/${a.slug}`;

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
