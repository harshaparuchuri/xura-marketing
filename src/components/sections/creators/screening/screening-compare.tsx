import { SectionHead } from "@/components/sections/creators/screening/section-head";
import { COMPARISON } from "@/data/pulse-creators";

/** Pulse next to what creators use today. A real table; scrolls sideways on phones. */
export const ScreeningCompare = () => (
  <section
    aria-labelledby="sr-compare"
    className="mx-auto w-full max-w-6xl px-6 py-20"
  >
    <SectionHead id="sr-compare" title={COMPARISON.heading} />
    <div className="overflow-x-auto rounded-2xl border border-sr-card-edge">
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <thead>
          <tr className="bg-sr-card text-sm text-sr-dim">
            <th scope="col" className="p-4 font-semibold">
              <span className="sr-only">Option</span>
            </th>
            {COMPARISON.columns.map((c) => (
              <th key={c} scope="col" className="p-4 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON.rows.map((r) => (
            <tr
              key={r.name}
              className={`border-t border-sr-card-edge ${r.highlight ? "bg-sr-screen" : ""}`}
            >
              <th
                scope="row"
                className={`p-4 font-bold ${r.highlight ? "text-sr-hot" : ""}`}
              >
                {r.name}
              </th>
              {r.cells.map((c, i) => (
                <td
                  key={COMPARISON.columns[i]}
                  className={`p-4 ${r.highlight ? "text-sr-ink" : "text-sr-dim"}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
