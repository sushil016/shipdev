import { notFound } from "next/navigation";
import { address, email } from "../../contact";
import { Arrow } from "../../icons";
import { documents, groups } from "../documents";
import { PrintButton } from "./print-button";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return documents.map(({ slug }) => ({ slug }));
}

async function getDraft({ params }: Props) {
  const { slug } = await params;
  return documents.find(doc => doc.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const doc = await getDraft(props);
  return { title: doc.title + " — ShipDev Studio", description: doc.summary };
}

export default async function DocumentPage(props: Props) {
  const doc = await getDraft(props);
  return <article>
    <a className="trust-back" href={"/trust#" + doc.group}>← Trust &amp; legal</a>
    <header className="trust-intro">
      <p className="eyebrow">ShipDev Studio · {groups[doc.group]}</p>
      <h1>{doc.title}</h1>
      <p>{doc.summary}</p>
      <p className="trust-note">Draft for review · Not a signed agreement or issued certificate</p>
    </header>
    <div className="trust-reading">
      <aside>
        <nav aria-label="On this page">
          {doc.sections.map(([heading], index) => <a key={heading} href={"#part-" + index}>{heading}</a>)}
        </nav>
        <PrintButton />
      </aside>
      <div>
        {doc.sections.map(([heading, body], index) => (
          <section key={heading} id={"part-" + index}><h2>{heading}</h2><p>{body}</p></section>
        ))}
        <a className="button" href={email + "?subject=" + encodeURIComponent(doc.action)}><span>{doc.action}</span><Arrow /></a>
        <a className="trust-email" href={email}>{address}</a>
      </div>
    </div>
  </article>;
}
