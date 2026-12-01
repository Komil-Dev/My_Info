window.KOMILDEV_DATA = {
  navigation: [
    { label: "Home", file: "index.html", key: "home" },
    { label: "About", file: "about.html", key: "about" },
    { label: "Skills", file: "skills.html", key: "skills" },
    { label: "Projects", file: "projects.html", key: "projects" },
    { label: "Research", file: "research.html", key: "research" },
    { label: "Articles", file: "articles.html", key: "articles" },
    { label: "Books", file: "books.html", key: "books" },
    { label: "CV", file: "cv.html", key: "cv" },
    { label: "Contact", file: "contact.html", key: "contact" },
  ],
  skills: [
    { category: "Frontend development", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"] },
    { category: "Programming", items: ["Python", "JavaScript"] },
    { category: "Machine Learning", items: ["Machine Learning", "Reinforcement Learning"] },
    { category: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Claude", "ChatGPT", "Cursor"] },
    {
      category: "Interests",
      items: [
        "Full-stack development",
        "Database and API integration",
        "Business automation",
        "Artificial Intelligence",
        "Machine Learning",
      ],
    },
  ],
  projects: [
    "Lenta Brilliant",
    "QURILISH.RU",
    "Furniglass",
    "Sell AI",
    "Studyfans",
    "Muhibacademy",
    "hmmexport",
    "AZB",
  ].map((name, index) => ({
    name,
    number: String(index + 1).padStart(2, "0"),
    description: "Description not supplied.",
    category: "Not supplied",
    technologies: "Not supplied",
    link: "Not supplied",
    status: "Details pending",
  })),
  articles: [],
  
books: [
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    status: "Completed",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT12oPxNncM810PNOrEDh-ESbXK1aW9N_M_eV8N0xc_Qw&s=10",
    description:
      "A collection of lessons about wealth, greed, happiness, and how people think about money."
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-development",
    status: "Completed",
    cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    description:
      "A practical guide to building good habits, breaking bad ones, and making small improvements every day."
  },
  {
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
    category: "Self-development",
    status: "Completed",
    cover: "https://covers.openlibrary.org/b/isbn/9781982137274-L.jpg",
    description:
      "Timeless principles for personal growth, leadership, productivity, and effective relationships."
  },
  {
    title: "Harvard Method",
    author: "Not specified",
    category: "Education",
    status: "Completed",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj6A5hvGMakhLrzLTBTGhq_Pg7uVwwp0NF0_LWA1StiQ&s=10",
    description:
      "A book in my reading collection. More details about this edition will be added later."
  },
  {
    title: "NOLdan BIRga",
    author: "Peter Thiel & Blake Masters",
    category: "Business",
    status: "Completed",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTwV3mYVHwVDXXWZEAJue4J_Z4S8QqQFB3IwSUJjVzzE5llTpl1C7ZkK8&s=10",
    description:
      "A book about startups, innovation, entrepreneurship, and creating something completely new instead of simply copying existing ideas."
  },
  {
    title: "Alkimyogar",
    author: "Paulo Coelho",
    category: "Novel",
    status: "Completed",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3vslzhuyoju-jIOiBjl3eOTnOeaopW5OHMD5g2KosdQ&s=10",
    description:
      "The journey of Santiago, a young shepherd who follows his dreams and discovers the meaning of life, purpose, and destiny."
  },
  {
    title: "O'tgan Kunlar",
    author: "Abdulla Qodiriy",
    category: "Historical Novel",
    status: "Completed",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyssmhgQefaKHIj4EL-1-yT4ckX9XEF5vdHniYDjb69g&s=10",
    description:
      "A classic Uzbek historical novel portraying love, family, society, and life in Turkestan through the story of Otabek and Kumush."
  }
],

  research: {
    title:
      "Development of an AI-Based Virtual Power Plant for Optimal Integration and Management of Renewable Energy Resources in Korea",
    stage: "Ongoing research",
    focus:
      "The concept initially focuses on DERs and considers solar PV, wind, battery energy storage systems (BESS), electric vehicles (EV), and smart loads.",
    architecture: [
      "Energy Resources",
      "Communication Layer",
      "VPP Controller",
      "Forecasting & Optimization",
      "Grid / Market",
    ],
    areas: [
      "Virtual Power Plant Architecture",
      "Smart Grid",
      "Renewable Energy Integration",
      "Python Programming",
      "Energy Data Processing",
      "Solar PV Forecasting",
      "Machine Learning Forecasting",
      "Reinforcement Learning",
      "Optimization Methods",
      "Risk Handling",
      "System Validation",
    ],
  },
  cv: {
    education: {
      organization: "Youngsan University",
      role: "Electrical and Electronic Engineering",
      place: "Busan, South Korea",
      period: "2025–Present",
    },
    experience: [
      { organization: "NURKOM", role: "Frontend Engineer" },
      { organization: "Ilmla", role: "Frontend Development Student & Instructor" },
    ],
    languages: [
      ["Uzbek", "Native"],
      ["English", "Upper-Intermediate"],
      ["Korean", "Middle"],
      ["Turkish", "Learning"],
    ],
  },
  contacts: [
    { name: "GitHub", icon: "github", detail: "Code and project record", url: "https://github.com/Komil-Dev" },
    { name: "Telegram", icon: "telegram", detail: "Direct contact", url: "https://t.me/KomilDev" },
    {
      name: "LinkedIn",
      icon: "linkedin",
      detail: "Professional profile",
      url: "https://www.linkedin.com/in/komil-khayrulloyev-21b162340/",
    },
    { name: "X", icon: "x", detail: "Follow on X", url: "https://x.com/komildev" },
  ],
};
