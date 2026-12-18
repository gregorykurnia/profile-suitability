import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SummaryPreview from "@/components/document/SummaryPreview";
import OfflineBar from "@/components/shell/OfflineBar";
import { boardQueryString, boardResults, parseBoardQuery, queryContext } from "@/lib/boardQuery";
import { mockReports, reportRoles } from "@/lib/reportMock";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Summary PDF – PT Example hiring assessments" };

const MAX_SAMPLES = 2;

function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// The summary PDF of whoever the board shows (its search, filters and order), with up to two sample reports
// picked at random. The picks go in the URL (?samples=ref,ref or none), so a reload or a shared link keeps them;
// ?pick=n picks n afresh, preferring candidates not in ?not=.
export default async function SummaryPage({ searchParams }: PageProps<"/summary">) {
  const params = await searchParams;
  const one = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };
  const query = parseBoardQuery(params, reportRoles);
  const results = boardResults(mockReports, query);
  const board = boardQueryString(query);
  const at = (samples: string) => `/summary${board ? `${board}&` : "?"}samples=${samples}`;

  const asked = one("samples");
  if (asked === undefined) {
    const wanted = Math.min(MAX_SAMPLES, Math.max(0, Number(one("pick") ?? MAX_SAMPLES) || 0));
    const not = new Set((one("not") ?? "").split(","));
    const picks = [
      ...shuffled(results.filter((r) => !not.has(r.candidateId))),
      ...shuffled(results.filter((r) => not.has(r.candidateId))),
    ].slice(0, wanted);
    redirect(at(picks.map((r) => encodeURIComponent(r.candidateId)).join(",") || "none"));
  }

  const refs = asked === "none" ? [] : asked.split(",");
  const samples = results.filter((r) => refs.includes(r.candidateId)).slice(0, MAX_SAMPLES);
  const pickHref = (n: number, avoid: string[] = []) =>
    `/summary${board ? `${board}&` : "?"}pick=${n}${avoid.length ? `&not=${avoid.map(encodeURIComponent).join(",")}` : ""}`;
  const counts = [0, 1, 2].filter((n) => n <= results.length);
  const produced = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
  const context = { ...queryContext(query, reportRoles), produced };
  const candidates = results.map(({ candidateId, candidateName, positionApplied, suitabilityScore, assessmentDate }) => ({
    candidateId,
    candidateName,
    positionApplied,
    suitabilityScore,
    assessmentDate,
  }));

  return (
    <>
      <OfflineBar />
      {results.length === 0 ? (
        <main id="content" className="mx-auto max-w-(--max) flex-1 px-(--gutter) pt-10 pb-20">
          <h1 className="text-(length:--t-h2) font-[750] [font-stretch:var(--wide)]">No candidates to summarise</h1>
          <p className="mt-2 text-ink-2">Widen the board&apos;s search or filters, then make the summary again.</p>
        </main>
      ) : (
        <SummaryPreview
          candidates={candidates}
          samples={samples}
          context={context}
          fileName={`Candidate summary - PT Example - ${formatDate(produced)}`}
          backHref={`/${board}`}
          sampleLinks={{
            count: counts,
            hrefFor: Object.fromEntries(counts.map((n) => [n, n === samples.length ? at(asked) : pickHref(n)])),
            others: samples.length && results.length > samples.length ? pickHref(samples.length, refs) : null,
          }}
        />
      )}
    </>
  );
}
