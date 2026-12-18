import { LEVELS, levelName, levelOf, type Level } from "@/lib/levels";
import type { BoardCandidate } from "@/lib/boardQuery";
import { formatDate } from "@/lib/utils";
import { Mark, type Block, type Part } from "./ReportDocument";

// The summary PDF's own pages: who is in it, the level counts, everyone by level, then everyone as one list in
// the board's order. Sample reports, when there are any, follow as parts of their own.

export interface SummaryContext {
  narrowing: string; // "All roles and levels", "Project Manager, Recommended"
  order: string; // "highest score first"
  produced: string; // ISO date
}

function Row({ c, withLevel }: { c: BoardCandidate; withLevel?: boolean }) {
  const level = levelOf(c.suitabilityScore);
  return (
    <div className={withLevel ? "doc-srow list" : "doc-srow"}>
      <span className="doc-sn">
        <bdi>{c.candidateName}</bdi>
        <small>{c.candidateId}</small>
      </span>
      <span>{c.positionApplied}</span>
      {withLevel && (
        <span className="doc-slevel">
          <Mark level={level} />
          {levelName(level)}
        </span>
      )}
      <span className="doc-sdate">{formatDate(c.assessmentDate)}</span>
      <span className="doc-sscore">{c.suitabilityScore}</span>
    </div>
  );
}

export function summaryBlocks(candidates: BoardCandidate[], context: SummaryContext, samples: BoardCandidate[]): Block[] {
  const total = candidates.length;
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0 } as Record<Level, number>;
  for (const c of candidates) counts[levelOf(c.suitabilityScore)]++;
  const good = counts[4] + counts[3];
  const close = counts[2] + counts[1];
  const dates = candidates.map((c) => c.assessmentDate).sort();
  const headline =
    good === total
      ? `All ${total} candidates are recommended`
      : good === 0
        ? `None of the ${total} candidates are recommended`
        : `${good} of ${total} candidates are recommended`;
  const blocks: Block[] = [];

  blocks.push({
    key: "cover",
    node: (
      <header className="doc-cover">
        <div className="doc-brand">
          {/* A plain image: Save PDF copies it from the page. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" />
          <b>PT Example</b>
          <span>Candidate summary</span>
        </div>
        <p className="doc-name">Candidate summary</p>
        <p className="doc-sub">{context.narrowing}</p>
        <dl className="doc-facts">
          <div>
            <dt>Client company</dt>
            <dd>PT Example</dd>
          </div>
          <div>
            <dt>Candidates</dt>
            <dd>{total}</dd>
          </div>
          <div>
            <dt>Assessed</dt>
            <dd>
              {dates[0] === dates.at(-1)
                ? formatDate(dates[0])
                : `${formatDate(dates[0])} to ${formatDate(dates.at(-1)!)}`}
            </dd>
          </div>
          <div>
            <dt>Summary produced</dt>
            <dd>{formatDate(context.produced)}</dd>
          </div>
          {samples.length > 0 && (
            <div>
              <dt>Full reports after the summary, picked at random</dt>
              <dd>{samples.map((c) => c.candidateName).join(" and ")}</dd>
            </div>
          )}
        </dl>
        <p className="doc-shead">{headline}</p>
        <p className="doc-ssub">
          {close ? `${close} need${close === 1 ? "s" : ""} a closer look.` : "Nobody needs a closer look."}
        </p>
        <div className="doc-counts">
          {LEVELS.map(({ level, name, range }) => (
            <div key={level} className={level > 2 ? "good" : undefined}>
              <p>
                <b>{counts[level]}</b>
                <Mark level={level} />
              </p>
              <span>{name}</span>
              <small>{range}</small>
            </div>
          ))}
        </div>
        <div className="doc-spread">
          {LEVELS.map(({ level }) =>
            counts[level] ? <i key={level} className={level > 2 ? "good" : undefined} style={{ flex: counts[level] }} /> : null,
          )}
        </div>
        <p className="doc-demo">Simulated demo data, not real assessment results. Scores run from 0 to 100.</p>
      </header>
    ),
  });

  // By level: best fit first; within a level, the board's order. Each level's heading travels with its first row.
  LEVELS.forEach(({ level, name, range }, li) => {
    const inLevel = candidates.filter((c) => levelOf(c.suitabilityScore) === level);
    const heading = (
      <h3 className="doc-lvl">
        <Mark level={level} />
        {name}
        <small>{range}</small>
        <em>{inLevel.length}</em>
      </h3>
    );
    const first = inLevel.length ? <Row c={inLevel[0]} /> : <p className="doc-none">None at this level</p>;
    const group = (
      <div className="doc-lgroup">
        {heading}
        {first}
      </div>
    );
    blocks.push({
      key: `level-${level}`,
      node:
        li === 0 ? (
          <section className="doc-sec lists">
            <h2 className="doc-h2">By level</h2>
            <p className="doc-cap">Each candidate&apos;s suitability score out of 100 sets their level.</p>
            {group}
          </section>
        ) : (
          group
        ),
    });
    inLevel.slice(1).forEach((c) => blocks.push({ key: `level-${level}-${c.candidateId}`, node: <Row c={c} /> }));
  });

  candidates.forEach((c, i) => {
    const row = <Row c={c} withLevel />;
    blocks.push({
      key: `list-${c.candidateId}`,
      node:
        i === 0 ? (
          <section className="doc-sec lists">
            <h2 className="doc-h2">List</h2>
            <p className="doc-cap">{`Everyone in one list, ${context.order}.`}</p>
            <div className="doc-srow list doc-shd">
              <span>Candidate</span>
              <span>Role</span>
              <span>Level</span>
              <span>Assessed</span>
              <span className="doc-sscore">Score</span>
            </div>
            {row}
          </section>
        ) : (
          row
        ),
    });
  });

  return blocks;
}

export function summaryPart(candidates: BoardCandidate[], context: SummaryContext, samples: BoardCandidate[]): Part {
  return {
    key: "summary",
    blocks: summaryBlocks(candidates, context, samples),
    head: <span>Candidate summary, {context.narrowing}</span>,
  };
}
