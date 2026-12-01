const profiles = [
  {
    name: "Sushil Sahani",
    role: "Robotics & Software Developer",
    image: "/team/sushil-sahani.webp",
    imageSize: 960,
  },
  {
    name: "Vishal Sahani",
    role: "Software Developer & Brand Designer",
    image: "/team/vishal-sahani.webp",
    imageSize: 800,
  },
];

export function StudioTeam() {
  return <ul className="team-grid">
    {profiles.map(({ name, role, image, imageSize }) => <li className="team-profile" key={name}>
      <div className="team-portrait media-slot">
        {/* eslint-disable-next-line @next/next/no-img-element -- Local, optimized portraits in fixed media slots. */}
        <img src={image} alt="" width={imageSize} height={imageSize} loading="lazy" decoding="async" />
      </div>
      <h3>{name}</h3>
      <p className="team-role">{role}</p>
    </li>)}
  </ul>;
}
