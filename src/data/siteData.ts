// Site configuration data
type Project = {
  title: string;
  description: string;
  stats?: { value: string; label: string }[];
  tech: string[];
  github?: string;
  live?: string;
  icon: string;
  image: string;
};

export const siteData = {
  seo: {
    title: "Jakub Ociepa | Software, AI & Trading Systems",
    description:
      "Projekty Jakuba Ociepy: system tradingowy MT5 dla USTEC, lokalny asystent AI, automatyzacje Gmail–Obsidian i nauka cyberbezpieczeństwa.",
    url: "https://portfolio-ociep.vercel.app/",
    type: "website" as const,
    image: "/images/hero-bg.png", // or a specific social image
  },
  projects: [
    {
      title: "GoldDigger — system tradingowy MT5",
      description:
        "Rozwijany system w Pythonie i MQL5 do analizy USTEC. Łączy scoring rynku, filtry SMC, komponent ML, zarządzanie ryzykiem i integrację MT5 przez osobny bridge. Zrzut pokazuje rzeczywisty panel Tkinter w trybie podglądu na danych historycznych, bez połączenia z MT5. Proste GUI ułatwia szybką edycję i poprawki — to wersja robocza, nie finalna.",
      tech: ["Python", "MQL5", "MT5", "Tkinter", "FastAPI", "Scikit-learn", "Linux VPS"],
      icon: "Bot",
      image: "/images/project-golddigger.png",
    },
    {
      title: "Scoring engine dla NASDAQ",
      description:
        "Silnik oceny rynku USTEC łączy sygnały techniczne i SMC z predykcją Gradient Boosting, a wynik przekazuje do logiki decyzji bota. Model korzysta z ponad 60 cech i ma proces walk-forward, który pozwala ponownie trenować go na nowych danych rynkowych.",
      tech: ["Python", "Scoring system", "Feature engineering", "Gradient Boosting", "NASDAQ / USTEC"],
      icon: "BrainCircuit",
      image: "",
    },
    {
      title: "Jarvis OS — lokalny asystent AI",
      description:
        "Aplikacja desktopowa łącząca interfejs React z backendem Rust/Tauri. Rozwijam w niej agenta z narzędziami, terminalem WSL, pamięcią SQLite z wyszukiwaniem FTS5 oraz integracją notatek z Obsidianem; pracuję też nad obsługą głosu po polsku.",
      tech: ["Rust", "Tauri", "React", "TypeScript", "SQLite", "WSL"],
      icon: "Monitor",
      image: "/images/project-jarvis.png",
    },
    {
      title: "Gmail → Obsidian Bridge",
      description:
        "Automatyzacja pobiera wybrane wiadomości przez IMAP, porządkuje je z pomocą Gemini, deduplikuje i zapisuje jako notatki Markdown z frontmatter oraz odnośnikami w vaultcie Obsidian.",
      tech: ["Python", "Gmail IMAP", "Gemini API", "Markdown", "Obsidian"],
      icon: "Mail",
      image: "",
    },
    {
      title: "AI workflow dla PoD",
      description:
        "Pipeline eksperymentalny łączący generowanie projektów przez ComfyUI z integracjami Printful, Etsy i Pinterest. Materiały, briefy i procesy są organizowane w Obsidianie.",
      tech: ["Python", "ComfyUI", "Printful API", "Selenium", "n8n", "Obsidian"],
      icon: "Workflow",
      image: "",
    },
    {
      title: "Free Claude Code — brama do modeli AI",
      description:
        "Rozwijany lokalny proxy API zgodny z formatami Anthropic i OpenAI. Kieruje żądania do skonfigurowanych dostawców modeli, obsługuje ponawianie prób, awaryjne przełączanie modeli i circuit breaker.",
      tech: ["Python", "FastAPI", "LLM API", "Model fallback", "Circuit breaker"],
      icon: "Workflow",
      image: "",
    },
    {
      title: "Cyberbezpieczeństwo — laboratoria i nauka",
      description:
        "Buduję podstawy bezpieczeństwa aplikacji webowych i sieci. Ćwiczę na laboratoriach PortSwigger i TryHackMe oraz porządkuję notatki z HTTP, kontroli dostępu, MITRE ATT&CK i podstaw analizy logów.",
      tech: ["PortSwigger", "TryHackMe", "Web security", "Networking", "MITRE ATT&CK", "Splunk"],
      icon: "Shield",
      image: "",
    },
  ] as Project[],
  contact: {
    email: "Ociep89@gmail.com",
    github: "https://github.com/ociep89",
    linkedin: "https://www.linkedin.com/in/jakub-ociepa-9b43a12aa/",
  },
};

