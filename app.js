const GITHUB_USER = "merakediyoruzcom";
const SELF_REPO = "merakediyoruz";

const CATEGORIES = [
  { id: "all", label: "Tümü" },
  { id: "egitim", label: "Eğitim & YKS" },
  { id: "bilsem", label: "BİLSEM & Oyunlar" },
  { id: "kariyer", label: "Kariyer & Simülasyon" },
  { id: "araclar", label: "Okul & Araçlar" },
  { id: "kurgu", label: "Evren & Kurgu" }
];

// Curated display titles, clean Turkish descriptions, and categories for known repos.
// Any future repository added to GitHub is automatically categorized by keywords.
const CURATED_META = {
  "bilsem-kasifi": {
    title: "BİLSEM Kaşifi",
    category: "bilsem",
    description: "1, 2 ve 3. sınıf görsel zeka ve tablet sınavı stüdyosu (React, TypeScript ve SVG)."
  },
  "bilsem-atolyesi": {
    title: "BİLSEM Atölyesi",
    category: "bilsem",
    description: "1, 2 ve 3. sınıf genel zihinsel yetenek hazırlık platformu."
  },
  "tahminci": {
    title: "Tahminci",
    category: "bilsem",
    description: "Türkçe Fermi tahmin oyunu: 6 kategoride 36 soru, adım adım çözümler ve çevrimdışı PWA."
  },
  "cay-ocagi": {
    title: "Çay Ocağı 3D",
    category: "bilsem",
    description: "3D çarşı atmosferinde mobil ve PC çay ocağı işletme oyunu (Three.js, Web Audio, PWA)."
  },
  "zeka-arcade-pwa": {
    title: "Zeka Arcade",
    category: "bilsem",
    description: "Her yaşa uygun 4'lü zeka ve eğitici arcade PWA oyun merkezi."
  },
  "minik-astronot-pwa": {
    title: "Minik Astronot",
    category: "bilsem",
    description: "4 yaş çocuklar için Türkçe sesli, çevrimdışı PWA uzay ve roket oyunu."
  },
  "bilirkisi-baki": {
    title: "Bilirkişi Baki: Dijital Kadı",
    category: "bilsem",
    description: "Sosyal tartışma ve çiftler tahkim divanı etkileşimli web uygulaması."
  },
  "yks-program-rehberi": {
    title: "YKS Program Rehberi",
    category: "egitim",
    description: "Genel kullanıma açık YKS çalışma programı rehberi, 50/10 odak sayacı ve haftalık program sihirbazı."
  },
  "rehber-ai-web": {
    title: "RehberAI Web Portalı",
    category: "egitim",
    description: "YKS 2026–2027 puan ve sıralama motoru, YKS/LGS program robotu ve dijital rehberlik portalı."
  },
  "yks-puan-hesaplama": {
    title: "YKS Puan & Sıralama Robotu",
    category: "egitim",
    description: "TYT, AYT ve YDT puan hesaplama ile 5 yıllık karşılaştırmalı sıralama robotu."
  },
  "yks-calisma-programi": {
    title: "YKS Çalışma Programı",
    category: "egitim",
    description: "Haftalık soru takibi ve boş A4 yazdırılabilir çalışma programı şablonu."
  },
  "kpss-tercih-robotu": {
    title: "ÖSYM KPSS Tercih Robotu",
    category: "egitim",
    description: "Nitelik kodu (VEYA/VE) kontrolü, taban puan analizi, 30 tercih sepeti ve tek dosya HTML çıktısı."
  },
  "yks-2027-sunum": {
    title: "2027 YKS Sinematik Sunum",
    category: "egitim",
    description: "2027 YKS ve TYT sinematik sunumu, puan ve eksik konu hesaplayıcı ile 2018–2026 strateji rehberi."
  },
  "rehberlik-servisi": {
    title: "Dijital Rehberlik Servisi",
    category: "egitim",
    description: "Devlet okulları ve rehberlik servisleri için tamamen yerel, ücretsiz ve MEB e-Rehberlik uyumlu PDR sistemi."
  },
  "yks-pusulasi": {
    title: "YKS Başarı Pusulası",
    category: "egitim",
    description: "Prezi tarzı 3 katmanlı etkileşimli Semantic Zoom web sunumu."
  },
  "yks-veriyle-okumak": {
    title: "YKS'yi Veriyle Okumak",
    category: "egitim",
    description: "38 slaytlık etkileşimli sunum, ÖSYM ve YÖK Atlas veri analizi ve tercih rehberi."
  },
  "4006b-projeleri": {
    title: "TÜBİTAK 4006-B Projeleri",
    category: "egitim",
    description: "Bilim fuarı alt projeleri: fuar posterleri, etkileşimli analiz panelleri, anket formları ve resmi tablolar."
  },
  "kariyer-yolu": {
    title: "Kariyer Yolu",
    category: "kariyer",
    description: "Seçmeden önce bir günlüğüne yaşa: 13 meslekli etkileşimli kariyer simülasyonu."
  },
  "kozmik-kariyer": {
    title: "Kozmik Kariyer (RIASEC)",
    category: "kariyer",
    description: "Holland (RIASEC) oyunlaştırılmış 2D uzay görevi, kart kaydırma testi ve Android APK."
  },
  "mission-future-v2": {
    title: "Mission: Future v2",
    category: "kariyer",
    description: "2085 Proxima B Nova-X koloni simülasyonu ve Gölge Veri (Shadow Data) odaklı karakter analizi."
  },
  "mission-future": {
    title: "Mission: Future",
    category: "kariyer",
    description: "Oyunlaştırılmış PKYS karakter analizi ve TÜBİTAK 4006 projesi."
  },
  "ege-dogu-akdeniz-atlasi": {
    title: "Ege & Doğu Akdeniz Atlası",
    category: "kariyer",
    description: "Deniz yetki alanları etkileşimli atlası: 6/12 mil karasuları simülatörü, Mavi Vatan ve 2019–2020 anlaşmaları."
  },
  "medeniyet-takvimi": {
    title: "Medeniyet Takvimi",
    category: "kariyer",
    description: "Kış gündönümü ve M.Ö. 3200 yazının icadı milatlı 13 aylık astronomik takvim (Web, PWA, Android)."
  },
  "kelebek-sinav-sistemi": {
    title: "Kelebek Sınav Dağıtım Sistemi",
    category: "araclar",
    description: "MEB liseleri ve ortaokulları için e-Okul uyumlu masaüstü kelebek sınav dağıtım uygulaması (Python)."
  },
  "okul-yonetim-sistemi": {
    title: "Okul Yönetim Sistemi",
    category: "araclar",
    description: "Çevrimdışı Türkçe okul yönetim sistemi (Node.js 22 ve SQLite, sıfır harici bağımlılık)."
  },
  "tidly-notebook": {
    title: "Tidly Notebook",
    category: "araclar",
    description: "TiddlyWiki5 esinli tek dosyalık, çevrimdışı kişisel wiki (Öğretmen, Doktor, Şef ve Öğrenci sürümleri)."
  },
  "tubeflow-youtube-downloader": {
    title: "TubeFlow Downloader",
    category: "araclar",
    description: "Modern YouTube video ve müzik indirici (CustomTkinter, kuyruk/geçmiş ve mobil QR sunucu)."
  },
  "jupiter-kanonu": {
    title: "Jüpiter Kanonu",
    category: "kurgu",
    description: "Jüpiter gaz devi, uyduları ve Dünya portalları üzerine çoklu-evren kanonu, haritalar ve öyküler."
  },
  "orta-dunya-deneysel-hikayeler": {
    title: "Orta Dünya Deneysel Hikâyeler",
    category: "kurgu",
    description: "Yüzüklerin Efendisi evreni için yazılmış deneysel Dördüncü Çağ hikâyeleri."
  },
  "rezonans-evreni": {
    title: "Rezonans Evreni",
    category: "kurgu",
    description: "Dalga Üçlemesi, Aetheron Serisi, yan öyküler, çizgi roman senaryoları ve Galaktik Çağ antolojisi."
  }
};

