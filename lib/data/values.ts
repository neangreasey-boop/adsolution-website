import type { LucideIcon } from "lucide-react";
import { Target, Sparkles, TrendingUp, Handshake } from "lucide-react";

/** Khmer translation of a text block (optional; English is the fallback). */
export type Km = { title?: string; description?: string };

export type Value = {
  title: string;
  description: string;
  icon: LucideIcon;
  km?: Km;
};

/** Trust / value pillars shown directly below the hero. */
export const values: Value[] = [
  {
    title: "Strategic",
    description: "We focus on strategy, not just execution.",
    icon: Target,
    km: { title: "មានយុទ្ធសាស្ត្រ", description: "យើងផ្តោតលើយុទ្ធសាស្ត្រ មិនមែនត្រឹមតែការអនុវត្តប៉ុណ្ណោះទេ។" },
  },
  {
    title: "Creative",
    description:
      "We create content and campaigns designed to capture attention.",
    icon: Sparkles,
    km: { title: "ច្នៃប្រឌិត", description: "យើងបង្កើតមាតិកា និងយុទ្ធនាការ ដែលទាក់ទាញការចាប់អារម្មណ៍។" },
  },
  {
    title: "Performance",
    description: "We focus on measurable business results.",
    icon: TrendingUp,
    km: { title: "ផ្តោតលើលទ្ធផល", description: "យើងផ្តោតលើលទ្ធផលអាជីវកម្ម ដែលអាចវាស់វែងបាន។" },
  },
  {
    title: "Reliable",
    description: "We build long-term relationships with our clients.",
    icon: Handshake,
    km: { title: "អាចទុកចិត្តបាន", description: "យើងកសាងទំនាក់ទំនងរយៈពេលវែងជាមួយអតិថិជន។" },
  },
];

/** Core values for the About page. */
export const coreValues: { title: string; description: string; km?: Km }[] = [
  {
    title: "Creativity",
    description:
      "We develop creative ideas that help businesses communicate clearly and stand out in a competitive digital environment.",
    km: {
      title: "ភាពច្នៃប្រឌិត",
      description:
        "យើងបង្កើតគំនិតច្នៃប្រឌិត ដែលជួយអាជីវកម្មឱ្យទំនាក់ទំនងបានច្បាស់លាស់ និងលេចធ្លោក្នុងបរិយាកាសឌីជីថលដែលមានការប្រកួតប្រជែង។",
    },
  },
  {
    title: "Results-Focused",
    description:
      "We focus on practical strategies and solutions that are aligned with business objectives.",
    km: {
      title: "ផ្តោតលើលទ្ធផល",
      description: "យើងផ្តោតលើយុទ្ធសាស្ត្រ និងដំណោះស្រាយជាក់ស្តែង ដែលស្របតាមគោលដៅអាជីវកម្ម។",
    },
  },
  {
    title: "Professionalism",
    description:
      "We value quality, responsibility, transparency, and professional communication in every project.",
    km: {
      title: "វិជ្ជាជីវៈ",
      description:
        "យើងឱ្យតម្លៃលើគុណភាព ការទទួលខុសត្រូវ តម្លាភាព និងការទំនាក់ទំនងប្រកបដោយវិជ្ជាជីវៈ ក្នុងគ្រប់គម្រោង។",
    },
  },
  {
    title: "Innovation",
    description:
      "We continuously explore new digital technologies, tools, and approaches to improve the way businesses work and grow.",
    km: {
      title: "នវានុវត្តន៍",
      description:
        "យើងតែងតែស្វែងរកបច្ចេកវិទ្យា ឧបករណ៍ និងវិធីសាស្ត្រឌីជីថលថ្មីៗ ដើម្បីកែលម្អរបៀបដែលអាជីវកម្មដំណើរការ និងរីកចម្រើន។",
    },
  },
  {
    title: "Partnership",
    description:
      "We believe strong results come from understanding our clients and working together as long-term partners.",
    km: {
      title: "ភាពជាដៃគូ",
      description:
        "យើងជឿថា លទ្ធផលល្អកើតចេញពីការយល់ដឹងពីអតិថិជន និងការធ្វើការរួមគ្នាជាដៃគូរយៈពេលវែង។",
    },
  },
];

export const mission =
  "To provide reliable, creative, and results-focused digital services that help businesses reach the right audience, communicate their value, and build sustainable digital growth.";

export const missionKm =
  "ផ្តល់សេវាកម្មឌីជីថលដែលអាចទុកចិត្តបាន ប្រកបដោយភាពច្នៃប្រឌិត និងផ្តោតលើលទ្ធផល ដើម្បីជួយអាជីវកម្មឱ្យឈានដល់អតិថិជនគោលដៅត្រឹមត្រូវ បង្ហាញពីតម្លៃរបស់ខ្លួន និងកសាងកំណើនឌីជីថលប្រកបដោយចីរភាព។";

export const visionKm =
  "ក្លាយជាដៃគូឌីជីថលដែលអាជីវកម្មទុកចិត្ត ដោយជួយពួកគេឱ្យរីកចម្រើន តាមរយៈការផ្សាយពាណិជ្ជកម្មប្រកបដោយប្រសិទ្ធភាព ការទំនាក់ទំនងប្រកបដោយភាពច្នៃប្រឌិត និងដំណោះស្រាយឌីជីថលជាក់ស្តែង។";

export const vision =
  "To become a trusted digital partner for businesses, helping them grow through effective advertising, creative communication, and practical digital solutions.";
