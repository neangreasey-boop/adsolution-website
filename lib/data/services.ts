import type { LucideIcon } from "lucide-react";
import {
  Megaphone,
  Share2,
  Clapperboard,
  PenTool,
  Globe,
  Workflow,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  items: string[];
  /** One-line outcome statement used on the Services page */
  outcome: string;
  /** Khmer translations (title and item list stay in English) */
  km?: { short?: string; description?: string; outcome?: string };
};

export const services: Service[] = [
  {
    slug: "digital-advertising",
    title: "Digital Advertising",
    short:
      "Paid campaigns built on strategy, precise targeting and continuous optimization.",
    description:
      "We plan, set up and manage paid campaigns on Facebook and Instagram with a clear objective behind every dollar. From audience research to ad optimization and performance monitoring, every campaign is built to be measured and improved.",
    icon: Megaphone,
    items: [
      "Facebook & Instagram Ads",
      "Campaign Strategy",
      "Audience Targeting",
      "Campaign Setup",
      "Ad Optimization",
      "Performance Monitoring",
      "Advertising Consultation",
    ],
    outcome: "Reach the right people, at the right moment, with a message that converts.",
    km: {
      short:
        "យុទ្ធនាការផ្សាយពាណិជ្ជកម្ម ដែលកសាងលើយុទ្ធសាស្ត្រ ការកំណត់អតិថិជនគោលដៅច្បាស់លាស់ និងការកែលម្អជាប្រចាំ។",
      description:
        "យើងរៀបចំ ដំឡើង និងគ្រប់គ្រងយុទ្ធនាការផ្សាយពាណិជ្ជកម្មលើ Facebook និង Instagram ដោយមានគោលដៅច្បាស់លាស់សម្រាប់គ្រប់ថវិកាដែលចំណាយ។ ចាប់ពីការស្រាវជ្រាវអតិថិជនគោលដៅ រហូតដល់ការកែលម្អផ្ទាំងផ្សាយ និងការតាមដានលទ្ធផល គ្រប់យុទ្ធនាការត្រូវបានរៀបចំឡើងដើម្បីអាចវាស់វែង និងកែលម្អបាន។",
      outcome:
        "ឈានដល់មនុស្សត្រឹមត្រូវ ក្នុងពេលវេលាត្រឹមត្រូវ ជាមួយសារដែលនាំឱ្យមានសកម្មភាព។",
    },
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    short:
      "Consistent, on-brand presence that turns followers into a community.",
    description:
      "Your social channels are often the first impression a customer gets. We handle planning, publishing and community engagement for your Facebook and Instagram presence so your brand stays active, consistent and growing — without you having to think about it every day.",
    icon: Share2,
    items: [
      "Facebook Page Management",
      "Instagram Management",
      "Content Planning",
      "Content Publishing",
      "Community Management",
      "Social Media Strategy",
    ],
    outcome: "A professional, always-on presence that builds trust over time.",
    km: {
      short:
        "វត្តមានលើបណ្តាញសង្គមប្រកបដោយភាពស៊ីសង្វាក់ និងស្របតាមម៉ាកយីហោ ដែលប្រែក្លាយអ្នកតាមដានទៅជាសហគមន៍។",
      description:
        "បណ្តាញសង្គមរបស់អ្នក ច្រើនតែជាចំណាប់អារម្មណ៍ដំបូងដែលអតិថិជនទទួលបាន។ យើងទទួលខុសត្រូវលើការរៀបចំផែនការ ការបង្ហោះ និងការឆ្លើយតបជាមួយសហគមន៍ សម្រាប់ Facebook និង Instagram របស់អ្នក ដើម្បីឱ្យម៉ាកយីហោរបស់អ្នកសកម្ម ស៊ីសង្វាក់ និងរីកចម្រើនជានិច្ច ដោយអ្នកមិនចាំបាច់ព្រួយបារម្ភរាល់ថ្ងៃ។",
      outcome:
        "វត្តមានប្រកបដោយវិជ្ជាជីវៈ និងសកម្មជានិច្ច ដែលកសាងទំនុកចិត្តតាមពេលវេលា។",
    },
  },
  {
    slug: "creative-content",
    title: "Creative & Content",
    short:
      "Design and video crafted to stop the scroll and communicate clearly.",
    description:
      "Attention is earned with creative. We produce graphics, promotional designs, short-form video and Reels built for the platforms your customers actually use — and for the campaigns that need to perform.",
    icon: Clapperboard,
    items: [
      "Graphic Design",
      "Social Media Creatives",
      "Promotional Designs",
      "Video Editing",
      "Short-form Videos / Reels",
      "Promotional Content",
    ],
    outcome: "Creative that looks premium and works hard for your objectives.",
    km: {
      short:
        "ការរចនា និងវីដេអូ ដែលធ្វើឱ្យអ្នកមើលឈប់អូស និងបង្ហាញសារបានច្បាស់លាស់។",
      description:
        "ការចាប់អារម្មណ៍ ទទួលបានតាមរយៈភាពច្នៃប្រឌិត។ យើងផលិតក្រាហ្វិក ការរចនាសម្រាប់ប្រូម៉ូសិន វីដេអូខ្លី និង Reels សម្រាប់បណ្តាញដែលអតិថិជនរបស់អ្នកប្រើប្រាស់ពិតប្រាកដ និងសម្រាប់យុទ្ធនាការដែលត្រូវការលទ្ធផល។",
      outcome:
        "ស្នាដៃច្នៃប្រឌិតដែលមើលទៅមានគុណភាពខ្ពស់ និងបម្រើគោលដៅរបស់អ្នកបានល្អ។",
    },
  },
  {
    slug: "branding",
    title: "Branding",
    short:
      "A clear, consistent identity that makes your business look established.",
    description:
      "A strong brand makes every other marketing effort more effective. We build identities that are distinctive, flexible and ready to be applied everywhere — from your logo and guidelines to your marketing materials and social media.",
    icon: PenTool,
    items: [
      "Logo Design",
      "Brand Identity",
      "Visual Identity",
      "Brand Guidelines",
      "Marketing Materials",
      "Social Media Branding",
    ],
    outcome: "An identity your customers recognize and your team can use with confidence.",
    km: {
      short:
        "អត្តសញ្ញាណម៉ាកយីហោច្បាស់លាស់ និងស៊ីសង្វាក់ ដែលធ្វើឱ្យអាជីវកម្មរបស់អ្នកមើលទៅមានភាពជឿទុកចិត្ត។",
      description:
        "ម៉ាកយីហោដ៏រឹងមាំ ធ្វើឱ្យរាល់ការខិតខំផ្នែកទីផ្សារផ្សេងទៀតកាន់តែមានប្រសិទ្ធភាព។ យើងកសាងអត្តសញ្ញាណដែលប្លែក បត់បែនបាន និងរួចរាល់សម្រាប់ប្រើគ្រប់ទីកន្លែង ចាប់ពី Logo និងគោលការណ៍ណែនាំ រហូតដល់សម្ភារៈផ្សព្វផ្សាយ និងបណ្តាញសង្គម។",
      outcome:
        "អត្តសញ្ញាណដែលអតិថិជនចងចាំបាន ហើយក្រុមការងាររបស់អ្នកអាចប្រើប្រាស់ដោយទំនុកចិត្ត។",
    },
  },
  {
    slug: "web-digital-solutions",
    title: "Web & Digital Solutions",
    short:
      "Websites, landing pages and the digital infrastructure behind your business.",
    description:
      "We build the practical digital foundations a modern business needs: fast business websites, conversion-focused landing pages, domain and business email setup, and ongoing maintenance so everything keeps working.",
    icon: Globe,
    items: [
      "Business Website Development",
      "Landing Page Development",
      "Domain Setup",
      "Business Email Setup",
      "Website Maintenance",
      "Digital Infrastructure Setup",
    ],
    outcome: "A reliable digital foundation that supports your growth.",
    km: {
      short:
        "គេហទំព័រ Landing Page និងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល នៅពីក្រោយអាជីវកម្មរបស់អ្នក។",
      description:
        "យើងកសាងមូលដ្ឋានឌីជីថលជាក់ស្តែងដែលអាជីវកម្មទំនើបត្រូវការ៖ គេហទំព័រអាជីវកម្មដែលដំណើរការលឿន Landing Page ដែលផ្តោតលើការបំប្លែងអតិថិជន ការរៀបចំ Domain និង Business Email ព្រមទាំងការថែទាំជាប្រចាំ ដើម្បីឱ្យអ្វីៗដំណើរការបានល្អជានិច្ច។",
      outcome:
        "មូលដ្ឋានឌីជីថលដែលអាចទុកចិត្តបាន ដែលគាំទ្រកំណើនរបស់អ្នក។",
    },
  },
  {
    slug: "digital-tools-automation",
    title: "Digital Tools & Automation",
    short:
      "Practical tools and workflows that make your business faster and easier to run.",
    description:
      "We help businesses work smarter with the right digital tools — from marketing and business tools to process automation and custom digital solutions — with consultation on the technology that fits your needs.",
    icon: Workflow,
    items: [
      "Digital Workflow Solutions",
      "Business Tools",
      "Marketing Tools",
      "Process Automation",
      "Custom Digital Solutions",
      "Technology Consultation",
    ],
    outcome: "Less manual work, better systems, and more time to focus on growth.",
    km: {
      short:
        "ឧបករណ៍ និងលំហូរការងារជាក់ស្តែង ដែលធ្វើឱ្យអាជីវកម្មរបស់អ្នកដំណើរការលឿន និងងាយស្រួលជាងមុន។",
      description:
        "យើងជួយអាជីវកម្មឱ្យធ្វើការកាន់តែឆ្លាតវៃ ជាមួយឧបករណ៍ឌីជីថលដែលសមស្រប ចាប់ពីឧបករណ៍ទីផ្សារ និងឧបករណ៍អាជីវកម្ម រហូតដល់ Automation និងដំណោះស្រាយឌីជីថលតាមតម្រូវការ ព្រមទាំងការប្រឹក្សាលើបច្ចេកវិទ្យាដែលសមនឹងតម្រូវការរបស់អ្នក។",
      outcome:
        "កាត់បន្ថយការងារដោយដៃ ប្រព័ន្ធកាន់តែល្អ និងមានពេលច្រើនជាងមុនដើម្បីផ្តោតលើកំណើន។",
    },
  },
];

/** Options used in the contact form's "Service Interested In" select. */
export const serviceOptions = [
  ...services.map((s) => s.title),
  "Multiple Services",
  "Not sure yet",
];
