type ClientProject = {
  id: string;
  title: string;
  sector: "Commerce" | "Education";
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
    sector: "Commerce",
    category: "E-commerce · Web app · Admin dashboard",
    description: "Residents can order groceries individually or as a society. The delivery team manages both kinds of orders in one dashboard.",
    url: "https://www.jainandiyer.com/",
    caseStudy: "https://nopci-portfolio.vercel.app/client-work/jain-and-iyer",
    image: "/work/jain-and-iyer.webp",
    width: 2320,
    height: 1080,
    alt: "Jain & Iyer customer storefront and checkout on phones beside the desktop admin dashboard",
  },
  {
    id: "albumo",
    title: "Albumo",
    sector: "Commerce",
    category: "E-commerce · Personalised photo books",
    description: "A trip to Kolkata or a wedding weekend? Shoppers can browse by place or occasion and turn their photos into a printed book.",
    url: "https://www.albumo.in/",
    image: "/work/albumo.webp",
    width: 1440,
    height: 930,
    alt: "Albumo homepage featuring personalised photo books and albums",
  },
  {
    id: "robomaniac",
    title: "Robomaniac",
    sector: "Education",
    category: "Website · Robotics education",
    description: "Parents can see what their kids will build before booking a demo. Schools have a separate route to explore robotics labs.",
    url: "https://robomaniac.in/",
    image: "/work/robomaniac.webp",
    width: 1440,
    height: 930,
    alt: "Robomaniac homepage showcasing robotics and coding education",
  },
  {
    id: "roboroot",
    title: "RoboRoot",
    sector: "Commerce",
    category: "E-commerce · Marketplace",
    description: "Makers can pick out parts for a prototype, then request custom circuit boards or 3D printing from the same store.",
    url: "https://roboroot.in/",
    image: "/work/roboroot.webp",
    width: 1440,
    height: 930,
    alt: "RoboRoot homepage and its robotics and electronics catalog",
  },
  {
    id: "vidyam-tutoring",
    title: "Vidyam Tutoring",
    sector: "Education",
    category: "Website · Online education",
    description: "Families can compare subjects and lesson options, then request a demo for one-to-one tutoring.",
    url: "https://www.vidyamtutoring.com/",
    image: "/work/vidyam.webp",
    width: 1440,
    height: 930,
    alt: "Vidyam Tutoring homepage introducing its one-to-one online lessons",
  },
];
