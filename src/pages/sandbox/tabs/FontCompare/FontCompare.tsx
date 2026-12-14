import styles from "./FontCompare.module.css";
import { useState } from "react";
import { RiArrowDownSLine, RiBold, RiItalic } from "@remixicon/react";

// Placeholder text for the editable cards.
const DEFAULT_HEADING = "Lorem Ipsum";
const DEFAULT_BODY =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

// Opening of Dracula by Bram Stoker (1897, public domain). Shown in fixed cards.
const STATIC_SAMPLE = {
  source: "Dracula, Bram Stoker",
  chapter: "CHAPTER I",
  heading: "Jonathan Harker’s Journal",
  note: "(Kept in shorthand.)",
  dateline: "3 May. Bistritz.",
  body:
    "—Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late. " +
    "Buda-Pesth seems a wonderful place, from the glimpse which I got of it from the train and the little I could walk through the streets. " +
    "I feared to go very far from the station, as we had arrived late and would start as near the correct time as possible. " +
    "The impression I had was that we were leaving the West and entering the East; the most western of splendid bridges over the Danube, which is here of noble width and depth, took us among the traditions of Turkish rule.",
};

interface Pair {
  heading: string;
  body: string;
}

type Role = keyof Pair;

interface RoleStyle {
  size: number;
  bold: boolean;
  italic: boolean;
}

const ROLES: { role: Role; label: string; min: number; max: number }[] = [
  { role: "heading", label: "Heading", min: 16, max: 72 },
  { role: "body", label: "Body", min: 12, max: 28 },
];

interface Font {
  family: string;
  /** Generic family used if the font fails to load. Defaults to serif. */
  fallback?: "serif" | "sans-serif";
  /** System fonts can't be bundled, so check whether this computer has them. */
  system?: boolean;
}

// Sorted by name so the dropdowns stay alphabetical as fonts are added.
const FONTS: Font[] = (
  [
    { family: "Baskerville", system: true },
    { family: "Libre Baskerville" },
    { family: "Libre Franklin", fallback: "sans-serif" },
    { family: "Literata" },
    { family: "IBM Plex Sans" },
    { family: "Special Elite" },
  ] satisfies Font[]
).sort((a, b) => a.family.localeCompare(b.family));

// A font is installed if text set in it measures differently from the fallback
// it would otherwise get. Two fallbacks avoid a false negative if it matches one.
function isInstalled(family: string): boolean {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return true;
  const sample = "mmmmmmmmmmlliWW@#0";
  return ["monospace", "sans-serif"].some((fallback) => {
    ctx.font = `72px ${fallback}`;
    const base = ctx.measureText(sample).width;
    ctx.font = `72px "${family}", ${fallback}`;
    return ctx.measureText(sample).width !== base;
  });
}

const missing = new Set(
  FONTS.filter((f) => f.system && !isInstalled(f.family)).map((f) => f.family),
);

