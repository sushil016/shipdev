import { Arrow } from "../icons";
import { email } from "../contact";
import { documents, groups } from "./documents";

export default function Trust() {
  return <>
    <header className="trust-intro">
      <p className="eyebrow">ShipDev Studio</p>
      <h1>Trust &amp; legal</h1>
      <p>Check how we handle your data, review the paperwork before kickoff or plan a move to another provider.</p>
      <p className="trust-note">Review drafts only. Your signed agreement governs your project.</p>
    </header>
    {Object.entries(groups).map(([id, label]) => (
      <section className="trust-group" id={id} key={id}>
        <h2>{label}</h2>
        <div>{documents.filter(doc => doc.group === id).map(doc =>
          <a className="trust-row" key={doc.slug} href={"/trust/" + doc.slug}>
            <div><h3>{doc.title}</h3><p>{doc.summary}</p></div><Arrow />
          </a>
        )}</div>
      </section>
    ))}
    <a className="button" href={email + "?subject=Procurement%20documents"}><span>Request procurement documents</span><Arrow /></a>
  </>;
}
