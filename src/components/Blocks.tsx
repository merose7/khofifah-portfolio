import type { Block } from "@/content/docs";
import type { Translate } from "@/lib/i18n";
import { isStatus, StatusBadge } from "./Badges";
import { Diagram } from "./Diagram";
import { Rich } from "./Rich";

/** Made from the English heading, so links to a section work in both languages. */
export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Cells are translated here, after the check for status words and IDs. Leave `t` out when the rows are already translated. */
export function DataTable({ head, rows, caption, t = (s) => s }: { head: string[]; rows: string[][]; caption?: string; t?: Translate }) {
  return (
    <div className="table-wrap" tabIndex={0} role="group" aria-label={caption ? t(caption) : `${t("Table")}: ${head.map(t).join(", ")}`}>
      <table>
        {caption && <caption>{t(caption)}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{t(h)}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} className={/^[A-Z]+-[\dA-Z-]+$/.test(c) ? "nowrap" : undefined}>{isStatus(c) ? <StatusBadge status={c} label={t(c)} /> : <Rich text={t(c)} />}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function One({ b, t }: { b: Block; t: Translate }) {
  if ("h2" in b) return <h2 id={anchor(b.h2)}>{t(b.h2)}</h2>;
  if ("h3" in b) return <h3 id={anchor(b.h3)}>{t(b.h3)}</h3>;
  if ("p" in b) return <p><Rich text={t(b.p)} /></p>;
  if ("ul" in b) return <ul>{b.ul.map((s) => <li key={s}><Rich text={t(s)} /></li>)}</ul>;
  if ("ol" in b) return <ol>{b.ol.map((s) => <li key={s}><Rich text={t(s)} /></li>)}</ol>;
  if ("note" in b) return <div className="note"><p><strong>{t("Note:")}</strong> <Rich text={t(b.note)} /></p></div>;
  if ("code" in b) return <pre tabIndex={0}><code>{b.code}</code></pre>;
  if ("table" in b) return <DataTable {...b.table} t={t} />;
  if ("diagram" in b) return <Diagram id={b.diagram} t={t} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <figure className="shot"><img src={b.img} alt={t(b.alt)} width={1280} height={720} loading="lazy" /><figcaption>{t(b.caption)}</figcaption></figure>;
}

export const Blocks = ({ blocks, t }: { blocks: Block[]; t: Translate }) => blocks.map((b, i) => <One key={i} b={b} t={t} />);
