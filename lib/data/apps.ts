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
  /**
   * Khmer translations. Arrays follow the same order as the English ones.
   * Feature titles, step titles, app names and file names stay in English.
   */
  km?: {
    tagline?: string;
    summary?: string;
    licenseLabel?: string;
    licenseDetails?: string[];
    features?: string[];
    gettingStarted?: string[];
    requirements?: string[];
    notes?: string[];
  };
};

export const apps: AppEntry[] = [
  // ---------------------------------------------------------------
  {
    slug: "reasey-dubber-pro",
    name: "REASEY Dubber Pro",
    tagline: "Khmer AI dubbing for Windows",
    summary:
      "REASEY Dubber Pro turns foreign-language videos (Chinese, English and more) into Khmer-dubbed videos. It transcribes the dialogue, translates it into Khmer, generates Khmer voices and renders the finished video — all from one workspace on your own PC.",
    km: {
      tagline: "កម្មវិធីបញ្ចូលសំឡេងខ្មែរដោយ AI សម្រាប់ Windows",
      summary: "REASEY Dubber Pro បំប្លែងវីដេអូភាសាបរទេស (ចិន អង់គ្លេស និងភាសាផ្សេងៗ) ទៅជាវីដេអូនិយាយភាសាខ្មែរ។ កម្មវិធីស្តាប់ និងសរសេរសន្ទនា បកប្រែជាភាសាខ្មែរ បង្កើតសំឡេងខ្មែរ និងនាំចេញវីដេអូដែលរួចរាល់ ទាំងអស់ក្នុងកន្លែងធ្វើការតែមួយ នៅលើកុំព្យូទ័ររបស់អ្នកផ្ទាល់។",
      licenseLabel: "សាកល្បងឥតគិតថ្លៃ ៧ ថ្ងៃ",
      licenseDetails: [
        "ចាប់ផ្តើមការសាកល្បងឥតគិតថ្លៃ ៧ ថ្ងៃ ដោយផ្ទាល់នៅក្នុងកម្មវិធី។",
        "ការសាកល្បងឥតគិតថ្លៃ មួយដងក្នុងកុំព្យូទ័រមួយ។",
        "ក្រោយពេលសាកល្បងចប់ ត្រូវការ Licence Key ដើម្បីបន្តប្រើ REASEY Dubber Pro។ សូមទាក់ទង ADSolution ដើម្បីទទួលបាន Licence។",
        "ត្រូវការអ៊ីនធឺណិត ដើម្បីចាប់ផ្តើមការសាកល្បង និងដើម្បីបើកដំណើរការ Licence។"
      ],
      features: [
        "បំប្លែងសំឡេងទៅជាអក្សរ ដោយប្រើ Whisper (ក្នុងកុំព្យូទ័រ) ឬ Google Gemini ព្រមទាំងសម្គាល់អ្នកនិយាយ។ របៀប Hybrid ត្រូវបានណែនាំសម្រាប់វីដេអូភាគច្រើន។",
        "បកប្រែសន្ទនាទៅជាភាសាខ្មែរដែលស្តាប់ទៅធម្មជាតិ ដោយប្រើ Google Gemini និង Translation Memory ក្នុងកុំព្យូទ័រ។ អាចកែអក្សរខ្មែរបានដោយផ្ទាល់ក្នុងតារាង Dialogue។",
        "បង្កើតសំឡេងខ្មែរ ដោយជ្រើសរើស Voice Engine ផ្សេងៗ រួមទាំង Edge TTS ឥតគិតថ្លៃ។ បន្ទាត់ដែលវែងពេក ត្រូវបានសម្គាល់ ហើយអាចកែដោយស្វ័យប្រវត្តិ។",
        "កែសម្រួលលើ Timeline បន្ថែមអក្សររត់ខ្មែរ (Subtitle) និងនាំចេញវីដេអូដែលបញ្ចូលសំឡេងរួចជា MP4។",
        "បញ្ចូលភាគទាំងអស់ក្នុង Folder តែម្តង រួចដំណើរការទាំងអស់ដោយ Cook all។ Auto Pilot អាចបន្តដំណើរការយូរៗ ដោយមិនចាំបាច់មានអ្នកមើល។",
        "ភ្ជាប់ភាគជាច្រើនទៅជាវីដេអូវែងៗ ឧទាហរណ៍ ៥០ ភាគ ទៅជា ៥ Edition (Edition មួយ ១០ ភាគ) ឬកំណត់ចន្លោះភាគតាមចិត្ត។",
        "បញ្ចូលវីដេអូពីឯកសារ ពី Folder ឬពី Link (YouTube, Douyin, TikTok)។",
        "Narration Studio, Motion Studio និង Recap Studio បំប្លែងអត្ថបទខ្មែរ និងភាគដែលបកប្រែរួច ទៅជាការនិទាន វីដេអូពន្យល់ និងវីដេអូសង្ខេបរឿង។"
      ],
      gettingStarted: [
        "បើក Settings → API Keys បិទភ្ជាប់ Key រួចចុច Add និង Save។ Key ឥតគិតថ្លៃ អាចយកបានពី Google AI Studio។ ដាក់ Key ច្រើន = Quota ច្រើនជាងមុន។",
        "ចុច Upload a Folder (Folder ដែលមានភាគទាំងអស់) បន្ថែមឯកសារម្តងមួយៗ ឬបិទភ្ជាប់ Link។ ភាគនីមួយៗនឹងបង្ហាញនៅផ្ទាំង Episodes។",
        "នៅផ្ទាំង Dialogue ជ្រើស Hybrid ចុច Transcribe រួចចុច Translate។ ចុចពីរដងលើក្រឡា DUB TEXT ដើម្បីកែអក្សរខ្មែរ។",
        "ជ្រើស Voice Engine នៅរបារខាងក្រោម រួចចុច Generate Voice។ ប្រើ Fix rushed សម្រាប់បន្ទាត់ដែលវែងពេក។",
        "ចុច Export This → Export dubbed video (MP4) ឬប្រើ Cook all ដើម្បីដំណើរការគ្រប់ភាគ។ ចុច F1 នៅក្នុងកម្មវិធីពេលណាក៏បាន ដើម្បីបើកការណែនាំ។"
      ],
      requirements: [
        "កុំព្យូទ័រ Windows (64-bit)",
        "អ៊ីនធឺណិត សម្រាប់ការសាកល្បង / ពិនិត្យ Licence និងសម្រាប់ Google Gemini",
        "Google Gemini API Key (Key ឥតគិតថ្លៃ អាចយកបានពី Google AI Studio)"
      ],
      notes: [
        "សូម Clone តែសំឡេងរបស់អ្នកផ្ទាល់ ឬសំឡេងដែលអ្នកមានការអនុញ្ញាតប៉ុណ្ណោះ ហើយប្រើតែរូបភាព និងភ្លេងដែលអ្នកមានសិទ្ធិប្រើប្រាស់។"
      ],
    },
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
    km: {
      tagline: "ឧបករណ៍ PDF និងឯកសារ ដំណើរការ Offline សម្រាប់ Windows",
      summary: "REASEY Converter គឺជាកម្មវិធី PDF សម្រាប់ Windows។ បំប្លែង បញ្ចូលគ្នា បំបែក បង្រួម កែសម្រួល និង OCR ឯកសារ PDF ដោយការដំណើរការទាំងអស់ធ្វើឡើងនៅលើកុំព្យូទ័ររបស់អ្នក។ មិនប្រើ Cloud និងមិនប្រើ API អនឡាញ។",
      licenseLabel: "ឥតគិតថ្លៃ",
      licenseDetails: [
        "ទាញយក និងប្រើប្រាស់ដោយឥតគិតថ្លៃ។"
      ],
      features: [
        "PDF → JPEG, PNG, WebP, TIFF និងអត្ថបទ (Text) ជាមួយ DPI (150 / 300 / 600) និងការកំណត់គុណភាព។",
        "បង្កើត PDF ដែលអាចស្វែងរកអក្សរបាន ឬទាញអក្សរចេញពីឯកសារស្កេន និងរូបភាព ជាភាសាអង់គ្លេស ខ្មែរ ឬលាយគ្នា ដោយមិនចាំបាច់មានអ៊ីនធឺណិត។",
        "Merge, Split, រៀបលំដាប់ លុប និងបង្វិលទំព័រ បង្រួម PDF និងបង្កើត PDF ពីរូបភាពច្រើន។",
        "បន្ថែមចំណារ និងកែសម្រួលឯកសារ ដោយមិនប៉ះពាល់ឯកសារដើម។",
        "ដាក់ឯកសារច្រើនក្នុងជួរ សម្រាប់ការបំប្លែង OCR ការបង្រួម ឬការបង្វិល ជាមួយការតាមដានដំណើរការ ការផ្អាក / បន្ត និងការរក្សាទុកដោយសុវត្ថិភាព។",
        "ប្រៀបធៀប PDF ពីរ ទាំងអក្សរ និងរូបភាព ព្រមទាំងពិន្ទុសុខភាព PDF និងការពិនិត្យ OCR។ នាំចេញរបាយការណ៍ជា CSV ឬ TXT។",
        "បំប្លែងរូបភាពរវាងទម្រង់ (Format) ទូទៅ។",
        "គាំទ្រព្យញ្ជនៈ ស្រៈ ជើង លេខ និងនិមិត្តសញ្ញារូបិយប័ណ្ណខ្មែរ ពេញលេញ ក្នុងគ្រប់ដំណើរការ។"
      ],
      gettingStarted: [
        "ដំឡើងតាម Installer ឬបើកកំណែ Portable ដោយផ្ទាល់ ដោយមិនចាំបាច់ដំឡើង។",
        "ជ្រើសឧបករណ៍ពី Sidebar ឧទាហរណ៍ PDF → JPEG, Merge PDF, OCR ឬ Batch Processing។",
        "ចុច Add ឬអូសទម្លាក់ (Drag & Drop) PDF ឬរូបភាព ចូលកន្លែងធ្វើការ។",
        "ចាប់ផ្តើមដំណើរការ រួចប្រើ Open Output Folder ដើម្បីមើលលទ្ធផល។"
      ],
      requirements: [
        "Windows 10 (កំណែ 1809 ឬថ្មីជាងនេះ) ឬ Windows 11"
      ],
      notes: [
        "ការដំណើរការទាំងអស់ធ្វើឡើងនៅលើកុំព្យូទ័ររបស់អ្នក — ឯកសាររបស់អ្នកមិនត្រូវបាន Upload ទៅកន្លែងណាទេ។"
      ],
    },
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
    km: {
      tagline: "កម្មវិធីប្តូរឈ្មោះឯកសារច្រើនក្នុងពេលតែមួយ សម្រាប់ Windows",
      summary: "REASEY RenameFlow ប្តូរឈ្មោះឯកសាររាប់រយ ឬរាប់ពាន់ បានយ៉ាងលឿន និងមានសុវត្ថិភាព។ មើលការផ្លាស់ប្តូរទាំងអស់ជាមុន មុនពេលអនុវត្ត ហើយអាចត្រឡប់ (Undo) វិញបាន បើចាំបាច់។",
      licenseLabel: "ឥតគិតថ្លៃ",
      licenseDetails: [
        "ទាញយក និងប្រើប្រាស់ដោយឥតគិតថ្លៃ។"
      ],
      features: [
        "Product_001.jpg, Product_002.jpg … ឬលេខចៃដន្យ (មិនស្ទួន ឬស្ទួនក៏បាន)។",
        "ជំនួសអក្សរណាមួយក្នុងឈ្មោះឯកសារ ដោយបែងចែកអក្សរធំ/តូច ឬប្រើ Regular Expression។",
        "លុបតួអក្សរ លេខ ឬលំនាំ (Pattern) លុបតួអក្សរ N ដំបូង / ចុងក្រោយ ឬលុបអ្វីៗទាំងអស់មុន / ក្រោយសញ្ញាបំបែក ដូចជា |។",
        "មើលការផ្លាស់ប្តូរទាំងអស់ មុនពេលអនុវត្ត។",
        "ត្រឡប់ឈ្មោះឯកសារដើមវិញ ក្រោយពេលប្តូរឈ្មោះ។",
        "អាចរួមបញ្ចូល Folder រង និងតម្រៀបតាមឈ្មោះ កាលបរិច្ឆេទ ទំហំ ឬប្រភេទ មុនពេលប្តូរឈ្មោះ។",
        "មិនកែប្រែខ្លឹមសារ ឬកន្ទុយឯកសារ (Extension) ទេ លុះត្រាតែអ្នកជ្រើសរើស ហើយព្រមានពីឈ្មោះស្ទួន ឬជាន់គ្នា។",
        "ដំណើរការជាមួយឈ្មោះឯកសារជាភាសាខ្មែរ ចិន ជប៉ុន កូរ៉េ និង Unicode ផ្សេងៗ។"
      ],
      gettingStarted: [
        "ជ្រើស Folder ឬឯកសារដែលអ្នកចង់ប្តូរឈ្មោះ។",
        "ជ្រើសរបៀបដាក់លេខ ជំនួសអក្សរ ឬលុបអក្សរ និងរបៀបតម្រៀបឯកសារ។",
        "ពិនិត្យឈ្មោះថ្មី និងការព្រមានពីឈ្មោះជាន់គ្នា។",
        "អនុវត្តការប្តូរឈ្មោះ។ បើមិនត្រឹមត្រូវ សូមប្រើ Undo។"
      ],
      requirements: [
        "Windows 10 ឬ Windows 11 (64-bit)"
      ],
    },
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
    km: {
      tagline: "លំហូរការងារបង្ហោះមាតិកាលើ Facebook Page",
      summary: "កម្មវិធីលំហូរការងារបង្ហោះមាតិកា ដែលជួយអ្នកប្រើប្រាស់ដែលមានការអនុញ្ញាត ភ្ជាប់ គ្រប់គ្រង កំណត់ពេល និងបង្ហោះមាតិកាទៅ Facebook Page។",
    },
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
    km: {
      tagline: "ព័ត៌មានលម្អិតនឹងមកដល់ឆាប់ៗ",
      summary: "ព័ត៌មានអំពីកម្មវិធីនេះ នឹងត្រូវបានផ្សព្វផ្សាយនៅទីនេះឆាប់ៗ។",
      licenseLabel: "មកដល់ឆាប់ៗ",
    },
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
  { key: "all", label: "All apps", km: "កម្មវិធីទាំងអស់" },
  { key: "free", label: "Free", km: "ឥតគិតថ្លៃ" },
  { key: "trial", label: "Free trial", km: "សាកល្បងឥតគិតថ្លៃ" },
] as const;

export type LicenseFilterKey = (typeof licenseFilters)[number]["key"];

/** Apps that get their own /apps/<slug> page */
export const detailApps = apps.filter((a) => !a.externalPage && a.status === "available");

export const appHref = (a: AppEntry) => a.externalPage ?? `/apps/${a.slug}`;

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
