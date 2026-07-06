
"use client";

import { useState, useEffect, useCallback } from "react";

const POMODORO_DURATION = 25 * 60;

// Ders Notları Drive Linkleri
const DRIVE_LINKS = {
  committee1: "https://drive.google.com/drive/folders/1ZQ4sokmbEMZS_N4aNbYNdCDcgaDar9Eq?usp=drive_link",
  committee2: "https://drive.google.com/drive/folders/16VB_lyP1jyLOSLEBj0QmVw2ZGQNVzdpU?usp=drive_link",
  committee3: "https://drive.google.com/drive/folders/1JrnGZ39Q7NgW77qnvGVRGaAdiYq6lajQ?usp=drive_link",
  committee4: "https://drive.google.com/drive/folders/196sPX-_s7ndbzrXuOmJwJPgmGMZy5Swh?usp=drive_link",
  final: "https://drive.google.com/drive/folders/1xWHIGqBS08IsgeB_tPvYwtQeUU9waAiV?usp=drive_link",
} as const;

// MOD Testleri Drive Linkleri
const TEST_LINKS = {
  committee1: "https://drive.google.com/drive/folders/1ZQ4sokmbEMZS_N4aNbYNdCDcgaDar9Eq?usp=drive_link", // Eklediğin Komite 1 Linki
  committee2: "https://drive.google.com/drive/folders/1CfDFNKeSTGWFLQoag-8VdFTLkLpSlJLH?usp=drive_link", // Buraya K2 test linki gelecek
  committee3: "https://drive.google.com/drive/folders/196sPX-_s7ndbzrXuOmJwJPgmGMZy5Swh?usp=drive_link", // 
  // Buraya K3 test linki gelecek
  committee4: "https://drive.google.com/drive/folders/196sPX-_s7ndbzrXuOmJwJPgmGMZy5Swh?usp=drive_link", // Buraya K4 test linki gelecek
  final: "https://drive.google.com/drive/folders/1hDQUrhSZmkNnU17IJwHLEJPjjXvCICFn?usp=drive_link",      // Buraya Final test linki gelecek
} as const;

const committees = [
  {
    id: 1,
    title: "Komite 1: Hücre Bilimleri",
    description: "Hücre biyolojisi, biyokimya temelleri ve metabolik yol haritaları.",
    driveLink: DRIVE_LINKS.committee1,
    testLink: TEST_LINKS.committee1,
  },
  {
    id: 2,
    title: "Komite 2: Doku ve Sistemler",
    description: "Doku histolojisi, organ yapısı ve embriyolojik gelişim süreçleri.",
    driveLink: DRIVE_LINKS.committee2,
    testLink: TEST_LINKS.committee2,
  },
  {
    id: 3,
    title: "Komite 3: Anatomi Temelleri",
    description: "Sistematik anatomi, nöroanatomi ve temel bilim altyapısı modülleri.",
    driveLink: DRIVE_LINKS.committee3,
    testLink: TEST_LINKS.committee3,
  },
  {
    id: 4,
    title: "Komite 4: Tıbbi Genetik ve Yaşam Kodları",
    description: "Kalıtım esasları, genetik varyasyonlar ve klinik genetik temelleri.",
    driveLink: DRIVE_LINKS.committee4,
    testLink: TEST_LINKS.committee4,
  },
];

