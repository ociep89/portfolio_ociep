// Site configuration data
type ProjectView = {
  label: string;
  description: string;
  origin?: string;
  scale?: number;
};

type ProjectShowcase = {
  category: string;
  caption: string;
  dimensions: [width: number, height: number];
  steps: string[];
  views: ProjectView[];
};

type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
} & (
  | { image: string; showcase: ProjectShowcase }
  | { image?: never; showcase?: never }
);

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
      id: "golddigger",
      title: "GoldDigger",
      description:
        "Buduję system, który ocenia rynek USTEC, sprawdza warunki ryzyka i przekazuje decyzję do logiki bota zintegrowanego z MetaTrader 5.",
      tech: ["Python", "MQL5", "MT5", "Tkinter", "FastAPI", "Scikit-learn", "Linux VPS"],
      image: "/images/project-golddigger.png",
      showcase: {
        category: "System tradingowy MT5",
        caption: "Rzeczywisty panel Tkinter · wersja robocza na danych historycznych",
        dimensions: [1397, 898],
        steps: ["Dane rynku", "Scoring i filtry", "Logika decyzji"],
        views: [
          { label: "Panel", description: "Widok łączy cenę, wykres, scoring, filtry i stan konta. Zrzut pochodzi z podglądu offline." },
          { label: "Scoring", description: "Scoring łączy sygnały techniczne i SMC z modelem Gradient Boosting. Model korzysta z ponad 60 cech i jest trenowany w trybie walk-forward.", origin: "18% 14%", scale: 2.2 },
          { label: "Filtry", description: "Przed decyzją system uwzględnia próg scoringu i aktywne filtry rynku. Osobny moduł odpowiada za zarządzanie ryzykiem.", origin: "98% 43%", scale: 2.15 },
        ],
      },
    },
    {
      id: "jarvis",
      title: "Jarvis OS",
      description:
        "Rozwijam desktopowego asystenta z terminalem WSL, pamięcią SQLite z wyszukiwaniem FTS5 i dostępem do notatek w Obsidianie. Pracuję też nad obsługą głosu po polsku.",
      tech: ["Rust", "Tauri", "React", "TypeScript", "SQLite", "WSL"],
      image: "/images/project-jarvis.png",
      showcase: {
        category: "Lokalny asystent AI",
        caption: "Rzeczywisty ekran konsoli desktopowej",
        dimensions: [1253, 739],
        steps: ["Polecenie w konsoli", "Narzędzie agenta", "Wynik w terminalu"],
        views: [
          { label: "Konsola", description: "Polskojęzyczny interfejs skupia rozmowę i wykonane działania w jednej sesji tekstowej." },
          { label: "Przykłady zadań", description: "Gotowe przykłady pokazują, o co można poprosić asystenta. Wybrany przykład trafia do wiersza poleceń.", origin: "0% 6%", scale: 2.45 },
          { label: "Wiersz poleceń", description: "Tutaj użytkownik wpisuje własne polecenie. Agent może dobrać narzędzie, np. odczytać pliki, i przedstawić wynik w sesji.", origin: "3% 100%", scale: 2.65 },
        ],
      },
    },
    {
      id: "gmail-obsidian",
      title: "Gmail → Obsidian Bridge",
      description:
        "Automatyzacja pobiera wybrane wiadomości przez IMAP, porządkuje je z pomocą Gemini, deduplikuje i zapisuje jako notatki Markdown z frontmatter oraz odnośnikami w vaultcie Obsidian.",
      tech: ["Python", "Gmail IMAP", "Gemini API", "Markdown", "Obsidian"],
    },
    {
      id: "print-on-demand",
      title: "AI workflow dla PoD",
      description:
        "Pipeline eksperymentalny łączący generowanie projektów przez ComfyUI z integracjami Printful, Etsy i Pinterest. Materiały, briefy i procesy są organizowane w Obsidianie.",
      tech: ["Python", "ComfyUI", "Printful API", "Selenium", "n8n", "Obsidian"],
    },
    {
      id: "free-claude-code",
      title: "Free Claude Code — brama do modeli AI",
      description:
        "Rozwijany lokalny proxy API zgodny z formatami Anthropic i OpenAI. Kieruje żądania do skonfigurowanych dostawców modeli, obsługuje ponawianie prób, awaryjne przełączanie modeli i circuit breaker.",
      tech: ["Python", "FastAPI", "LLM API", "Model fallback", "Circuit breaker"],
    },
    {
      id: "cybersecurity",
      title: "Cyberbezpieczeństwo — laboratoria i nauka",
      description:
        "Buduję podstawy bezpieczeństwa aplikacji webowych i sieci. Ćwiczę na laboratoriach PortSwigger i TryHackMe oraz porządkuję notatki z HTTP, kontroli dostępu, MITRE ATT&CK i podstaw analizy logów.",
      tech: ["PortSwigger", "TryHackMe", "Web security", "Networking", "MITRE ATT&CK", "Splunk"],
    },
  ] as Project[],
  contact: {
    email: "Ociep89@gmail.com",
    github: "https://github.com/ociep89",
    linkedin: "https://www.linkedin.com/in/jakub-ociepa-9b43a12aa/",
  },
};

export type { Project };

