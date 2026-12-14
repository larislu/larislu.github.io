// Every Google Font the app uses, in one place. To add one, add a line to FONTS
// with the family name as Google Fonts spells it, then use it in CSS like
// `font-family: "Literata", serif`. The browser only downloads a font file the
// first time something renders in it, so unused fonts cost almost nothing.

type Font = {
  family: string;
  /** Weights to load. Defaults to [400, 700]. */
  weights?: number[];
  /** Also load the italic of each weight. Defaults to true. */
  italic?: boolean;
};

const FONTS: Font[] = [
  { family: "Libre Baskerville" }, // site headings
  { family: "Libre Franklin", weights: [400, 600, 700] }, // site body text
  { family: "Literata" }, // sandbox Font Compare
  { family: "IBM Plex Sans" },
  { family: "Special Elite" },
];

// Turns a font into Google's format, e.g. "Literata:ital,wght@0,400;0,700;1,400;1,700".
function toQuery({ family, weights = [400, 700], italic = true }: Font) {
  const sorted = [...weights].sort((a, b) => a - b);
  const name = family.replace(/ /g, "+");
  if (!italic) return `${name}:wght@${sorted.join(";")}`;
  const styles = [0, 1].flatMap((ital) => sorted.map((w) => `${ital},${w}`));
  return `${name}:ital,wght@${styles.join(";")}`;
}

const link = document.createElement("link");
link.rel = "stylesheet";
link.href =
  "https://fonts.googleapis.com/css2?" +
  FONTS.map((f) => `family=${toQuery(f)}`).join("&") +
  "&display=swap";
document.head.appendChild(link);

export {};