const exams = [
  { title: "Tıp 101 Komite Sınavı", date: "07 Kas 2025", time: "10:00" },
  { title: "Tıp 102 Komite Sınavı", date: "09 Oca 2026", time: "13:30" },
  { title: "Tıp 103 Komite Sınavı", date: "27 Mar 2026", time: "13:30" },
  { title: "Tıp 104 Komite Sınavı", date: "05 Haz 2026", time: "09:00" },
  { title: "Dönem I Final Sınavı", date: "22 Haz 2026", time: "09:00" },
  { title: "Dönem I Bütünleme", date: "07 Tem 2026", time: "09:00" },
];

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function CardButtons({ driveHref, testHref, testLabel, inverted = false }: { driveHref: string; testHref: string; testLabel: string; inverted?: boolean }) {
  const outlineClass = inverted
    ? "border-white/30 text-white hover:border-emerald-400/50 hover:bg-white/10"
    : "border-blue-950/30 text-blue-950 hover:border-blue-950/60 hover:bg-blue-950/[0.03] dark:border-slate-600 dark:text-slate-100 dark:hover:border-emerald-500/40";

  const filledClass = inverted
    ? "bg-emerald-600 text-white hover:bg-emerald-500"
    : "bg-blue-950 text-white hover:bg-blue-900 dark:bg-emerald-700 dark:hover:bg-emerald-600";

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row mt-auto pt-6">
      <a
        href={driveHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group/btn flex flex-1 items-center justify-center gap-2 rounded-lg border bg-transparent px-3.5 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.01] ${outlineClass}`}
      >
        <svg className="h-4 w-4 opacity-60 transition-opacity group-hover/btn:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        Drive Notları
      </a>
      <a
        href={testHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`group/btn flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 hover:scale-[1.01] ${filledClass}`}
      >
        <svg className="h-4 w-4 opacity-80 transition-opacity group-hover/btn:opacity-100" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        {testLabel}
      </a>
    </div>
  );
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passError, setPassError] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(POMODORO_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(0);

  const stats = [
    { label: "Tamamlanan Konu Sayısı", value: completed },
    { label: "Hedef İlerleme", value: `${progress}%` },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "HEDEF 27") {
      setIsAuthenticated(true);
    } else {
      setPassError(true);
      setTimeout(() => setPassError(false), 2000);
    }
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim() !== "") {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
    }
  };

  const togglePomodoro = useCallback(() => {
    setIsRunning((prev) => {
      if (!prev && secondsLeft === 0) {
        setSecondsLeft(POMODORO_DURATION);
      }
      return !prev;
    });
  }, [secondsLeft]);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#0a0a0a] p-4 transition-colors duration-300">
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur-2xl dark:border-slate-800/50 dark:bg-slate-900/60 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-950 to-emerald-700 shadow-lg dark:from-emerald-600 dark:to-emerald-900">
             <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">MOD Portal</h1>
          <p className="mt-2 mb-8 text-sm text-slate-500 dark:text-slate-400">Sisteme erişmek için parolayı girin.</p>
          
          <form onSubmit={handleLogin}>
            <div className="relative">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Parola"
                className={`w-full rounded-xl border bg-white/50 px-4 py-3.5 text-center tracking-[0.3em] font-medium text-slate-900 outline-none backdrop-blur-md transition-all dark:bg-[#0a0a0a]/50 dark:text-white ${passError ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700"}`}
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-slate-900 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 hover:scale-[1.02] dark:bg-emerald-700 dark:hover:bg-emerald-600"
            >
              Giriş Yap
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0a0a0a] dark:text-slate-100 selection:bg-emerald-500/30 transition-colors duration-300 font-sans flex flex-col">
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-xl dark:border-slate-800/50 dark:bg-[#0a0a0a]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
              MOD App
            </h1>
            <span className="text-[10px] font-medium tracking-widest text-slate-400 uppercase">
              Modern Doktorlar Birliği
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 rounded-full bg-slate-100 px-4 py-1.5 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-inner">
              <span className="font-mono text-sm font-medium tracking-tight text-slate-700 dark:text-slate-300">
                {formatTime(secondsLeft)}
              </span>
              <button
                onClick={togglePomodoro}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 transition-colors"
              >
                {isRunning ? "Duraklat" : "Odaklan"}
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(POMODORO_DURATION);
                }}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>

            <button
              onClick={() => setIsDark(!isDark)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDark ? (
                <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-12 text-center">
        <span className="mb-4 inline-block rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400">
          1. SINIF · TEMEL BİLİMLER
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          Tıp Eğitiminde Yeni Standart
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
          Modern Doktorlar Birliği Dijital Eğitim Üssü — disiplinli çalışma, sistematik tekrar ve akademik mükemmellik.
        </p>

        <div className="relative mx-auto max-w-2xl">
          <svg className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="Google'da veya makalelerde ara... (Enter'a bas)"
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 py-3.5 pr-4 pl-12 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all shadow-sm"
          />
        </div>
        
        {/* AI Asistan Çubuğu */}
        <div className="mx-auto flex max-w-2xl items-center justify-center gap-3 mt-6">
          <span className="text-sm font-semibold text-slate-500">Hızlı Asistanlar:</span>
          <a href="https://chatgpt.com" target="_blank" rel="noreferrer" className="flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:scale-105 hover:border-blue-500 dark:bg-[#111] dark:border-slate-800 dark:hover:border-blue-500">
            ChatGPT
          </a>
          <a href="https://gemini.google.com" target="_blank" rel="noreferrer" className="flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:scale-105 hover:border-purple-500 dark:bg-[#111] dark:border-slate-800 dark:hover:border-purple-500">
            Gemini
          </a>
          <a href="https://groq.com" target="_blank" rel="noreferrer" className="flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:scale-105 hover:border-orange-500 dark:bg-[#111] dark:border-slate-800 dark:hover:border-orange-500">
            Groq
          </a>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-6 mb-16">
        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              onClick={() => {
                if (stat.label === "Tamamlanan Konu Sayısı") {
                  setCompleted((prev) => prev + 1);
                } else if (stat.label === "Hedef İlerleme") {
                  setProgress((prev) => Math.min(prev + 5, 100));
                }
              }}
              className="cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111] p-5 shadow-sm hover:border-emerald-500 dark:hover:border-emerald-500/50 hover:shadow-md transition-all text-center"
            >
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sınav Takvimi */}
      <section className="px-6 mb-16">
        <div className="mx-auto max-w-6xl">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 tracking-tight">Sınav Takvimi</h3>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111] overflow-hidden shadow-sm">
            {exams.map((exam, i) => (
              <div key={i} className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800/60 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                    <svg className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{exam.title}</p>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">{exam.date} • {exam.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="px-6 pb-20 flex-grow">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">Dönem 1 Komite Modülleri</h3>
            <p className="text-sm text-slate-500 mt-1">Temel bilimler müfredatına göre düzenlenmiş kaynaklar.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {committees.map((committee) => (
              <article key={committee.id} className="group relative flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111] p-6 shadow-sm hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-all duration-300">
                <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  {committee.id}
                </div>
                <h4 className="mb-2 font-bold text-slate-900 dark:text-white">{committee.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{committee.description}</p>
                <CardButtons driveHref={committee.driveLink} testHref={committee.testLink} testLabel="MOD Testler" />
              </article>
            ))}
          </div>

          {/* Final Sınavı */}
          <article className="mt-8 rounded-3xl border border-blue-950 bg-blue-950 p-8 dark:border-emerald-900 dark:bg-gradient-to-br dark:from-blue-950 dark:to-emerald-950">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-[11px] font-medium tracking-[0.15em] text-emerald-300 uppercase">
                  Dönem Sonu Değerlendirme
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Final Sınavı
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Dört komitenin temel bilimler müfredatını kapsayan dönem sonu değerlendirmesi. Drive notları ve TUS odaklı deneme sınavlarıyla hazırlığınızı tamamlayın.
                </p>
              </div>

              <div className="w-full shrink-0 lg:max-w-sm">
                <CardButtons driveHref={DRIVE_LINKS.final} testHref={TEST_LINKS.final} testLabel="MOD Diamond Testler" inverted />
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0a0a0a] py-12 text-center mt-auto">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} Modern Doktorlar Birliği — 1. Sınıf Temel Bilimler Eğitim Portalı
          </p>
          <p className="mt-2 text-xs tracking-wide text-slate-400 uppercase">
            Muhammed Akif Yıldız tarafından tasarlanmıştır
          </p>
          <p className="mt-4 text-sm font-serif italic text-slate-400 dark:text-slate-500">
            "Ne notumuz ne MOD'umuz düşsün."
          </p>

          <div className="mt-6 flex justify-center">
            <a 
              href="https://www.instagram.com/mod.birligi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors"
            >
              <div className="rounded-full bg-slate-100 dark:bg-slate-900 p-2 group-hover:bg-pink-50 dark:group-hover:bg-pink-500/10 transition-colors">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-semibold tracking-wide">@mod.birligi</span>
            </a>
          </div>
        </div>
      </footer>

    </main>
  );
}