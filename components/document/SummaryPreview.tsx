"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { BackIcon, SaveIcon } from "@/components/shell/icons";
import { showToast } from "@/components/shell/Toasts";
import type { BoardCandidate } from "@/lib/boardQuery";
import type { SuitabilityReport } from "@/lib/types";
import { A4Document, reportPart } from "./ReportDocument";
import { summaryPart, type SummaryContext } from "./summaryBlocks";
import { PDF_FAILED, useSavePdf } from "./useSavePdf";

// The summary PDF on screen: the summary's pages, then the sample reports, as one file. The bar saves it; the row
// under it chooses how many sample reports go in and picks others at random.
export default function SummaryPreview({
  candidates,
  samples,
  context,
  fileName,
  backHref,
  sampleLinks,
}: {
  candidates: BoardCandidate[];
  samples: SuitabilityReport[];
  context: SummaryContext;
  fileName: string;
  backHref: string;
  sampleLinks: { count: number[]; others: string | null; hrefFor: Record<number, string> };
}) {
  const { state, save } = useSavePdf(fileName);
  const parts = useMemo(
    () => [summaryPart(candidates, context, samples), ...samples.map(reportPart)],
    [candidates, context, samples],
  );

  useEffect(() => {
    if (state === "failed") showToast(PDF_FAILED);
  }, [state]);

  return (
    <>
      <div className="on-dark sticky top-0 z-10 flex min-h-[60px] items-center gap-3 bg-ink py-2 pr-(--gutter) pl-[calc(var(--gutter)-6px)] text-white min-[760px]:gap-5">
        <Link
          href={backHref}
          className="inline-flex min-h-(--tap) flex-none items-center gap-1 text-sm font-[650] hover:underline hover:underline-offset-4"
        >
          <BackIcon className="size-[18px] flex-none" />
          Back to the board
        </Link>
        <p className="hidden min-w-0 truncate text-(length:--t-sm) text-[#DCE3EC] min-[760px]:block">
          <bdi>{fileName}</bdi>.pdf
        </p>
        <button
          type="button"
          onClick={save}
          aria-disabled={state === "saving" || undefined}
          aria-busy={state === "saving" || undefined}
          className="btn ml-auto flex-none border-white bg-white text-ink hover:bg-shade"
        >
          {state === "saving" ? <span aria-hidden="true" className="spin" /> : <SaveIcon />}
          {state === "saving" ? "Saving PDF…" : state === "failed" ? "Try again" : "Save PDF"}
        </button>
      </div>
      <main id="content" aria-label="Summary PDF preview" className="flex-1 bg-canvas px-4 pt-5 pb-16">
        <h1 className="sr">Summary PDF preview</h1>
        <div className="mx-auto mb-5 flex max-w-[210mm] flex-wrap items-center gap-x-4 gap-y-2 text-(length:--t-sm) text-ink-2">
          <span id="samples-label">Sample reports</span>
          <div role="group" aria-labelledby="samples-label" className="inline-flex rounded-full bg-shade p-1">
            {sampleLinks.count.map((n) => (
              <Link
                key={n}
                href={sampleLinks.hrefFor[n]}
                replace
                scroll={false}
                aria-current={samples.length === n || undefined}
                className="relative flex h-[34px] items-center rounded-full px-4 text-sm font-semibold text-ink-2 aria-[current]:bg-paper aria-[current]:text-ink aria-[current]:shadow-seg"
              >
                {n === 0 ? "None" : n}
              </Link>
            ))}
          </div>
          {sampleLinks.others && (
            <Link href={sampleLinks.others} replace scroll={false} className="text-btn text-ink">
              Pick others at random
            </Link>
          )}
        </div>
        <A4Document parts={parts} mode="onscreen" />
      </main>
    </>
  );
}
