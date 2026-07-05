// Site configuration data
export const siteData = {
  seo: {
    title: "Jakub Ociepa | Creative Engineer & Algo Trader",
    description:
      "Portfolio Jakuba Ociepy — Creative Engineer łączący design z algorytmicznym tradingiem i AI/ML. Szukam pracy jako Full Stack Dev, Quant Developer lub AI Engineer.",
    url: "https://portfolio-ociep.vercel.app/",
    type: "website" as const,
    image: "/images/hero-bg.png", // or a specific social image
  },
  projects: [
    {
      title: "GoldDigger v8.1",
      description:
        "Zaawansowany system tradingowy oparty na uczeniu maszynowym. Analizuje ponad 200 wskaźników technicznych, otwiera pozycje z dokładnością 94%. Pracuje autonomicznie 24/5.",
      stats: [
        { value: "+15%", label: "miesięczny zwrot" },
        { value: "200+", label: "wskaźniki" },
        { value: "99.7%", label: "uptime" },
      ],
      tech: ["Python", "MQL5", "TensorFlow", "PostgreSQL"],
      github: "https://github.com/ociep89/golddigger-v8.1", // TODO: update with real link
      live: "https://golddigger-v8.1.vercel.app/", // TODO: update with real link
      icon: "Bot", // will be mapped to lucide icon in component
      image: "/images/project-golddigger.png",
    },
    {
      title: "Trading Dashboard",
      description:
        "Realtime dashboard do monitorowania strategii tradingowych. WebSocket live data, interaktywne wykresy PnL.",
      stats: [
        { value: "<100ms", label: "latency" },
        { value: "Realtime", label: "data" },
        { value: "Dark UI", label: "design" },
      ],
      tech: ["React", "TypeScript", "Tailwind", "WebSocket"],
      github: "https://github.com/ociep89/trading-dashboard", // TODO: update
      live: "#", // TODO: update if live demo exists
      icon: "LayoutDashboard",
      image: "/images/project-dashboard.png",
    },
    {
      title: "Automation Pipeline",
      description:
        "Kompleksowy system automatyzacji workflow. Od zbierania danych, przez preprocessing, po deployment modeli.",
      stats: [
        { value: "20h+", label: "oszczędność/tydz." },
        { value: "100%", label: "automatyzacja" },
      ],
      tech: ["Python", "Docker", "GitHub Actions"],
      github: "https://github.com/ociep89/automation-pipeline", // TODO: update
      live: "#", // TODO: update
      icon: "GitBranch",
      image: "", // no image provided in original, but we can add one later
    },
    {
      title: "ML Prediction Engine",
      description:
        "Silnik predykcyjny do analizy trendów rynkowych. Ensemble methods z online learning.",
      stats: [
        { value: "94%", label: "accuracy" },
        { value: "Online", label: "learning" },
      ],
      tech: ["Python", "Scikit-learn", "Pandas"],
      github: "https://github.com/ociep89/ml-prediction-engine", // TODO: update
      live: "#", // TODO: update
      icon: "Cpu",
      image: "", // no image provided
    },
  ],
  contact: {
    email: "Ociep89@gmail.com",
    github: "https://github.com/ociep89",
    linkedin: "https://www.linkedin.com/in/jakub-ociepa-9b43a12aa/",
  },
};