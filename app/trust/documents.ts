export const groups = {
  policies: "Website & payments",
  contracts: "Client agreements",
  delivery: "Security & handover",
};

type DocumentDraft = {
  slug: string;
  group: keyof typeof groups;
  title: string;
  summary: string;
  action: string;
  sections: [string, string][];
};

export const documents: DocumentDraft[] = [
  {
    slug: "privacy", group: "policies", title: "Privacy notice",
    summary: "What happens when you browse our work or send us a brief.",
    action: "Make a privacy request",
    sections: [
      ["Visiting the site", "Our hosting provider may process your IP address, browser information, requested pages and timestamps to deliver the site and investigate errors or abuse. We serve project previews and fonts locally. Following an external link takes you to a site with its own privacy practices."],
      ["Sending a brief", "Inquiry links open your email app. Nothing in the draft reaches us until you send it. We use your name, contact details, message and attachments to answer questions, prepare a proposal and follow up on the project. Please leave out passwords and customer records."],
      ["Access and retention", "Studio staff handling the inquiry and providers supporting email or hosting may process this information. We propose keeping inquiries only while discussions are active or records are needed for an agreement, accounting or a legal claim. Project data is covered separately by the client agreement."],
      ["Your choices", "Contact us to ask what we hold, correct details, request deletion, withdraw consent where applicable or raise a complaint. Identify the email address used and the request. We may need to verify your identity or explain why a record must be retained."],
    ],
  },
  {
    slug: "cookies", group: "policies", title: "Cookies & local storage",
    summary: "The two preferences this site remembers in your browser.",
    action: "Ask about storage",
    sections: [
      ["Theme preference", "The shipdev-theme entry in local storage remembers light or dark mode. Without a saved choice, the website follows your device setting."],
      ["Cookie preference", "The shipdev-cookie-preference entry stores essential or optional. The website currently loads no optional analytics or advertising cookies, whichever option you select. These settings stay in the browser rather than travelling with every page request."],
      ["Change or remove a choice", "Open Cookie settings in the footer to change the preference. Both entries can remain until you change them or clear site data. Blocking storage may cause the prompt to return on another visit. You can still browse the site."],
    ],
  },
  {
    slug: "terms", group: "policies", title: "Website terms",
    summary: "Use of the site, project examples and the limits of an inquiry.",
    action: "Ask about website terms",
    sections: [
      ["Using the website", "You may browse our work and share links for evaluation. Do not interfere with the service, bypass access restrictions or misrepresent a relationship with the studio or a client."],
      ["Creative work", "The studio and its licensors retain their respective rights in the site. Client names, marks and product images belong to their respective owners. Display in our portfolio does not grant permission to reuse them. Contact us about permissions or any correction."],
      ["Estimates and engagements", "Examples, timelines and service descriptions are illustrative. An email inquiry does not book capacity or create a development contract. The signed agreement and statement of work govern fees, dates, deliverables and support."],
      ["External services and availability", "We may change or remove pages. We cannot control the availability, content or practices of outside services linked here. Nothing in these terms limits rights that applicable law does not allow either party to exclude."],
    ],
  },
  {
    slug: "refunds", group: "policies", title: "Cancellations & refunds",
    summary: "How to pause work, cancel a project or question an invoice.",
    action: "Request a billing review",
    sections: [
      ["Send written notice", "Use the contact in your agreement or email the studio with your project name, invoice reference, requested stop date and whether you want a pause or cancellation. Do not send card details. Contractual notice periods and mandatory consumer rights still apply."],
      ["Before work begins", "We propose returning prepaid amounts for work not started, less any reservation fee or non-recoverable external cost expressly agreed in writing and permitted by law. Ask for an itemised calculation before approving expenses."],
      ["Once delivery starts", "Reconcile approved milestones, time worked, prepaid balances and authorised supplier costs through the agreed stop date. The final statement should identify what is due to either party, the refund method and expected settlement date. Raise disputed items with supporting records."],
      ["Recurring services", "Cancelling maintenance does not automatically stop a domain, hosting plan or other supplier subscription. Record the last support date, renewal owner and handover plan separately so a cancellation does not take the site offline."],
    ],
  },
  {
    slug: "msa", group: "contracts", title: "Master services agreement",
    summary: "Proposed terms for the working relationship across projects.",
    action: "Request a tailored MSA",
    sections: [
      ["Parties and scope", "From [date], [studio legal name and address] and [client legal name and address] will work under signed statements of work. Each statement identifies a project, fees and deliverables. A project-specific exception must name the clause it replaces."],
      ["Delivery and payment", "The studio will perform the agreed services with reasonable care. The client will supply agreed inputs and a decision maker. Invoice [currency, tax treatment and milestones], payable within [period]. Notify [contact] of disputed amounts with reasons and pay undisputed amounts on schedule."],
      ["Changes and acceptance", "Either party may propose a change. Record the impact on fees, scope and delivery dates and obtain both parties’ written approval before new work starts. Use the acceptance criteria and correction process in the statement of work."],
      ["Confidentiality and rights", "Each party will protect the other’s confidential material. Attach the agreed NDA, processing terms and rights schedule. The client retains its existing materials. Third-party assets remain subject to their licences. Portfolio use requires the agreed permission."],
      ["Ending the agreement", "Either party may terminate on [notice] or for a material breach not remedied within [period]. Record amounts due, outstanding work, return of data and access removal. Payment obligations already incurred, confidentiality and granted rights survive as specified in their schedules."],
      ["Risk and disputes", "Agree [warranty and remedies], [liability limits, exclusions and exceptions] and [insurance or indemnities]. Escalate disputes to the named leads before [resolution process]. Specify [governing law and forum], subject to mandatory rights."],
      ["Execution", "Studio: [authorised signatory, title, signature, date]. Client: [authorised signatory, title, signature, date]. Attach the referenced schedules and notice addresses."],
    ],
  },
  {
    slug: "sow", group: "contracts", title: "Statement of work",
    summary: "A project schedule covering deliverables, approvals and costs.",
    action: "Request a scoped proposal",
    sections: [
      ["Project brief", "[Client] and [studio] agree this schedule under [agreement and date]. The goal is [user outcome]. Include [features, platforms and integrations]. Exclude [out-of-scope items]. Name [delivery lead] and [client approver]."],
      ["Milestones", "For each milestone list [deliverable], [preview or file location], [due date], [client inputs and dates], [acceptance test] and [fee]. Identify what changes if an input is late."],
      ["Review", "Within [review period], the approver will accept the delivery in writing or identify unmet tests. The studio will address agreed defects within [correction period] and resubmit. New requirements need a signed change with a revised price and date."],
      ["Commercial terms", "Total [currency and amount], plus [taxes]. Deposit [amount]. Invoice [schedule and due dates]. List approved third-party costs, renewal owners and any spending cap. State the cancellation and refund arrangement."],
      ["Release", "Confirm [launch approver], [rollback plan], [repository and hosting owners], [rights schedule], [handover items] and [support window]. Authorised studio and client representatives: [names, signatures and dates]."],
    ],
  },
  {
    slug: "nda", group: "contracts", title: "Mutual NDA",
    summary: "A confidentiality agreement to review before sharing sensitive details.",
    action: "Request a mutual NDA",
    sections: [
      ["Purpose", "From [date], [studio entity] and [client entity] may exchange private information solely to evaluate or deliver [project]. Either party can disclose or receive information. This covers non-public code, customer information, designs, credentials and business plans reasonably understood to be confidential."],
      ["Handling", "The recipient will use reasonable safeguards, share only with people who need access and are bound by equivalent duties, and notify the discloser promptly of unauthorised use. No intellectual property rights transfer under this agreement."],
      ["Exceptions", "Exclude information demonstrably public without breach, already lawfully held, independently developed or received lawfully without restriction. Where disclosure is legally required, limit it to the required extent and give advance notice when permitted."],
      ["Duration and return", "Specify [disclosure period] and [confidentiality period]. On request or completion, return or delete covered materials, except legally required records or isolated backups kept under the same protection until deletion."],
      ["Agreement", "Governing law and forum: [details]. Notices: [addresses]. Studio and client: [authorised names, signatures and dates]."],
    ],
  },
  {
    slug: "dpa", group: "contracts", title: "Data processing agreement",
    summary: "Instructions for projects that involve customer or employee information.",
    action: "Discuss data processing",
    sections: [
      ["Processing schedule", "Identify [client and studio entities], their roles, [purpose and duration], [people affected], [data fields], [processing locations] and [documented instructions]. The studio will process project data only on those instructions unless law requires otherwise."],
      ["Safeguards", "Agree access roles, confidentiality duties, encryption, logging, backup controls and review frequency in [security schedule]. Record authorised suppliers, their locations, transfer safeguards and the procedure for approving or objecting to changes. Apply equivalent obligations to approved providers."],
      ["Incidents and requests", "Report suspected exposure to [contact] within [agreed timeframe consistent with applicable law]. Include known impact, mitigation and follow-up. Assist with individual requests, impact assessments, compliance evidence and audits under [procedure]."],
      ["At close", "Return or delete data at the client’s direction within [period], document any legal retention exception and specify backup expiry. Identify the main agreement and applicable transfer terms. Both parties: [authorised names, signatures and dates]."],
    ],
  },
  {
    slug: "security", group: "delivery", title: "Security & reporting",
    summary: "Access, release checks and a private route for reporting a concern.",
    action: "Report a security concern",
    sections: [
      ["Access boundaries", "Our delivery model uses client-controlled repositories and cloud accounts. At kickoff, identify who can grant access, which environments each person needs and when permissions expire. Use individual accounts and an agreed secrets manager instead of sharing passwords in briefs."],
      ["Release review", "Define required code reviews, automated checks, test data and release approvals before production. Record who monitors the service, who can roll back a deployment and how incidents are escalated. Ask for project-specific evidence during procurement."],
      ["Report privately", "Email the affected URL, time, observed behaviour and a redacted example. Do not include live credentials or other people’s data. If you suspect exposure, stop interacting with the affected data. This reporting route does not authorise testing of any client system."],
      ["Coordinating a response", "For an active project use the agreed incident channel as well. Identify a contact for our reply and arrange a protected channel for sensitive details. Response and notification deadlines belong in the project agreement."],
    ],
  },
  {
    slug: "ownership", group: "delivery", title: "IP & source code ownership",
    summary: "Separate custom work from existing tools and licensed materials.",
    action: "Request an IP schedule",
    sections: [
      ["Identify the work", "Agreement [reference]. Assignor [rights holder] assigns to [recipient] the specified rights in [deliverables, versions, commit IDs and design files] effective [event and date]. Record the chain of title for staff and contractor contributions."],
      ["Rights schedule", "Specify rights to reproduce, modify, distribute, publish and license each work, the media covered, [territory], [duration], [exercise period], [royalties and other consideration] and [revision or termination terms]. Record rights reserved by law or contract. Repository access alone is not a transfer of copyright."],
      ["Exclusions", "List client materials, pre-existing studio tools, open-source components, fonts, stock assets and third-party subscriptions. Identify the licence and permitted use for each, including rights needed for future maintenance and any renewal costs."],
      ["Sign-off", "Record separate permission for public case studies or logo use. Attach the asset register and licence notices. Assignor and recipient: [authorised signatories, signatures and dates]."],
    ],
  },
  {
    slug: "noc", group: "delivery", title: "Handover & NOC",
    summary: "A transfer checklist and sample No Objection Certificate for changing providers.",
    action: "Request a project NOC",
    sections: [
      ["Request a handover", "An authorised client representative can send the project reference, the assets to move, the recipient, the proposed transfer date and the reason a certificate is needed. Do not send passwords or transfer codes by email."],
      ["Handover checklist", "Confirm the domain registrant, DNS records, hosting account, repositories, design files, database export, backups, deployment notes, licence restrictions and renewal dates. Agree a migration window, rollback plan and outstanding billing or support responsibilities."],
      ["Sample certificate — not issued", "To [recipient], dated [date], reference [number]. [Studio legal entity] has no objection to [client legal entity] transferring management of [specified domains, hosting or project assets] to [new provider] from [date], subject to [agreed conditions]. This statement is limited to those assets. It does not assign copyright, waive outstanding claims or replace registrar authorisation. Signed for [entity] by [authorised name, title and signature]."],
      ["Close access", "Confirm that the receiving team can deploy, restore a backup and administer the accounts. Record acceptance, rotate secrets, remove obsolete access and agree when any retained copies will be deleted. Only a separately issued, signed letter represents studio approval."],
    ],
  },
  {
    slug: "support", group: "delivery", title: "Maintenance & support",
    summary: "A service level schedule for the weeks and months after launch.",
    action: "Discuss a support plan",
    sections: [
      ["Coverage", "For [service and environment], list included monitoring, backups, maintenance, dependency updates and defect fixes. Separate enhancements and third-party outages from covered work. Record [start date], [hours and time zone], [fee and included hours] and [renewal terms]."],
      ["Severity and response", "Classify incidents as outage, degraded service or routine request. For each, set [acknowledgement target], [update interval], [restoration goal] and [escalation owner]. A first response is not a resolution guarantee."],
      ["Continuity", "Agree maintenance windows, backup frequency, recovery targets, restore checks and any service credits. Record [support channel], [authorised contacts], [termination notice] and the handover plan. Both parties: [signatures and dates]."],
    ],
  },
];