// Static snapshot embedded so the page renders instantaneously and works offline or under API limits.
const SNAPSHOT_REPOS = [
  { name: "bilsem-kasifi", description: "BİLSEM Kaşifi — 1, 2 ve 3. Sınıf Görsel Zeka & Tablet Sınavı Stüdyosu (React + TypeScript + SVG)", html_url: "https://github.com/merakediyoruzcom/bilsem-kasifi", homepage: "https://merakediyoruzcom.github.io/bilsem-kasifi/", language: "TypeScript", fork: false, has_pages: true, updated_at: "2026-12-17T07:39:22Z" },
  { name: "yks-program-rehberi", description: "Rehberlik Servisi - Genel kullanima acik YKS calisma programi rehberi, 50/10 odak sayaci ve interaktif haftalik program sihirbazi", html_url: "https://github.com/merakediyoruzcom/yks-program-rehberi", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-14T09:33:11Z" },
  { name: "rehber-ai-web", description: "RehberAI - YKS 2026-2027 Puan & Siralama Motoru, YKS/LGS Program Robotu ve Dijital Rehberlik Portali", html_url: "https://github.com/merakediyoruzcom/rehber-ai-web", homepage: null, language: "HTML", fork: false, has_pages: true, updated_at: "2026-12-14T09:31:19Z" },
  { name: "yks-puan-hesaplama", description: "Rehberlik Servisi - YKS (TYT, AYT, YDT) Puan ve 5 Yillik Karsilastirmali Siralama Hesaplama Robotu", html_url: "https://github.com/merakediyoruzcom/yks-puan-hesaplama", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-14T09:26:39Z" },
  { name: "yks-calisma-programi", description: "YKS Çalışma Programı, Haftalık Soru Takibi ve Boş A4 Yazdırılabilir Şablon", html_url: "https://github.com/merakediyoruzcom/yks-calisma-programi", homepage: null, language: "HTML", fork: false, has_pages: false, updated_at: "2026-12-14T09:22:05Z" },
  { name: "kpss-tercih-robotu", description: "ÖSYM KPSS tercih robotu: nitelik kodu (VEYA/VE) kontrolü, taban puan analizi, 30 tercih sepeti ve tek dosya HTML çıktısı.", html_url: "https://github.com/merakediyoruzcom/kpss-tercih-robotu", homepage: null, language: "HTML", fork: false, has_pages: false, updated_at: "2026-12-09T11:34:01Z" },
  { name: "tahminci", description: "Tahminci - Turkce Fermi Tahmin Oyunu (6 kategoride 36 soru, adim adim Fermi cozumleri, cevrimdisi PWA)", html_url: "https://github.com/merakediyoruzcom/tahminci", homepage: "https://merakediyoruzcom.github.io/tahminci/", language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-12-09T11:00:23Z" },
  { name: "jupiter-kanonu", description: "Jüpiter Gaz Devi, uyduları ve Dünya portalları üzerine çoklu-evren kanonu, haritalar ve öyküler", html_url: "https://github.com/merakediyoruzcom/jupiter-kanonu", homepage: null, language: null, fork: false, has_pages: false, updated_at: "2026-12-09T10:51:52Z" },
  { name: "4006b-projeleri", description: "TÜBİTAK 4006-B Bilim Fuarı alt projeleri: fuar posterleri, etkileşimli analiz panelleri, anket/ölçek formları ve resmi tablolar", html_url: "https://github.com/merakediyoruzcom/4006b-projeleri", homepage: null, language: "HTML", fork: false, has_pages: false, updated_at: "2026-12-09T10:44:51Z" },
  { name: "kelebek-sinav-sistemi", description: "MEB liseleri ve ortaokulları için e-Okul uyumlu, modern arayüzlü masaüstü Kelebek Sınav Dağıtım Sistemi", html_url: "https://github.com/merakediyoruzcom/kelebek-sinav-sistemi", homepage: null, language: "Python", fork: false, has_pages: false, updated_at: "2026-12-09T10:39:34Z" },
  { name: "ege-dogu-akdeniz-atlasi", description: "Ege ve Dogu Akdeniz Deniz Yetki Alanlari Interaktif Atlasi — 6/12 mil karasulari simulatoru, Sevilla Haritasi, Mavi Vatan ve 2019-2020 anlasmalari", html_url: "https://github.com/merakediyoruzcom/ege-dogu-akdeniz-atlasi", homepage: "https://merakediyoruzcom.github.io/ege-dogu-akdeniz-atlasi/", language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-12-09T10:33:18Z" },
  { name: "bilirkisi-baki", description: "Bilirkisi Baki: Dijital Kadi - Sosyal Tartisma ve Ciftler Tahkim Divani", html_url: "https://github.com/merakediyoruzcom/bilirkisi-baki", homepage: "https://merakediyoruzcom.github.io/bilirkisi-baki/", language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-12-09T09:53:49Z" },
  { name: "orta-dunya-deneysel-hikayeler", description: "Yuzuklerin Efendisi (LOTR) evreni icin yazilmis deneysel Dorduncu Cag hikayeleri", html_url: "https://github.com/merakediyoruzcom/orta-dunya-deneysel-hikayeler", homepage: null, language: null, fork: false, has_pages: false, updated_at: "2026-12-09T09:13:25Z" },
  { name: "rezonans-evreni", description: "Rezonans Evreni — Dalga Uclemesi, Aetheron Serisi, Spin-Off Oykuler, Cizgi Roman Senaryolari ve Galaktik Cag Antolojisi", html_url: "https://github.com/merakediyoruzcom/rezonans-evreni", homepage: null, language: null, fork: false, has_pages: false, updated_at: "2026-12-08T09:24:39Z" },
  { name: "kariyer-yolu", description: "Kariyer Yolu — Seçmeden önce bir günlüğüne yaşa. 13 meslekli etkileşimli kariyer simülasyonu.", html_url: "https://github.com/merakediyoruzcom/kariyer-yolu", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-08T09:16:04Z" },
  { name: "tubeflow-youtube-downloader", description: "Modern YouTube Video & Music Downloader (CustomTkinter + Queue/History + Embedded Mobile QR Server)", html_url: "https://github.com/merakediyoruzcom/tubeflow-youtube-downloader", homepage: null, language: "Python", fork: false, has_pages: false, updated_at: "2026-12-08T07:28:15Z" },
  { name: "zeka-arcade-pwa", description: "Her yasa uygun 4'lu zeka ve egitici arcade PWA oyun merkezi", html_url: "https://github.com/merakediyoruzcom/zeka-arcade-pwa", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-08T07:27:29Z" },
  { name: "minik-astronot-pwa", description: "4 yas cocuklar icin Turkce sesli, cevrimdisi PWA uzay ve roket oyunu", html_url: "https://github.com/merakediyoruzcom/minik-astronot-pwa", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-08T07:15:26Z" },
  { name: "yks-2027-sunum", description: "2027 YKS ve TYT sinematik sunum, puan/eksik konu hesaplayıcı, yapılandırılmış veri seti ve strateji rehberi (2018-2026)", html_url: "https://github.com/merakediyoruzcom/yks-2027-sunum", homepage: null, language: "HTML", fork: false, has_pages: true, updated_at: "2026-12-03T07:42:33Z" },
  { name: "mission-future-v2", description: "2085 Proxima B Nova-X Koloni Simülasyonu & Gölge Veri (Shadow Data) Odaklı Karakter Analizi", html_url: "https://github.com/merakediyoruzcom/mission-future-v2", homepage: "https://merakediyoruzcom.github.io/mission-future-v2/", language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-12-02T07:47:18Z" },
  { name: "okul-yonetim-sistemi", description: "Çevrimdışı Türkçe Okul Yönetim Sistemi (Node.js 22 + SQLite, sıfır bağımlılık)", html_url: "https://github.com/merakediyoruzcom/okul-yonetim-sistemi", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-12-01T11:53:16Z" },
  { name: "rehberlik-servisi", description: "Devlet okulları ve rehberlik servisleri için %100 yerel, ücretsiz ve MEB e-Rehberlik uyumlu dijital PDR sistemi.", html_url: "https://github.com/merakediyoruzcom/rehberlik-servisi", homepage: null, language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-11-28T11:26:01Z" },
  { name: "bilsem-atolyesi", description: "BİLSEM Atölyesi — 1., 2. ve 3. Sınıf Genel Zihinsel Yetenek Platformu", html_url: "https://github.com/merakediyoruzcom/bilsem-atolyesi", homepage: null, language: "TypeScript", fork: false, has_pages: true, updated_at: "2026-11-27T21:04:48Z" },
  { name: "yks-pusulasi", description: "YKS Basari Pusulasi - Prezi tarzi 3 katmanli interaktif Semantic Zoom web sunumu", html_url: "https://github.com/merakediyoruzcom/yks-pusulasi", homepage: "https://merakediyoruzcom.github.io/yks-pusulasi/", language: "HTML", fork: false, has_pages: true, updated_at: "2026-11-27T20:59:59Z" },
  { name: "kozmik-kariyer", description: "Holland (RIASEC) oyunlastirilmis 2D uzay gorevi, kart kaydirma testi ve Android APK", html_url: "https://github.com/merakediyoruzcom/kozmik-kariyer", homepage: null, language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-11-27T19:54:29Z" },
  { name: "cay-ocagi", description: "3D çarşı atmosferinde Mobil & PC Çay Ocağı işletme oyunu (Three.js + Web Audio + PWA)", html_url: "https://github.com/merakediyoruzcom/cay-ocagi", homepage: "https://merakediyoruzcom.github.io/cay-ocagi/", language: "HTML", fork: false, has_pages: true, updated_at: "2026-11-24T20:44:40Z" },
  { name: "yks-veriyle-okumak", description: "YKS'yi Veriyle Okumak (2025-2026-2027) - 38 slaytlik interaktif sunum, OSYM ve YOK Atlas veri analizi ve tercih rehberi", html_url: "https://github.com/merakediyoruzcom/yks-veriyle-okumak", homepage: null, language: "HTML", fork: false, has_pages: true, updated_at: "2026-11-24T11:04:31Z" },
  { name: "medeniyet-takvimi", description: "Kış Gündönümü ve M.Ö. 3200 Yazının İcadı milatlı 13 aylık astronomik takvim — Web, PWA ve Android APK", html_url: "https://github.com/merakediyoruzcom/medeniyet-takvimi", homepage: null, language: "TypeScript", fork: false, has_pages: true, updated_at: "2026-11-24T10:41:10Z" },
  { name: "mission-future", description: "Mission: Future — Oyunlaştırılmış PKYS Karakter Analizi ve TÜBİTAK 4006 Projesi", html_url: "https://github.com/merakediyoruzcom/mission-future", homepage: null, language: "JavaScript", fork: false, has_pages: false, updated_at: "2026-11-24T10:39:47Z" },
  { name: "tidly-notebook", description: "Single-file, offline-first, mobile-friendly personal wiki inspired by TiddlyWiki5", html_url: "https://github.com/merakediyoruzcom/tidly-notebook", homepage: null, language: "JavaScript", fork: false, has_pages: true, updated_at: "2026-11-24T10:31:39Z" },
  { name: "umutsahintr.github.io", description: "Kişisel web sayfası (Fork)", html_url: "https://github.com/merakediyoruzcom/umutsahintr.github.io", homepage: "https://umutsahintr.github.io/", language: null, fork: true, has_pages: false, updated_at: "2026-12-14T07:47:25Z" },
  { name: "ATAM-Okul-Zili", description: "Resmi ve özel okullar için gelişmiş zil ve siren uygulaması.", html_url: "https://github.com/merakediyoruzcom/ATAM-Okul-Zili", homepage: null, language: "Kotlin", fork: true, has_pages: false, updated_at: "2026-12-01T12:59:11Z" },
  { name: "sast-skills", description: "Collection of agent skills that turn your AI coder into a SAST scanner", html_url: "https://github.com/merakediyoruzcom/sast-skills", homepage: "", language: null, fork: true, has_pages: false, updated_at: "2026-04-06T06:46:45Z" }
];

const state = {
  repos: [],
  category: "all",
  query: "",
  onlyLive: false,
  includeForks: false,
  sort: "updated"
};

function inferCategory(repo) {
  if (CURATED_META[repo.name]?.category) {
    return CURATED_META[repo.name].category;
  }
  const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
  if (/(yks|kpss|lgs|rehber|pdr|4006|sunum|sinav|egitim)/.test(text)) return "egitim";
  if (/(bilsem|oyun|arcade|tahmin|astronot|cay-ocagi|game)/.test(text)) return "bilsem";
  if (/(kariyer|mission|atlas|takvim|simulasyon|riasec)/.test(text)) return "kariyer";
  if (/(evren|kanon|hikaye|oyku|roman|lotr)/.test(text)) return "kurgu";
  return "araclar";
}

function formatTitle(repoName) {
  if (CURATED_META[repoName]?.title) {
    return CURATED_META[repoName].title;
  }
  return repoName
    .split("-")
    .map((part) => (part ? part[0].toLocaleUpperCase("tr-TR") + part.slice(1) : ""))
    .join(" ");
}

function getLiveUrl(repo) {
  if (repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())) {
    return repo.homepage.trim();
  }
  if (repo.has_pages) {
    return `https://${GITHUB_USER}.github.io/${repo.name}/`;
  }
  return null;
}

function normalizeRepo(raw) {
  const curated = CURATED_META[raw.name];
  return {
    name: raw.name,
    title: formatTitle(raw.name),
    description: curated?.description || raw.description || "GitHub deposu üzerinde yayınlanan açık kaynak çalışma.",
    category: inferCategory(raw),
    language: raw.language || "Metin / Markdown",
    htmlUrl: raw.html_url,
    liveUrl: getLiveUrl(raw),
    fork: Boolean(raw.fork),
    updatedAt: raw.updated_at
  };
}

function categoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label || "Diğer";
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getBaseRepos() {
  return state.repos.filter((repo) => state.includeForks || !repo.fork);
}

function getFilteredRepos() {
  const q = state.query.trim().toLocaleLowerCase("tr-TR");
  const list = getBaseRepos().filter((repo) => {
    if (state.category !== "all" && repo.category !== state.category) return false;
    if (state.onlyLive && !repo.liveUrl) return false;
    if (!q) return true;
    const haystack = `${repo.title} ${repo.name} ${repo.description} ${repo.language} ${categoryLabel(repo.category)}`.toLocaleLowerCase("tr-TR");
    return haystack.includes(q);
  });

  if (state.sort === "name") {
    list.sort((a, b) => a.title.localeCompare(b.title, "tr-TR"));
  } else {
    list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }
  return list;
}

function renderStats() {
  const original = state.repos.filter((r) => !r.fork);
  const liveCount = original.filter((r) => Boolean(r.liveUrl)).length;
  const activeCats = new Set(original.map((r) => r.category)).size;

  document.getElementById("stat-total").textContent = String(original.length);
  document.getElementById("stat-live").textContent = String(liveCount);
  document.getElementById("stat-categories").textContent = String(activeCats);
}

function renderCategories() {
  const bar = document.getElementById("category-bar");
  const base = getBaseRepos();

  bar.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? base.length
        : base.filter((r) => r.category === cat.id).length;
    const pressed = state.category === cat.id ? "true" : "false";
    return `
      <button type="button" class="cat-btn" data-category="${cat.id}" aria-pressed="${pressed}">
        <span>${escapeHtml(cat.label)}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join("");
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const resultCount = document.getElementById("result-count");
  const filtered = getFilteredRepos();

  resultCount.textContent = `${filtered.length} çalışma gösteriliyor`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p>Arama veya filtre kriterlerine uyan bir çalışma bulunamadı.</p>
        <button type="button" class="btn-secondary" id="reset-filters-btn">Filtreleri Temizle</button>
      </div>
    `;
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
    return;
  }

  grid.innerHTML = filtered
    .map((repo) => {
      const liveBadge = repo.liveUrl ? `<span class="badge badge-live">Canlı</span>` : "";
      const forkBadge = repo.fork ? `<span class="badge">Fork</span>` : "";
      const liveAction = repo.liveUrl
        ? `<a class="card-btn card-btn-live" href="${escapeHtml(repo.liveUrl)}" target="_blank" rel="noopener noreferrer">
             <span>Canlı Aç</span>
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
           </a>`
        : "";

      return `
        <article class="project-card">
          <div>
            <div class="card-header">
              <span class="card-category">${escapeHtml(categoryLabel(repo.category))}</span>
              <div class="card-badges">
                ${liveBadge}
                ${forkBadge}
                <span class="badge">${escapeHtml(repo.language)}</span>
              </div>
            </div>
            <h2 class="card-title">${escapeHtml(repo.title)}</h2>
            <p class="card-slug">${escapeHtml(repo.name)}</p>
            <p class="card-desc">${escapeHtml(repo.description)}</p>
          </div>
          <div class="card-footer">
            <time class="card-date" datetime="${escapeHtml(repo.updatedAt)}">${escapeHtml(formatDate(repo.updatedAt))}</time>
            <div class="card-actions">
              ${liveAction}
              <a class="card-btn" href="${escapeHtml(repo.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function resetFilters() {
  state.category = "all";
  state.query = "";
  state.onlyLive = false;
  state.includeForks = false;
  state.sort = "updated";

  document.getElementById("search-input").value = "";
  document.getElementById("only-live-toggle").checked = false;
  document.getElementById("forks-toggle").checked = false;
  document.getElementById("sort-select").value = "updated";

  renderAll();
}

function renderAll() {
  renderStats();
  renderCategories();
  renderProjects();
}

async function syncFromGitHub() {
  const syncNote = document.getElementById("sync-note");
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Beklenmeyen API yanıtı");

    state.repos = data
      .filter((r) => r.name !== SELF_REPO && !r.archived)
      .map(normalizeRepo);

    renderAll();
    syncNote.textContent = "GitHub ile canlı senkronize edildi";
  } catch {
    syncNote.textContent = "Yerel arşiv anlık görüntüsü kullanılıyor";
  }
}

function initTheme() {
  const saved = localStorage.getItem("merakediyoruz-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  applyTheme(initial);

  const btn = document.getElementById("theme-toggle");
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("merakediyoruz-theme", next);
    applyTheme(next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const isDark = theme === "dark";
  btn.setAttribute("aria-label", isDark ? "Açık temaya geç" : "Koyu temaya geç");
  btn.innerHTML = isDark
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

function initEvents() {
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderProjects();
  });

  document.getElementById("only-live-toggle").addEventListener("change", (e) => {
    state.onlyLive = e.target.checked;
    renderProjects();
  });

  document.getElementById("forks-toggle").addEventListener("change", (e) => {
    state.includeForks = e.target.checked;
    renderCategories();
    renderProjects();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProjects();
  });

  document.getElementById("category-bar").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategories();
    renderProjects();
  });
}

function init() {
  initTheme();
  state.repos = SNAPSHOT_REPOS.map(normalizeRepo);
  initEvents();
  renderAll();
  syncFromGitHub();
}

document.addEventListener("DOMContentLoaded", init);
