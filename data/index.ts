// ─── Hero ────────────────────────────────────────────────────────────────────

export const heroRoles: string[] = [
  "Software Engineer",
  "Data Engineer",
  "Machine Learning Engineer",
  "Tech Enthusiast",
  "Technical Team Leader",
]

// ─── Navigation ──────────────────────────────────────────────────────────────

export const navItems = [
  { name: "About", link: "/about" },
  { name: "Projects", link: "/projects" },
  { name: "Education", link: "/#education" },
  { name: "Skills", link: "/#skills" },
];

export const gridItems = [
  {
    id: 1,
    title: "",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:max-h-[70vh]",
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
  },
  {
    id: 2,
    title: "Edmonton, AB, CA",
    description: "Currently located in",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 lg:min-h-[25vh]",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "University of Alberta",
    description: "Bachelor of Science in Computing Science | Honors",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2 lg:max-h-[40vh]",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Stacks",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/icons/grid.svg",
    spareImg: "",
  },
  {
    id: 5,
    title: "Stealth",
    description: "Currently building",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 w-[45vw] md:h-96 rounded-lg ",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/icons/stealth.png",
    spareImg: "",
  },
  {
    id: 6,
    title: "",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "This Portfolio Website",
    des: "Syed Reza's official website :D",
    img: "/projects/portfolio.png",
    iconLists: ["/tech/next.svg", "/tech/tail.svg", "/tech/ts.svg"],
    link: "https://github.com/reza-abdi/syedreza_portfolio_website",
  },
  {
    id: 2,
    title: "Investra",
    des: "AI-powered stock dashboard with real-time analysis, price predictions, and smart market insights.",
    img: "/projects/investra.png",
    iconLists: ["/tech/re.svg", "/tech/python.svg", "/tech/fastapi.svg", "/tech/huggingface.svg", "/tech/sqlite.svg"],
    link: "https://investra.streamlit.app/", 
  },
  {
    id: 3,
    title: "Plantagotchi",
    des: "Hackathon Winner - Plantagotchi is an interactive plant-care app that turns real sensor data into cute plant emotions, helping users understand what their plant needs.",
    img: "/projects/plantagotchi.png",
    iconLists: ["/tech/next.svg", "/tech/tail.svg", "/tech/ts.svg", "/tech/groq.webp"],
    link: "https://https://github.com/reza-abdi/Plantagotchi",
  },
  {
    id: 4,
    title: "Jackpot",
    des: "Following the SDLC, developed a Java-based Android app with Firebase, maps, QR scanning, Material UI, and OOP principles.",
    img: "/projects/jackpot.png",
    iconLists: ["/tech/python.svg", "/tech/pandas.png", "/tech/numpy.svg", "/tech/scikit-learn.png"],
    link: "https://github.com/reza-abdi/jackpot",
  },
];

