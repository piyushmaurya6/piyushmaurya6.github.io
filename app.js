(() => {
  const APPS = {
    fluxget: {
      name: "FluxGet Download Accelerator",
      version: "v1.1.0",
      desc: "8x dynamic range segmentation, auto-closing popup, and Chrome MV3 bridge.",
      img: "assets/fluxget-preview.png",
      alt: "FluxGet multi-connection download manager desktop interface",
      page: "https://piyushmaurya6.github.io/fluxget/"
    },
    flowdl: {
      name: "Master Downloader & FlowDL",
      version: "v1.1.0",
      desc: "Tauri v2 YouTube 4K/8K HDR studio, Instagram Carousels, and lossless FLAC converter.",
      img: "assets/flowdl-preview.png",
      alt: "Master Downloader and FlowDL Studio on Windows 11",
      page: "https://piyushmaurya6.github.io/master-downloader/"
    },
    winflow: {
      name: "WinFlow AI Voice Dictation",
      version: "v1.4.1",
      desc: "Press Alt+X in any app for 0.8s Hinglish, Hindi, or English voice typing with offline fallback.",
      img: "assets/winflow-preview.png",
      alt: "WinFlow AI Voice Dictation interface",
      page: "https://piyushmaurya6.github.io/winflow/"
    },
    wincrate: {
      name: "WinCrate Software Repackager",
      version: "v1.1.0",
      desc: "Extract installed Windows apps into standalone zero-dependency Setup .exe installers offline.",
      img: "assets/wincrate-preview.png",
      alt: "WinCrate 3-column repackager workbench",
      page: "https://piyushmaurya6.github.io/wincrate/"
    }
  };

  const REPOS = ["fluxget", "master-downloader", "winflow", "wincrate"];

  const switcherBtns = document.querySelectorAll("#hero-switcher [data-hero-app]");
  const heroImg = document.getElementById("hero-app-img");
  const heroName = document.getElementById("hero-app-name");
  const heroDesc = document.getElementById("hero-app-desc");
  const heroVer = document.getElementById("hero-app-version");
  const heroLink = document.getElementById("hero-app-link");

  function setHeroApp(key) {
    const app = APPS[key];
    if (!app) return;
    heroImg.src = app.img;
    heroImg.alt = app.alt;
    heroName.textContent = app.name;
    heroDesc.textContent = app.desc;
    heroVer.textContent = app.version;
    heroLink.href = app.page;

    switcherBtns.forEach((btn) => {
      const active = btn.dataset.heroApp === key;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.classList.toggle("key--active", active);
    });
  }

  switcherBtns.forEach((btn) => {
    btn.addEventListener("click", () => setHeroApp(btn.dataset.heroApp));
  });

  // Category filter tray
  const filterBtns = document.querySelectorAll("#category-filter [data-filter]");
  const cards = document.querySelectorAll("#apps-grid .app-panel");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b.dataset.filter === cat;
        b.setAttribute("aria-selected", active ? "true" : "false");
        b.classList.toggle("key--active", active);
      });
      cards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.hidden = !show;
      });
    });
  });

  // Non-blocking GitHub latest release hydration
  REPOS.forEach(async (repo) => {
    try {
      const res = await fetch(`https://api.github.com/repos/piyushmaurya6/${repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const rel = await res.json();
      const tag = rel.tag_name ? String(rel.tag_name) : "";
      if (tag) {
        document.querySelectorAll(`[data-ver-for="${repo}"]`).forEach((el) => {
          el.textContent = tag.startsWith("v") ? tag : `v${tag}`;
        });
        const mapKey = repo === "master-downloader" ? "flowdl" : repo;
        if (APPS[mapKey]) APPS[mapKey].version = tag;
      }
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const preferred =
        assets.find((a) => /setup\.exe$/i.test(a.name) && (repo !== "master-downloader" || /flowdl/i.test(a.name))) ||
        assets.find((a) => /setup.*\.exe$/i.test(a.name)) ||
        assets.find((a) => /\.exe$/i.test(a.name));
      if (preferred && preferred.browser_download_url) {
        document.querySelectorAll(`[data-dl-for="${repo}"]`).forEach((el) => {
          el.href = preferred.browser_download_url;
        });
      }
    } catch (_) {
      // Static fallback versions remain untouched when offline
    }
  });
})();
