export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  km?: { title?: string; description?: string };
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the business, audience and goals.",
    km: { title: "ស្វែងយល់", description: "ស្វែងយល់ពីអាជីវកម្ម អតិថិជនគោលដៅ និងគោលបំណង។" },
  },
  {
    number: "02",
    title: "Strategize",
    description: "Build the right digital strategy.",
    km: { title: "រៀបចំយុទ្ធសាស្ត្រ", description: "កសាងយុទ្ធសាស្ត្រឌីជីថលដែលត្រឹមត្រូវ។" },
  },
  {
    number: "03",
    title: "Create",
    description: "Develop creative assets and campaigns.",
    km: { title: "បង្កើត", description: "បង្កើតមាតិកាច្នៃប្រឌិត និងយុទ្ធនាការ។" },
  },
  {
    number: "04",
    title: "Launch",
    description: "Launch campaigns and digital experiences.",
    km: { title: "ដាក់ដំណើរការ", description: "ដាក់ដំណើរការយុទ្ធនាការ និងបទពិសោធន៍ឌីជីថល។" },
  },
  {
    number: "05",
    title: "Optimize",
    description: "Analyze performance and continuously improve.",
    km: { title: "កែលម្អ", description: "វិភាគលទ្ធផល និងកែលម្អជាបន្តបន្ទាប់។" },
  },
];

/** "From Attention to Action" workflow stages. */
export const workflow: { title: string; description: string; km?: { title?: string; description?: string } }[] = [
  { title: "Strategy", description: "Define the audience, the offer and the objective.", km: { title: "យុទ្ធសាស្ត្រ", description: "កំណត់អតិថិជនគោលដៅ ការផ្តល់ជូន និងគោលបំណង។" } },
  { title: "Creative", description: "Produce content built to earn attention.", km: { title: "ច្នៃប្រឌិត", description: "ផលិតមាតិកាដែលទាក់ទាញការចាប់អារម្មណ៍។" } },
  { title: "Advertising", description: "Put the message in front of the right people.", km: { title: "ផ្សាយពាណិជ្ជកម្ម", description: "បង្ហាញសារទៅកាន់មនុស្សដែលត្រឹមត្រូវ។" } },
  { title: "Optimization", description: "Test, learn and improve what performs.", km: { title: "កែលម្អ", description: "សាកល្បង រៀនសូត្រ និងកែលម្អអ្វីដែលមានប្រសិទ្ធភាព។" } },
  { title: "Growth", description: "Turn attention into measurable business results.", km: { title: "កំណើន", description: "បំប្លែងការចាប់អារម្មណ៍ ទៅជាលទ្ធផលអាជីវកម្មដែលអាចវាស់វែងបាន។" } },
];