export const languages = [
  { skillName: "C", img: "/tech/c.png", width: 60, height: 60, url: "https://en.wikipedia.org/wiki/C_(programming_language)" },
  { skillName: "C++", img: "/tech/c++.png", width: 60, height: 60, url: "https://isocpp.org/" },
  { skillName: "Python", img: "/tech/python.png", width: 60, height: 60, url: "https://www.python.org/" },
  { skillName: "Go", img: "/tech/go.png", width: 60, height: 60, url: "https://go.dev/" },
  { skillName: "TypeScript", img: "/tech/ts.png", width: 60, height: 60, url: "https://www.typescriptlang.org/" },
  { skillName: "JavaScript", img: "/tech/js.png", width: 60, height: 60, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { skillName: "SQL", img: "/tech/sql.png", width: 60, height: 60, url: "https://en.wikipedia.org/wiki/SQL" },
  { skillName: "HTML5", img: "/tech/html.png", width: 60, height: 60, url: "https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5" },
  { skillName: "CSS3", img: "/tech/css.png", width: 60, height: 60, url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { skillName: "Rust", img: "/tech/rust.png", width: 60, height: 60, url: "https://www.rust-lang.org/" },
];

export const devTools = [
  { skillName: "Git", img: "/tech/git.png", width: 60, height: 60, url: "https://git-scm.com/" },
  { skillName: "GitHub", img: "/tech/github.svg", width: 60, height: 60, url: "https://github.com/" },
  { skillName: "VSCode", img: "/tech/vscode.png", width: 60, height: 60, url: "https://code.visualstudio.com/" },
  { skillName: "Bash", img: "/tech/bash.png", width: 60, height: 60, url: "https://www.gnu.org/software/bash/" },
  { skillName: "Jupyter", img: "/tech/jupyter.png", width: 60, height: 60, url: "https://jupyter.org/" },
  { skillName: "AWS CDK", img: "/tech/cdk.png", width: 60, height: 60, url: "https://aws.amazon.com/cdk/" },
  { skillName: "AWS CloudWatch", img: "/tech/cloudwatch.png", width: 60, height: 60, url: "https://aws.amazon.com/cloudwatch/" },
  { skillName: "AWS IAM", img: "/tech/iam.png", width: 60, height: 60, url: "https://aws.amazon.com/iam/" },
];

export const frontend = [
  { skillName: "React", img: "/tech/react.png", width: 65, height: 60, url: "https://reactjs.org/" },
  { skillName: "Next.js", img: "/tech/next.png", width: 60, height: 60, url: "https://nextjs.org/" },
  { skillName: "TailwindCSS", img: "/tech/tailwind.png", width: 60, height: 60, url: "https://tailwindcss.com/" },
  { skillName: "MaterialUI", img: "/tech/mui.png", width: 60, height: 60, url: "https://mui.com/" },
  { skillName: "AceternityUI", img: "/tech/aceternity.png", width: 60, height: 60, url: "https://ui.aceternity.com/" },
  { skillName: "Framer Motion", img: "/tech/framer.svg", width: 60, height: 60, url: "https://www.framer.com/motion/" },
];

export const backend = [
  { skillName: "Node.js", img: "/tech/node-js.png", width: 60, height: 60, url: "https://nodejs.org/" },
  { skillName: "Express.js", img: "/tech/express.png", width: 60, height: 60, url: "https://expressjs.com/" },
  { skillName: "Flask", img: "/tech/flask.svg", width: 60, height: 60, url: "https://flask.palletsprojects.com/" },
  { skillName: "PostgreSQL", img: "/tech/postgres.png", width: 60, height: 60, url: "https://www.postgresql.org/" },
  { skillName: "Supabase", img: "/tech/supabase.svg", width: 60, height: 60, url: "https://supabase.com/" },
  { skillName: "FastAPI", img: "/tech/fastapi.png", width: 60, height: 60, url: "https://fastapi.tiangolo.com/" },
  { skillName: "AWS Athena", img: "/tech/athena.png", width: 60, height: 60, url: "https://aws.amazon.com/athena/" },
  { skillName: "AWS DynamoDB", img: "/tech/dynamodb.png", width: 60, height: 60, url: "https://aws.amazon.com/dynamodb/" },
];

export const dataScience = [
  { skillName: "Pandas", img: "/tech/pandas.png", width: 70, height: 70, url: "https://pandas.pydata.org/" },
  { skillName: "NumPy", img: "/tech/numpy.svg", width: 60, height: 60, url: "https://numpy.org/" },
  { skillName: "Plotly", img: "/tech/plotly.jpeg", width: 60, height: 60, url: "https://plotly.com/" },
  { skillName: "Scikit-Learn", img: "/tech/scikit-learn.png", width: 70, height: 70, url: "https://scikit-learn.org/" },
  { skillName: "AWS Glue", img: "/tech/glue.png", width: 60, height: 60, url: "https://aws.amazon.com/glue/" },
];

export const machineLearning = [
  { skillName: "PyTorch", img: "/tech/pytorch.svg", width: 60, height: 60, url: "https://pytorch.org/" },
  { skillName: "TensorFlow", img: "/tech/tensorflow.svg", width: 60, height: 60, url: "https://www.tensorflow.org/" },
  { skillName: "OpenCV", img: "/tech/opencv.svg", width: 60, height: 60, url: "https://opencv.org/" },
];

export const cloud  = [
  { skillName: "AWS EC2", img: "/tech/ec2.png", width: 60, height: 60, url: "https://aws.amazon.com/ec2/" },
  { skillName: "AWS ELB", img: "/tech/elb.png", width: 60, height: 60, url: "https://aws.amazon.com/elasticloadbalancing/" },
  { skillName: "AWS ECS", img: "/tech/ecs.png", width: 60, height: 60, url: "https://aws.amazon.com/ecs/" },
  { skillName: "AWS Fargate", img: "/tech/fargate.png", width: 60, height: 60, url: "https://aws.amazon.com/fargate/" },
  { skillName: "AWS Route53", img: "/tech/route53.png", width: 60, height: 60, url: "https://aws.amazon.com/route53/" },
  { skillName: "AWS Certificate Manager", img: "/tech/acm.png", width: 60, height: 60, url: "https://aws.amazon.com/certificate-manager/" },
];

export const socialMedia = [
  {
    id: 1,
    img: "/icons/git.svg",
    link: "https://github.com/reza-abdi"
  },
  {
    id: 2,
    img: "/icons/link.svg",
    link: "https://www.linkedin.com/in/syedreza-abdi/"
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────

export interface ExperienceCard {
  logoPath: string
  company: string
  title: string
  date: string
}

export const expCards: ExperienceCard[] = [
  {
    logoPath: "/logos/uofa.png",
    company: "University of Alberta",
    title: "Machine Learning Research Assistant",
    date: "AUG 2026 — PRESENT",
  },
  {
    logoPath: "/logos/ureka.png",
    company: "Ureka Education Group",
    title: "Project Management Intern",
    date: "APR 2026 — JUL 2026",
  },
  {
    logoPath: "/logos/se.png",
    company: "Schneider Electric",
    title: "Data Analyst Intern",
    date: "JUN 2025 — SEPT 2025",
  },
  {
    logoPath: "/logos/albertasat.png",
    company: "AlbertaSat",
    title: "Software Engineer",
    date: "JAN 2025 — APR 2025",
  },
  {
    logoPath: "/logos/ajtronics.png",
    company: "AJ Tronics",
    title: "Software Developer Intern",
    date: "MAY 2024 — APR 2024",
  },
  {
    logoPath: "/logos/uofa.png",
    company: "University of Alberta",
    title: "Strategy and Operations Consultant",
    date: "SEPT 2023 — AUG 2024",
  },
]

// ─── Education ────────────────────────────────────────────────────────────────

export interface Course {
  code: string
  title: string
  status: string
}

export interface Award {
  title: string
  desc: string
}

export const courses: Course[] = [
  { code: "CMPUT 495", title: "Honors", status: "" },
  { code: "CMPUT 404", title: "Web Applications & Architecture", status: "" },
  { code: "CMPUT 301", title: "Software Engineering", status: "" },
  { code: "CMPUT 366", title: "Search & Planning in AI", status: "" },
  { code: "CMPUT 365", title: "Reinforcement Learning", status: "" },
  { code: "CMPUT 267", title: "Machine Learning", status: "" },
  { code: "CMPUT 229", title: "Computer Organization/Architecture", status: "" },
  { code: "CMPUT 291", title: "File & Database Management", status: "" },
  { code: "CMPUT 204", title: "Algorithms", status: "" },
  { code: "CMPUT 272", title: "Formal Systems & Logic", status: "" },
  { code: "CMPUT 201", title: "Practical Programming Methodology", status: "" },
  { code: "SEM 301", title: "Behavior in Organization", status: "" },
  { code: "FIN 201", title: "Finance", status: "" },
  { code: "ACCTG 211", title: "Accounting for Financial Performance", status: "" },
  { code: "STATS 151, 252", title: "Applied Statistics", status: "" },
  { code: "MATH 144, 156", title: "Calculus 1, 2", status: "" },
  { code: "MATH 125", title: "Linear Algebra", status: "" },
  { code: "INT D 101", title: "Becoming a Leader", status: "" },

]

export const awards: Award[] = [
  { title: "NatHacks 2025 Hackathon Winner", desc: "Awarded in the Eco-Tech Division" },
  { title: "NatHacks 2024 Hackathon Winner", desc: "Awarded in the Med-Tech Division" },
  { title: "Dean's Honor List", desc: "Awarded 2x" },
  { title: "University Honor Scholarships", desc: "Worth over $20,000" },
  { title: "Highest A-levels Achiever", desc: "Top of UAE in A-levels" },
]

export const activities: string[] = [
  "Machine Learning in Business Club",
  "Solar Car Club",
  "UnderGrad Association in CS",
  "BluePrint",
  "NeurAlbertaTech",
  "AlbertaSat",
  "Interdisciplinary Consulting",
]