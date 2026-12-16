interface QuoteParagraph {
  text: string;
  highlight?: boolean;
}

interface Profile {
  name: string;
  role: string;
  image: string;
  imageSize: number;
  links: { label: string; href: string }[];
  quote: QuoteParagraph[];
}

const profiles: Profile[] = [
  {
    name: "Vishal Sahani",
    role: "Software Developer & Brand Designer",
    image: "/team/vishal-sahani.webp",
    imageSize: 800,
    links: [{ label: "Website", href: "https://vishal.it.com" }],
    quote: [
      {
        text: "We believe in engineering software that doesn't just get developed, but gets shipped. Every great product is built through a series of deliberate steps — where challenges become solutions and ideas evolve into reality.",
      },
      {
        text: "We believe every product deserves the same level of dedication, regardless of its size or scope. Our partnerships are built on shared ownership, mutual commitment, and the belief that when we take on a product, we treat it as our own.",
      },
      {
        text: "We don't just partner to build products; we partner to believe in them, build them, and see them succeed.",
        highlight: true,
      },
    ],
  },
  {
    name: "Sushil Sahani",
    role: "Robotics & Software Developer",
    image: "/team/sushil-sahani.webp",
    imageSize: 960,
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sushil-sahani-46235527b/" },
      { label: "Portfolio", href: "https://nopci-portfolio.vercel.app/" },
    ],
    quote: [
      {
        text: '"I believe great products are not just imagined; they are engineered, tested, challenged, and brought to life through execution.',
      },
      {
        text: "Every problem is an opportunity to build something meaningful. I believe in breaking complex challenges into smaller steps, learning through experimentation, and continuously improving until an idea becomes a working solution.",
      },
      {
        text: "For me, engineering is not just about writing code or building technology. It's about taking ownership, thinking beyond limitations, and having the conviction to turn possibilities into products that create real value.",
      },
      {
        text: 'I don\'t just want to build things that work. I want to build things worth believing in."',
      },
    ],
  },
];

export function StudioTeam() {
  return (
    <ul className="team-grid">
      {profiles.map(({ name, role, image, imageSize, links, quote }) => (
        <li className="team-profile" key={name}>
          <div className="team-profile-header">
            <div className="team-portrait media-slot">
              {/* eslint-disable-next-line @next/next/no-img-element -- Local, optimized portraits in fixed media slots. */}
              <img src={image} alt={name} width={imageSize} height={imageSize} loading="lazy" decoding="async" />
            </div>
            <div className="team-identity">
              <h3>{name}</h3>
              <p className="team-role">{role}</p>
              <nav className="team-links" aria-label={`${name} links`}>
                {links.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}<span aria-hidden="true">↗</span></a>)}
              </nav>
            </div>
          </div>
          <div className="team-quote">
            {quote.map((p, i) => (
              <p key={i}>
                {p.highlight ? <strong>{p.text}</strong> : p.text}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
