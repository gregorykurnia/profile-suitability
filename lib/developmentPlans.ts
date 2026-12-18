import type { DevelopmentPlan } from "./types";

// Authored development plans, one per candidate, checked by lib/developmentPlan.ts. Simulated demo data.

export const developmentPlanFixtures: Record<string, DevelopmentPlan> = {
  "DEUS-2026-09611": {
    kind: "focus",
    areas: [
      {
        competencyId: "stakeholder-management",
        priority: "Start now",
        aim: "Departments are consulted early, understand what each decision asks of them, and back the project.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before the next change goes to a department likely to resist, meet its head one to one to hear their concerns, then show how the plan answers them.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior project manager known for cross-department work brings them into a steering meeting, then talks through how each objection was handled.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An in-house workshop on influencing without authority, with practice cases drawn from purchasing, finance and regional branch disputes.",
          },
        ],
        progress: "Department heads raise concerns in early meetings rather than at sign-off, and fewer decisions are sent back for another round.",
      },
      {
        competencyId: "leading-through-change-pressure",
        priority: "Start now",
        aim: "Changes are explained so people see the reason, and the team stays settled when dates or scope move.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before the next process change goes live, visit a regional branch it affects, explain it to users in person, and bring their worries back into the rollout.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "After each high-pressure stretch, the manager holds a short debrief on what they told the team, what they held back and what they would say differently.",
          },
          {
            kind: "Coaching",
            lead: "HR",
            text: "HR pairs them with a mentor who has led a system go-live, to talk through how to read the team's mood and when to slow the pace of change.",
          },
        ],
        progress: "Users ask fewer repeated questions after a change is announced, and the team keeps working steadily in the week a deadline moves.",
      },
      {
        competencyId: "risk-issue-management",
        priority: "Next",
        aim: "Small warning signs are linked to the key dates early, with a fallback ready before a problem lands.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Build on their careful dependency mapping by noting beside each milestone what could stop it, and update that note as the plan moves.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "Project management certification preparation, applying the risk and issue material to a live project as they go.",
          },
        ],
        progress: "Updates to the sponsor name the main risks with a fallback for each, instead of reporting delays after they happen.",
      },
    ],
  },
  "DEUS-2026-09612": {
    kind: "stretch",
    areas: [
      {
        competencyId: "consultative-selling-negotiation",
        priority: "Start now",
        aim: "Formal tenders and multi-site deals are won with the same value-led approach that works with single buyers.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Lead the response to the next formal tender, from reading the terms of reference to presenting the commercial offer to the buying panel.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior colleague who has handled large group accounts reviews their tender plan and sits in on the debrief, focusing on decisions made by several buyers.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "Advanced negotiation training on procurement-led deals with several decision-makers across sites.",
          },
        ],
        progress: "Tender submissions go out complete and on time, and multi-site proposals hold their margin through the procurement stage.",
      },
      {
        competencyId: "prospecting-pipeline-building",
        priority: "Next",
        aim: "Their way of opening doors through referrals and networks becomes something the whole team can use.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Run a short monthly session with newer colleagues on how they win referrals and book first meetings, using their own recent deals as cases.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The manager protects time in their week for this sharing and counts it in their objectives, so it is not squeezed out by their own target.",
          },
        ],
        progress: "Newer colleagues begin booking first meetings through referrals and credit the approach in pipeline reviews.",
      },
    ],
  },
  "DEUS-2026-09613": {
    kind: "focus",
    areas: [
      {
        competencyId: "collaborative-delivery",
        priority: "Start now",
        aim: "Teammates and product managers know where their work stands, and their technical depth lifts the whole team.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Run a short knowledge-sharing session on a tool or technique they have picked up, then offer to pair with whoever uses it first.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The team lead adds them to the review rota for teammates' code, so part of each week goes on other people's work.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior engineer who works well across teams reviews one cross-team handoff with them each sprint, looking at what could have been shared sooner.",
          },
        ],
        progress: "Teammates come to them for help and reviews, and testers and product managers are no longer surprised late in the sprint.",
      },
      {
        competencyId: "planning-estimation",
        priority: "Next",
        aim: "Estimates allow for testing and other teams' work, so commitments hold and any slip is raised early.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before committing to a task that needs another team, contact that team to agree when their part will be ready, and record the date on the ticket.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An e-learning module on agile estimation and planning techniques, applied straight away to their next sprint's tasks.",
          },
        ],
        progress: "More of their tasks finish within the sprint, and any delay is flagged midway rather than on the last day.",
      },
    ],
  },
  "DEUS-2026-09614": {
    kind: "focus",
    areas: [
      {
        competencyId: "business-partnering",
        priority: "Start now",
        aim: "Budget holders understand their figures, come to them early, and use their advice in decisions.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "After a few joint meetings, run the monthly budget conversation with one department on their own and agree with its head what the report should answer.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The manager introduces them by name to the budget holders they support, so departments bring questions to them directly before month-end.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "A business acumen workshop for finance staff on how each department earns and spends, so their advice links the figures to the work.",
          },
        ],
        progress: "Department heads contact them before month-end with questions or early warnings, rather than only sending formal requests.",
      },
    ],
  },
  "DEUS-2026-09615": {
    kind: "focus",
    areas: [
      {
        competencyId: "composure-under-customer-pressure",
        priority: "Start now",
        aim: "Their usual warmth and precision hold through the angriest contacts and the longest peaks.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Note after each very difficult contact what helped them stay steady, and go through the pattern with the team leader before the Lebaran peak.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The team leader shares queue forecasts for disruptions and the weeks before Lebaran, so they know when the hardest days are coming and can prepare.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior officer known for staying steady in disruptions listens to a few hard calls with them and shares the phrases and pauses that help.",
          },
        ],
        progress: "Quality checks on calls from peak days show the same care and accuracy as their calls on ordinary days.",
      },
    ],
  },
  "DEUS-2026-09616": {
    kind: "focus",
    areas: [
      {
        competencyId: "complaint-resolution-escalation",
        priority: "Start now",
        aim: "Complaints are settled by fixing the real problem, using judgement where the standard remedy does not fit.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Use their precise case records to trace repeat complaints from business customers to the cause, and propose one fix to the team leader each month.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior officer listens in while they handle complaints outside the standard remedies, then talks through what other options were open.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An in-house workshop on complaint handling and service recovery, built around real cases from the chat and phone queues.",
          },
        ],
        progress: "Fewer of their complaints are escalated without a proposed fix, and fewer customers come back with the same problem.",
      },
      {
        competencyId: "composure-under-customer-pressure",
        priority: "Next",
        aim: "They stay calm and keep pace when the queue grows or a customer is angry, without losing accuracy.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "After each peak day, note the moment the pressure was highest and what they did next, and choose one thing to try differently next time.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior officer known for staying calm sits beside them on a peak day, steps in only when asked, and talks it through at the end of the shift.",
          },
        ],
        progress: "On month-end and disruption days, their handling time and accuracy stay close to their usual level.",
      },
    ],
  },
  "DEUS-2026-09617": {
    kind: "focus",
    areas: [
      {
        competencyId: "consultative-selling-negotiation",
        priority: "Start now",
        aim: "Proposals are shaped around each client's business, and price talks rest on value before any discount.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before quoting on the next few mid-sized deals, write a one-page note on the client's problem and what the offer is worth to them, and lead with it.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "The sales manager sits in on a few client meetings purely to observe, then gives feedback on the moment price came up and what could have been asked.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "Value-based selling and negotiation training, then one technique from it tried in a live deal and reported back to the sales manager.",
          },
        ],
        progress: "More of their quotations go out at the standard price, and any discount request comes with a reason tied to the client.",
      },
      {
        competencyId: "market-competitor-insight",
        priority: "Next",
        aim: "They compare PT Example with rivals confidently and turn field news into sales ideas.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Pick one industry from their own pipeline, such as distribution or manufacturing, and build a short brief on its buyers and the main rivals there.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A product or marketing colleague takes them on a visit to a client in that industry, then compares notes on what the client weighed against rivals.",
          },
        ],
        progress: "Client comparisons no longer catch them out, and they bring competitor or industry news to the team unprompted.",
      },
    ],
  },
  "DEUS-2026-09618": {
    kind: "focus",
    areas: [
      {
        competencyId: "leadership-potential",
        priority: "Start now",
        aim: "They step forward to organise a group, give clear direction, and help others stay steady near a deadline.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Act as buddy to a trainee who is newer to the programme, helping them find their own way rather than doing the work for them.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "When a deadline tightens on a group task they lead, the supervisor holds back from stepping in, so they practise steadying the group themselves.",
          },
        ],
        progress: "Peers start turning to them to organise group work, and they share tasks out instead of keeping the hardest ones.",
      },
    ],
  },
  "DEUS-2026-09619": {
    kind: "focus",
    areas: [
      {
        competencyId: "planning-scheduling",
        priority: "Start now",
        aim: "Dates are set once dependencies are checked, and the plan stays current while they lead the people side.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Have each workstream lead confirm their own dates and dependencies before a schedule is shared, then keep the combined plan current in a fixed weekly slot.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior project manager with strong planning habits compares one of their past plans with what actually happened, showing where dates slipped and why.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "Project scheduling training on critical path and dependency mapping, applied to their current project plan.",
          },
        ],
        progress: "Sponsors see fewer date changes once a schedule is shared, and the team always knows what comes next.",
      },
      {
        competencyId: "delivery-ownership",
        priority: "Next",
        aim: "Projects are handed over complete, with every open item owned and users well supported after go-live.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "A few weeks after their next go-live, ask its users what still is not working, and see each open item through to a named owner.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The manager makes a clean handover part of how their projects are judged, alongside pace and team spirit.",
          },
        ],
        progress: "Users raise fewer issues after go-live, and closure reports list no open item without an owner.",
      },
    ],
  },
  "DEUS-2026-09620": {
    kind: "focus",
    areas: [
      {
        competencyId: "analytical-thinking",
        priority: "Start now",
        aim: "Their analyses reach a clear conclusion on what matters most, so their ideas win support on evidence.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Open each analysis with a one-sentence answer and the figure that supports it, then present it to the team and invite challenge.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "An analyst or finance colleague works through one live question with them, showing how to test a first explanation against the rest of the data.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An e-learning module or in-house workshop on spreadsheet data analysis, finished with a short analysis from their current rotation.",
          },
        ],
        progress: "Their reports open with a clear conclusion, and supervisors send fewer back for another round of analysis.",
      },
      {
        competencyId: "commercial-awareness",
        priority: "Next",
        aim: "Their recommendations weigh the effect on cost, revenue and customers, not only price or convenience.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Add a short line to each recommendation on what it does to cost, revenue and customers, and check it with someone in finance before it goes out.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The programme manager builds their next project around a cost or revenue result, such as cutting a regional branch's supply spending.",
          },
        ],
        progress: "Their proposals cover cost and revenue effects without prompting, and they mention what competitors are doing.",
      },
    ],
  },
  "DEUS-2026-09621": {
    kind: "focus",
    areas: [
      {
        competencyId: "accurate-case-handling",
        priority: "Start now",
        aim: "Every contact leaves a complete, correctly filed record that the next officer can act on straight away.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before closing each case, reread the note as if they were the next officer, and add whatever that person would need to act.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior officer goes through a few strong case notes and one weak one from the team's records, showing what makes the difference.",
          },
        ],
        progress: "Fewer of their cases are reopened or sent back by other teams for missing details.",
      },
      {
        competencyId: "product-process-knowledge",
        priority: "Start now",
        aim: "Customers get correct, current answers the first time, without being put on hold while they check.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Keep a list of questions they had to check with colleagues, find each answer in the knowledge base, and suggest edits where it was hard to find.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "Complete the product and policy e-learning modules for the services they handle most, and retake each one after a price or policy change.",
          },
        ],
        progress: "They put callers on hold less often to ask colleagues, and fewer of their answers need correcting later.",
      },
      {
        competencyId: "complaint-resolution-escalation",
        priority: "Next",
        aim: "Complaints are settled with a remedy that fits, or passed on with every fact the next person needs.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Use their easy rapport to ask what lies behind each complaint before choosing a remedy, and record the cause in the case note.",
          },
          {
            kind: "Coaching",
            lead: "Manager",
            text: "A senior officer checks their escalation summaries before they go, until each one carries the facts, the customer's request and the promised next step.",
          },
        ],
        progress: "Their escalations are accepted without a call back for details, and fewer remedies have to be reversed.",
      },
    ],
  },
  "DEUS-2026-09622": {
    kind: "foundations",
    note: "The gaps cover most of what this role asks and are too broad for a development plan to close within it. The two foundations here are the ones that would make the biggest difference to any sales-facing work, in this role or another.",
    areas: [
      {
        competencyId: "prospecting-pipeline-building",
        priority: "Start now",
        aim: "New contacts are approached steadily each week, not only when the pipeline runs dry.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Ask existing contacts and customers for introductions on a steady weekly rhythm, and keep a simple record of who was approached and what followed.",
          },
        ],
        progress: "New conversations are started every week, not only when results are due.",
      },
      {
        competencyId: "target-ownership-drive",
        priority: "Next",
        aim: "They know where they stand against their goals at any point and keep going through slow weeks.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Set a monthly goal for their own work, track it each week, and say early when it is slipping and what they will change.",
          },
        ],
        progress: "They can say where they stand against their goal without checking, and raise a shortfall early.",
      },
    ],
    reassess: "If a sales role is considered again, reassess after at least six months of client-facing work, focusing on how steadily they find new business and own their results.",
  },
  "DEUS-2026-09623": {
    kind: "focus",
    areas: [
      {
        competencyId: "accuracy-attention-to-detail",
        priority: "Start now",
        aim: "Entries, amounts and periods are right before they leave their desk, so reviewers find little to correct.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Treat their own errors like a reconciliation: trace each one to its cause every month and change the step that let it through.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The manager agrees a quieter slot for keying batches, away from chat and phone interruptions, during the payday and month-end rush.",
          },
        ],
        progress: "The reviewer's corrections on their entries fall month by month, until sign-off becomes a light check.",
      },
      {
        competencyId: "compliance-control-discipline",
        priority: "Start now",
        aim: "Every payment and claim carries the right approvals and documents, even when the request is urgent.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Before each payment batch goes for approval, check every request against the approval limits themselves and note any that needed chasing.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An in-house internal controls workshop, so they understand why each approval step and supporting document is needed.",
          },
        ],
        progress: "Their files pass internal audit and senior reviews without findings for missing approvals or documents.",
      },
      {
        competencyId: "deadline-close-management",
        priority: "Next",
        aim: "Close and tax filing work starts early and arrives on time and correct, even in the busiest weeks.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "List the inputs that can hold up a close, and agree send-by dates with those colleagues before month-end and the tax filing week.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The supervisor gives them one part of the close to plan and chase, such as accruals, with the usual review before sign-off.",
          },
        ],
        progress: "Their close schedules arrive by the agreed date without corrections, including when close and tax filing share a week.",
      },
    ],
  },
  "DEUS-2026-09624": {
    kind: "focus",
    areas: [
      {
        competencyId: "technical-problem-solving",
        priority: "Start now",
        aim: "Defects are traced to their real cause step by step, with fixes that still hold up later.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "After each defect they fix, write a short note on how they found the cause and what would have found it sooner, and share it with the team.",
          },
          {
            kind: "Course",
            lead: "HR",
            text: "An e-learning course on debugging and profiling tools for the team's stack, practised on closed defects from the backlog.",
          },
        ],
        progress: "Their write-ups name the cause of each defect, and fewer of their fixes need reworking later.",
      },
      {
        competencyId: "code-quality-ownership",
        priority: "Start now",
        aim: "Their changes go out tested, unusual cases included, and behave well once users have them.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Write the tests for unusual cases first on their next few tasks, and ask a tester which cases users tend to hit.",
          },
          {
            kind: "Support",
            lead: "Manager",
            text: "The team lead plans a little slack before each release, so tests are not the first thing dropped when time runs short.",
          },
        ],
        progress: "Fewer of their changes come back from testing or from users with defects.",
      },
    ],
  },
  "DEUS-2026-09625": {
    kind: "foundations",
    note: "The gaps cover most of what the programme asks, from learning quickly to taking the lead, and are too broad for a development plan to close within it. The two foundations here would help in any structured role.",
    areas: [
      {
        competencyId: "initiative-ownership",
        priority: "Start now",
        aim: "They see their own work through to the end and act on the next step without waiting to be told.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "At the end of each task, write down the next step they would take and bring it to whoever set the task before asking what to do.",
          },
        ],
        progress: "They come with a proposed next step rather than a request for instructions.",
      },
      {
        competencyId: "learning-agility",
        priority: "Next",
        aim: "Lessons from feedback stick, so the same correction is not needed twice.",
        actions: [
          {
            kind: "On the job",
            lead: "Candidate",
            text: "Keep a short log of each correction they receive and check it before starting a similar task.",
          },
        ],
        progress: "Errors already pointed out stop coming back in later work.",
      },
    ],
    reassess: "If the programme is considered again, reassess after at least a year in a structured role, looking at how quickly they learn new work and how much they take on unprompted.",
  },
};
