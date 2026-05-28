import Link from "next/link";

const talkingPoints = [
  "Problem: incident knowledge is fragmented across records and docs.",
  "Agent routes questions to fact/data/mixed mode.",
  "Citations and reasoning loop are returned in each answer.",
  "Workflow can forward latest exchange into n8n for automation."
];

const demoChecklist = [
  "Ask a structured question (e.g. high-priority incident count).",
  "Ask an unstructured policy question.",
  "Ask a mixed question and show combined answer.",
  "Click Send to n8n webhook and show automation handoff."
];

export default function DemoPage() {
  return (
    <main className="container">
      <header className="hero">
        <div>
          <h1>Weekly Sync Demo Screen</h1>
          <p>Use this page as a 3-5 minute flow for presentation.</p>
        </div>
        <div className="heroActions">
          <Link className="ghostButton" href="/">
            Back to Chat
          </Link>
        </div>
      </header>

      <section className="statsGrid">
        <article className="card">
          <h3>Demo Story</h3>
          <ul className="list">
            {talkingPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>Live Steps</h3>
          <ol className="list">
            {demoChecklist.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="card">
        <h3>Quick Prompts</h3>
        <div className="promptGrid">
          <code>How many high-priority incidents were handled?</code>
          <code>What is our escalation policy for P1 incidents?</code>
          <code>How many P1 incidents and what recurring root causes do we see?</code>
        </div>
      </section>
    </main>
  );
}
