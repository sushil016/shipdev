type ClientProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  caseStudy?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

export const clientWork: ClientProject[] = [
  {
    id: "jain-and-iyer",
    title: "Jain & Iyer",
    category: "E-commerce · Web app · Admin dashboard",
    description: "A storefront for residential societies and individual shoppers, with product browsing and checkout on the customer side and an admin dashboard for orders and deliveries.",
    url: "https://www.jainandiyer.com/",
    caseStudy: "https://nopci-portfolio.vercel.app/client-work/jain-and-iyer",
    image: "/work/jain-and-iyer.webp",
    width: 2320,
    height: 1080,
    alt: "Jain & Iyer customer storefront and checkout on phones beside the desktop admin dashboard",
  },
  {
    id: "roboroot",
    title: "RoboRoot",
    category: "E-commerce · Marketplace",
    description: "An online marketplace for robotics components, electronics and DIY kits, with custom electronics, PCB fabrication and 3D printing services.",
    url: "https://roboroot.in/",
    image: "/work/roboroot.webp",
    width: 1440,
    height: 930,
    alt: "RoboRoot homepage and its robotics and electronics catalog",
  },
  {
    id: "robomaniac",
    title: "Robomaniac",
    category: "Website · Robotics education",
    description: "A website where parents and schools can explore robotics, coding and AI classes, school robotics labs and demos.",
    url: "https://robomaniac.in/",
    image: "/work/robomaniac.webp",
    width: 1440,
    height: 930,
    alt: "Robomaniac homepage showcasing robotics and coding education",
  },
  {
    id: "vidyam-tutoring",
    title: "Vidyam Tutoring",
    category: "Website · Online education",
    description: "A tutoring website where families can explore subjects, compare lesson options and request a demo for one-to-one online learning.",
    url: "https://www.vidyamtutoring.com/",
    image: "/work/vidyam.webp",
    width: 1440,
    height: 930,
    alt: "Vidyam Tutoring homepage introducing its one-to-one online lessons",
  },
  {
    id: "albumo",
    title: "Albumo",
    category: "E-commerce · Personalised photo books",
    description: "A storefront for personalised travel photo books, wedding albums and everyday memories, with collections organised by destination and occasion.",
    url: "https://www.albumo.in/",
    image: "/work/albumo.webp",
    width: 1440,
    height: 930,
    alt: "Albumo homepage featuring personalised photo books and albums",
  },
];