export default function FontCompare() {
  const [pairs, setPairs] = useState<Pair[]>([
    { heading: "Libre Baskerville", body: "Literata" },
    { heading: "Libre Baskerville", body: "Libre Franklin" },
  ]);
  const [headingText, setHeadingText] = useState(DEFAULT_HEADING);
  const [bodyText, setBodyText] = useState(DEFAULT_BODY);
  const [styleFor, setStyleFor] = useState<Record<Role, RoleStyle>>({
    heading: { size: 32, bold: false, italic: false },
    body: { size: 16, bold: false, italic: false },
  });

  const updateStyle = (role: Role, change: Partial<RoleStyle>) =>
    setStyleFor((prev) => ({ ...prev, [role]: { ...prev[role], ...change } }));

  const updatePair = (index: number, role: Role, family: string) =>
    setPairs((prev) =>
      prev.map((pair, i) => (i === index ? { ...pair, [role]: family } : pair)),
    );

  const textStyle = (family: string, role: Role) => ({
    fontFamily: `"${family}", ${FONTS.find((f) => f.family === family)?.fallback ?? "serif"}`,
    fontSize: styleFor[role].size,
    fontWeight: styleFor[role].bold ? 700 : 400,
    fontStyle: styleFor[role].italic ? "italic" : "normal",
  });

  const preview = (pair: Pair, heading: string, body: string) => (
    <div className={styles.preview}>
      <p
        className={styles.previewHeading}
        style={textStyle(pair.heading, "heading")}
      >
        {heading}
      </p>
      <p className={styles.previewBody} style={textStyle(pair.body, "body")}>
        {body}
      </p>
    </div>
  );

  // Book-style layout: chapter label, title, italic note, italic dateline.
  // Follows the chosen fonts and sizes, but keeps its own fixed bold/italic
  // so the bold and italic toggles don't change it.
  const staticPreview = (pair: Pair) => {
    const heading = {
      ...textStyle(pair.heading, "heading"),
      fontWeight: 400,
      fontStyle: "normal",
    };
    const body = {
      ...textStyle(pair.body, "body"),
      fontWeight: 400,
      fontStyle: "normal",
    };
    return (
      <div className={styles.preview}>
        <p
          className={styles.chapterLabel}
          style={{ ...heading, fontSize: styleFor.body.size }}
        >
          {STATIC_SAMPLE.chapter}
        </p>
        <p className={styles.previewHeading} style={heading}>
          {STATIC_SAMPLE.heading}
        </p>
        <p className={styles.previewBody} style={body}>
          <em>{STATIC_SAMPLE.note}</em>
        </p>
        <p className={styles.previewBody} style={body}>
          <em>{STATIC_SAMPLE.dateline}</em>
          {STATIC_SAMPLE.body}
        </p>
      </div>
    );
  };

  return (
    <section className={styles.tool}>
      <div className={styles.controls}>
        <div className={styles.textFields}>
          <div>
            <label htmlFor="sample-heading" className={styles.label}>
              Heading text
            </label>
            <input
              id="sample-heading"
              value={headingText}
              onChange={(e) => setHeadingText(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="sample-body" className={styles.label}>
              Body text
            </label>
            <textarea
              id="sample-body"
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <div className={styles.settings}>
          {ROLES.map(({ role, label, min, max }) => {
            const style = styleFor[role];
            return (
              <div
                key={role}
                className={styles.roleSettings}
                role="group"
                aria-label={`${label} style`}
              >
                <label className={styles.sizeField}>
                  <span className={styles.label}>
                    {label} size <output>{style.size}px</output>
                  </span>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    value={style.size}
                    onChange={(e) =>
                      updateStyle(role, { size: Number(e.target.value) })
                    }
                  />
                </label>
                <div className={styles.styleToggles}>
                  <button
                    type="button"
                    className={styles.iconToggle}
                    aria-pressed={style.bold}
                    onClick={() => updateStyle(role, { bold: !style.bold })}
                    title={`${label} bold`}
                  >
                    <RiBold size={18} aria-hidden="true" />
                    <span className={styles.srOnly}>{label} bold</span>
                  </button>
                  <button
                    type="button"
                    className={styles.iconToggle}
                    aria-pressed={style.italic}
                    onClick={() => updateStyle(role, { italic: !style.italic })}
                    title={`${label} italic`}
                  >
                    <RiItalic size={18} aria-hidden="true" />
                    <span className={styles.srOnly}>{label} italic</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.grid}>
        {pairs.map((pair, index) => {
          const side = index === 0 ? "Left" : "Right";
          const missingHere = [...new Set([pair.heading, pair.body])].filter(
            (f) => missing.has(f),
          );
          return (
            <div key={side} className={styles.card}>
              <div className={styles.cardHeader}>
                {ROLES.map(({ role, label }) => (
                  <div key={role} className={styles.selectField}>
                    <label
                      htmlFor={`font-${side}-${role}`}
                      className={styles.label}
                    >
                      {label}
                    </label>
                    <div className={styles.selectWrap}>
                      <select
                        id={`font-${side}-${role}`}
                        className={styles.select}
                        value={pair[role]}
                        onChange={(e) =>
                          updatePair(index, role, e.target.value)
                        }
                      >
                        {FONTS.map((f) => (
                          <option key={f.family} value={f.family}>
                            {f.family}
                          </option>
                        ))}
                      </select>
                      <RiArrowDownSLine
                        className={styles.chevron}
                        size={18}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                ))}
                {missingHere.length > 0 && (
                  <span className={styles.note} data-missing="true">
                    {missingHere.join(" and ")} is not installed on this
                    computer, showing a fallback
                  </span>
                )}
              </div>
              {preview(
                pair,
                headingText || "Heading",
                bodyText || "Type some body text above.",
              )}
            </div>
          );
        })}
      </div>

      {/* Same pairs and styles as above, with a fixed second sample. */}
      <div className={`${styles.grid} ${styles.staticGrid}`}>
        {pairs.map((pair, index) => (
          <div key={index} className={styles.card}>
            <p className={styles.staticCaption}>
              {STATIC_SAMPLE.source} ·{" "}
              {pair.heading === pair.body
                ? pair.heading
                : `${pair.heading} + ${pair.body}`}
            </p>
            {staticPreview(pair)}
          </div>
        ))}
      </div>
    </section>
  );
}
