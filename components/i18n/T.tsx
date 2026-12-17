/**
 * Bilingual text. Renders both languages; CSS shows the active one.
 * Works in server and client components (no hooks).
 *
 *   <T en="Get a quote" km="ស្នើសុំតម្លៃ" />
 *
 * If `km` is missing, only the English text is rendered.
 * Use as="div" when the content contains block elements.
 */
/**
 * Khmer has no spaces between words; the browser may break a line inside a
 * compound word. Wrapping each space-separated phrase lets headings keep
 * phrases together (see `.kp` in globals.css). Body text wraps normally.
 */
function phrases(km: React.ReactNode): React.ReactNode {
  if (typeof km !== "string" || !km.includes(" ")) return km;
  return km.split(/( +)/).map((part, i) =>
    part.trim() ? (
      <span key={i} className="kp">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function T({
  en,
  km,
  as: Tag = "span",
}: {
  en: React.ReactNode;
  km?: React.ReactNode;
  as?: "span" | "div";
}) {
  if (km === undefined || km === null || km === "") return <>{en}</>;
  return (
    <>
      <Tag data-l="en">{en}</Tag>
      <Tag data-l="km" lang="km">
        {phrases(km)}
      </Tag>
    </>
  );
}
