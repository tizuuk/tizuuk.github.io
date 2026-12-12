/* ============================================================================
   PERSONAL BIO-LINK SITE — GitHub Pages + GitHub API Owner Studio
   ============================================================================ */

(function () {
  "use strict";

  const CFG = Object.assign(
    { GITHUB_OWNER: "", GITHUB_REPO: "", GITHUB_BRANCH: "main" },
    window.SITE_CONFIG || {}
  );

  // Auto-detect GitHub owner/repo when hosted on *.github.io
  function detectGitHubRepo() {
    let owner = (CFG.GITHUB_OWNER || "").trim();
    let repo = (CFG.GITHUB_REPO || "").trim();
    const branch = (CFG.GITHUB_BRANCH || "main").trim();

    if (!owner && window.location.hostname.endsWith(".github.io")) {
      owner = window.location.hostname.replace(/\.github\.io$/, "");
      const pathSeg = window.location.pathname.replace(/^\/+|\/+$/g, "").split("/")[0];
      repo = pathSeg || (owner + ".github.io");
    }
    return { owner, repo, branch };
  }

  // ==========================================================================
  // PRESET THEMES & SOCIAL PLATFORMS
  // ==========================================================================

  const PRESET_THEMES = [
    {
      id: "midnight-glass",
      name: "Midnight Glass",
      config: {
        bgType: "gradient",
        bgColor: "#0b0d14",
        grad1: "#0f172a",
        grad2: "#1e1b4b",
        grad3: "#090d16",
        gradAngle: 135,
        bgImage: "",
        bgBlur: 0,
        bgDim: 35,
        effect: "stars",
        cardColor: "#111827",
        cardOpacity: 65,
        cardBlur: 18,
        cardRadius: 24,
        borderColor: "#ffffff",
        borderOpacity: 16,
        accentColor: "#818cf8",
        textColor: "#f8fafc",
        subtextColor: "#94a3b8",
        font: "'Inter', sans-serif",
        avatarShape: "circle",
        avatarRing: "accent",
        btnStyle: "glass",
        btnRadius: 14
      }
    },
    {
      id: "cyber-neon",
      name: "Cyber Neon",
      config: {
        bgType: "gradient",
        bgColor: "#07040f",
        grad1: "#090418",
        grad2: "#240a34",
        grad3: "#051923",
        gradAngle: 145,
        bgImage: "",
        bgBlur: 0,
        bgDim: 40,
        effect: "fireflies",
        cardColor: "#0d091a",
        cardOpacity: 74,
        cardBlur: 16,
        cardRadius: 20,
        borderColor: "#f43f5e",
        borderOpacity: 45,
        accentColor: "#f43f5e",
        textColor: "#fdf4ff",
        subtextColor: "#e879f9",
        font: "'Space Grotesk', sans-serif",
        avatarShape: "squircle",
        avatarRing: "rainbow",
        btnStyle: "neon",
        btnRadius: 14
      }
    },
    {
      id: "sakura-dream",
      name: "Sakura Dream",
      config: {
        bgType: "gradient",
        bgColor: "#fce7f3",
        grad1: "#fbcfe8",
        grad2: "#e9d5ff",
        grad3: "#fde68a",
        gradAngle: 150,
        bgImage: "",
        bgBlur: 0,
        bgDim: 0,
        effect: "snow",
        cardColor: "#ffffff",
        cardOpacity: 68,
        cardBlur: 20,
        cardRadius: 28,
        borderColor: "#ffffff",
        borderOpacity: 75,
        accentColor: "#ec4899",
        textColor: "#3b0764",
        subtextColor: "#7e22ce",
        font: "'Comfortaa', cursive",
        avatarShape: "circle",
        avatarRing: "accent",
        btnStyle: "glass",
        btnRadius: 999
      }
    },
    {
      id: "emerald-forest",
      name: "Emerald Forest",
      config: {
        bgType: "gradient",
        bgColor: "#051b14",
        grad1: "#022c22",
        grad2: "#064e3b",
        grad3: "#091512",
        gradAngle: 140,
        bgImage: "",
        bgBlur: 0,
        bgDim: 30,
        effect: "fireflies",
        cardColor: "#06231c",
        cardOpacity: 72,
        cardBlur: 16,
        cardRadius: 22,
        borderColor: "#34d399",
        borderOpacity: 28,
        accentColor: "#10b981",
        textColor: "#ecfdf5",
        subtextColor: "#6ee7b7",
        font: "'Rubik', sans-serif",
        avatarShape: "circle",
        avatarRing: "accent",
        btnStyle: "glass",
        btnRadius: 14
      }
    },
    {
      id: "sunset-vapor",
      name: "Sunset Vapor",
      config: {
        bgType: "gradient",
        bgColor: "#1a1033",
        grad1: "#ff5f6d",
        grad2: "#845ec2",
        grad3: "#1c1240",
        gradAngle: 160,
        bgImage: "",
        bgBlur: 0,
        bgDim: 22,
        effect: "orbs",
        cardColor: "#140d29",
        cardOpacity: 62,
        cardBlur: 22,
        cardRadius: 26,
        borderColor: "#fbbf24",
        borderOpacity: 30,
        accentColor: "#fb7185",
        textColor: "#fff7ed",
        subtextColor: "#fed7aa",
        font: "'Space Grotesk', sans-serif",
        avatarShape: "squircle",
        avatarRing: "rainbow",
        btnStyle: "glass",
        btnRadius: 14
      }
    },
    {
      id: "snow-minimal",
      name: "Snow Minimal",
      config: {
        bgType: "gradient",
        bgColor: "#f1f5f9",
        grad1: "#f8fafc",
        grad2: "#e2e8f0",
        grad3: "#f1f5f9",
        gradAngle: 135,
        bgImage: "",
        bgBlur: 0,
        bgDim: 0,
        effect: "none",
        cardColor: "#ffffff",
        cardOpacity: 92,
        cardBlur: 10,
        cardRadius: 24,
        borderColor: "#94a3b8",
        borderOpacity: 25,
        accentColor: "#2563eb",
        textColor: "#0f172a",
        subtextColor: "#64748b",
        font: "'Inter', sans-serif",
        avatarShape: "circle",
        avatarRing: "solid",
        btnStyle: "solid",
        btnRadius: 14
      }
    },
    {
      id: "retro-terminal",
      name: "Retro Terminal",
      config: {
        bgType: "solid",
        bgColor: "#040a06",
        grad1: "#040a06",
        grad2: "#071a0e",
        grad3: "#020604",
        gradAngle: 180,
        bgImage: "",
        bgBlur: 0,
        bgDim: 40,
        effect: "matrix",
        cardColor: "#05120a",
        cardOpacity: 84,
        cardBlur: 8,
        cardRadius: 8,
        borderColor: "#22c55e",
        borderOpacity: 55,
        accentColor: "#22c55e",
        textColor: "#dcfce7",
        subtextColor: "#4ade80",
        font: "'JetBrains Mono', monospace",
        avatarShape: "square",
        avatarRing: "accent",
        btnStyle: "outline",
        btnRadius: 6
      }
    },
    {
      id: "royal-gold",
      name: "Royal Gold",
      config: {
        bgType: "gradient",
        bgColor: "#09090b",
        grad1: "#18181b",
        grad2: "#09090b",
        grad3: "#1c1507",
        gradAngle: 135,
        bgImage: "",
        bgBlur: 0,
        bgDim: 20,
        effect: "stars",
        cardColor: "#121110",
        cardOpacity: 78,
        cardBlur: 18,
        cardRadius: 20,
        borderColor: "#eab308",
        borderOpacity: 40,
        accentColor: "#eab308",
        textColor: "#fefce8",
        subtextColor: "#d6b868",
        font: "'Playfair Display', serif",
        avatarShape: "circle",
        avatarRing: "accent",
        btnStyle: "outline",
        btnRadius: 14
      }
    }
  ];

  const ICON_COPY = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
  const ICON_ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;

  const PLATFORMS = [
    {
      id: "telegram",
      name: "Telegram",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21.93 3.24a1.2 1.2 0 0 0-1.26-.17L2.5 10.22a1.15 1.15 0 0 0 .06 2.16l4.46 1.48 1.72 5.38a1 1 0 0 0 1.67.4l2.52-2.44 4.53 3.33a1.2 1.2 0 0 0 1.88-.72l3.02-15.2a1.2 1.2 0 0 0-.43-1.37Zm-4.27 4.2-7.43 6.72-.28 2.98-1.3-4.08 9.01-5.62Z"/></svg>`,
      placeholder: "https://t.me/username"
    },
    {
      id: "vk",
      name: "VK",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.78 17.5c-5.98 0-9.39-4.1-9.53-10.92h3c.1 5 2.3 7.12 4.05 7.56V6.58h2.83v4.31c1.73-.19 3.55-2.16 4.16-4.31h2.83c-.47 2.66-2.45 4.63-3.85 5.44 1.4.66 3.65 2.38 4.51 5.48h-3.12c-.67-2.08-2.33-3.69-4.55-3.91v3.91h-.33Z"/></svg>`,
      placeholder: "https://vk.com/username"
    },
    {
      id: "instagram",
      name: "Instagram",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
      placeholder: "https://instagram.com/username"
    },
    {
      id: "tiktok",
      name: "TikTok",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z"/></svg>`,
      placeholder: "https://tiktok.com/@username"
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.1 22 12 22 12s0-3.1-.42-4.81ZM10 15.2V8.8L15.6 12 10 15.2Z"/></svg>`,
      placeholder: "https://youtube.com/@channel"
    },
    {
      id: "discord",
      name: "Discord",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19.27 5.33A16.9 16.9 0 0 0 15.1 4c-.18.32-.39.75-.53 1.09a15.7 15.7 0 0 0-5.14 0C9.29 4.75 9.08 4.32 8.9 4a16.9 16.9 0 0 0-4.17 1.33C2.08 9.33 1.36 13.23 1.72 17.07a17.1 17.1 0 0 0 5.1 2.6c.41-.56.78-1.16 1.09-1.8-.6-.23-1.17-.51-1.71-.84.14-.11.28-.22.41-.34 3.3 1.54 6.89 1.54 10.16 0 .14.12.27.23.41.34-.54.33-1.11.61-1.71.84.31.64.68 1.24 1.09 1.8a17.1 17.1 0 0 0 5.1-2.6c.42-4.45-.72-8.31-2.39-11.74ZM8.68 14.7c-1 0-1.82-.93-1.82-2.06 0-1.14.8-2.07 1.82-2.07s1.83.93 1.82 2.07c0 1.13-.8 2.06-1.82 2.06Zm6.64 0c-1 0-1.82-.93-1.82-2.06 0-1.14.8-2.07 1.82-2.07s1.83.93 1.82 2.07c0 1.13-.8 2.06-1.82 2.06Z"/></svg>`,
      placeholder: "username (или ссылка на сервер)"
    },
    {
      id: "twitch",
      name: "Twitch",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.26 3 3 6.24v12.92h4.42V22l2.53-2.84h3.8L21 12.16V3H4.26Zm14.84 8.21-2.84 2.84h-4.42l-2.53 2.53v-2.53H5.84V4.9h13.26v6.31ZM15.63 7.1h-1.9v4.42h1.9V7.1Zm-4.42 0h-1.9v4.42h1.9V7.1Z"/></svg>`,
      placeholder: "https://twitch.tv/username"
    },
    {
      id: "steam",
      name: "Steam",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-9.95 9.05l5.36 2.22a2.84 2.84 0 0 1 1.6-.49l2.4-3.48v-.05a3.79 3.79 0 1 1 3.79 3.79h-.09l-3.42 2.44a2.84 2.84 0 0 1-5.58.78L2.24 14.6A10 10 0 1 0 12 2Zm-3.1 14.88-1.22-.5a2.13 2.13 0 0 0 3.92-1.18 2.13 2.13 0 0 0-2.13-2.13c-.15 0-.3.02-.44.05l1.26.52a1.56 1.56 0 1 1-1.39 3.24Zm6.3-5.14a2.53 2.53 0 1 0 0-5.06 2.53 2.53 0 0 0 0 5.06Zm0-4.12a1.59 1.59 0 1 1 0 3.18 1.59 1.59 0 0 1 0-3.18Z"/></svg>`,
      placeholder: "https://steamcommunity.com/id/..."
    },
    {
      id: "github",
      name: "GitHub",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"/></svg>`,
      placeholder: "https://github.com/username"
    },
    {
      id: "spotify",
      name: "Spotify",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.62.62 0 0 1-.86.2c-2.35-1.44-5.31-1.76-8.8-.96a.62.62 0 0 1-.28-1.22c3.82-.87 7.09-.5 9.73 1.12.3.18.39.57.21.86Zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.7-1.65-6.8-2.13-9.99-1.17a.78.78 0 1 1-.45-1.5c3.64-1.1 8.16-.57 11.25 1.33.37.23.49.71.26 1.08Zm.11-2.84c-3.23-1.92-8.56-2.1-11.65-1.16a.94.94 0 0 1-.54-1.8c3.54-1.07 9.43-.87 13.15 1.34a.94.94 0 0 1-.96 1.62Z"/></svg>`,
      placeholder: "https://open.spotify.com/..."
    },
    {
      id: "x",
      name: "X / Twitter",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>`,
      placeholder: "https://x.com/username"
    },
    {
      id: "custom",
      name: "Сайт / Другое",
      icon: `<svg class="platform-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z"/></svg>`,
      placeholder: "https://..."
    }
  ];

  function getDefaultThemeConfig() {
    return Object.assign({}, PRESET_THEMES[0].config);
  }

  function getDefaultProfile() {
    return {
      display_name: "tizuuk",
      handle: "@tizuuk",
      status_text: "В сети",
      location: "",
      bio: "Здесь собраны все мои соцсети и контакты",
      avatar_url: "",
      badges: [],
      links: [
        {
          id: "link-tg",
          platform: "telegram",
          title: "Telegram",
          subtitle: "Написать в личку",
          url: "https://t.me/tizuuk",
          copyOnly: false
        },
        {
          id: "link-dc",
          platform: "discord",
          title: "Discord",
          subtitle: "Нажми, чтобы скопировать ник",
          url: "tizuuk",
          copyOnly: true
        }
      ],
      theme_id: "midnight-glass",
      custom_theme: getDefaultThemeConfig(),
      saved_themes: []
    };
  }

  // ==========================================================================
  // UTILITIES
  // ==========================================================================

  function uid() {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^(https?:|mailto:|tg:)/i.test(trimmed)) return trimmed;
    if (/^[\w.-]+\.[a-z]{2,}/i.test(trimmed)) return "https://" + trimmed;
    return "";
  }

  function sanitizeImageUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    if (/^(https?:|data:image\/)/i.test(trimmed)) return trimmed;
    if (/^(?:\.\/)?assets\//i.test(trimmed)) {
      const cleanPath = trimmed.replace(/^\.\//, "");
      const repoInfo = (state && state.auth && state.auth.owner && state.auth.repo)
        ? state.auth
        : detectGitHubRepo();
      if (repoInfo.owner && repoInfo.repo) {
        return rawGitHubUrl(repoInfo.owner, repoInfo.repo, repoInfo.branch || "main", cleanPath);
      }
      return cleanPath;
    }
    return "";
  }

  function rawGitHubUrl(owner, repo, branch, path) {
    return `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${path}`;
  }

  function extractBase64FromDataUrl(dataUrl) {
    if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) return null;
    const commaIdx = dataUrl.indexOf(",");
    if (commaIdx === -1) return null;
    return dataUrl.slice(commaIdx + 1);
  }

  function hexToRgba(hex, alpha01) {
    let h = String(hex || "#111827").replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const num = parseInt(h, 16);
    if (isNaN(num)) return `rgba(17,24,39,${alpha01})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha01})`;
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function compressImageFile(file, maxW, maxH, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Не удалось прочитать файл"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Неподдерживаемый формат изображения"));
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          const ratio = Math.min(maxW / w, maxH / h, 1);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);

          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);

          const dataUrl = canvas.toDataURL("image/webp", quality);
          const base64 = dataUrl.split(",")[1];
          resolve({ dataUrl, base64 });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ==========================================================================
  // GITHUB REST API PUBLISHER
  // ==========================================================================

  const AUTH_STORAGE_KEY = "mybio_gh_auth_v1";
  const LOCAL_PROFILE_KEY = "mybio_local_profile_v1";

  function loadSavedAuth() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveAuth(authObj) {
    if (!authObj) localStorage.removeItem(AUTH_STORAGE_KEY);
    else localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authObj));
  }

  async function ghVerifyRepo(owner, repo, token) {
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json"
      }
    });
    if (res.status === 401) throw new Error("Неверный GitHub токен");
    if (res.status === 404) throw new Error("Репозиторий не найден или нет доступа у токена");
    if (!res.ok) throw new Error(`Ошибка GitHub API (${res.status})`);
    const data = await res.json();
    if (data.permissions && data.permissions.push === false) {
      throw new Error("У этого токена нет прав на запись (Contents: Read and write)");
    }
    return data;
  }

  async function ghGetFileSha(owner, repo, branch, path, token) {
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}?ref=${encodeURIComponent(branch)}`;
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json"
      }
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    const data = await res.json();
    return data.sha || null;
  }

  async function ghPutFile(owner, repo, branch, path, base64Content, message, token) {
    const sha = await ghGetFileSha(owner, repo, branch, path, token);
    const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`;
    const body = { message, content: base64Content, branch };
    if (sha) body.sha = sha;

    const res = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || `Не удалось сохранить ${path} (${res.status})`);
    }
    return res.json();
  }

  // ==========================================================================
  // CANVAS PARTICLE EFFECTS ENGINE
  // ==========================================================================

  class EffectsEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.mode = "none";
      this.accent = "#818cf8";
      this.raf = null;
      this.particles = [];
      this.matrixDrops = [];
      window.addEventListener("resize", () => this.resize());
    }

    setMode(mode, accent) {
      this.accent = accent || "#818cf8";
      if (this.mode === mode && this.raf) return;
      this.mode = mode || "none";
      this.stop();
      this.resize();
      if (this.mode === "none") {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        return;
      }
      this.initParticles();
      this.loop();
    }

    resize() {
      const rect = this.canvas.parentElement
        ? this.canvas.parentElement.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };
      this.canvas.width = Math.max(1, Math.floor(rect.width));
      this.canvas.height = Math.max(1, Math.floor(rect.height));
      if (this.mode === "matrix") {
        const cols = Math.ceil(this.canvas.width / 18);
        this.matrixDrops = Array.from({ length: cols }, () => Math.random() * -40);
      }
    }

    initParticles() {
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.particles = [];

      if (this.mode === "stars") {
        for (let i = 0; i < 85; i++) {
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.6 + 0.4,
            a: Math.random(),
            da: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
          });
        }
      } else if (this.mode === "snow") {
        for (let i = 0; i < 70; i++) {
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 3 + 1,
            vy: Math.random() * 1.2 + 0.5,
            vx: Math.random() * 0.6 - 0.3,
            a: Math.random() * 0.6 + 0.3
          });
        }
      } else if (this.mode === "fireflies") {
        for (let i = 0; i < 40; i++) {
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2.5 + 1.2,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7,
            phase: Math.random() * Math.PI * 2
          });
        }
      } else if (this.mode === "orbs") {
        for (let i = 0; i < 10; i++) {
          this.particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 65 + 35,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45
          });
        }
      } else if (this.mode === "matrix") {
        const cols = Math.ceil(w / 18);
        this.matrixDrops = Array.from({ length: cols }, () => Math.random() * -40);
      }
    }

    stop() {
      if (this.raf) {
        cancelAnimationFrame(this.raf);
        this.raf = null;
      }
    }

    loop() {
      this.draw();
      this.raf = requestAnimationFrame(() => this.loop());
    }

    draw() {
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;

      if (this.mode === "matrix") {
        ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = this.accent;
        ctx.font = "14px 'JetBrains Mono', monospace";
        const chars = "01アイウエオカキクケコサシスセソ";
        for (let i = 0; i < this.matrixDrops.length; i++) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          const x = i * 18;
          const y = this.matrixDrops[i] * 18;
          ctx.fillText(text, x, y);
          if (y > h && Math.random() > 0.975) this.matrixDrops[i] = 0;
          this.matrixDrops[i] += 0.55;
        }
        return;
      }

      ctx.clearRect(0, 0, w, h);

      if (this.mode === "stars") {
        for (const p of this.particles) {
          p.a += p.da;
          if (p.a <= 0.1 || p.a >= 1) p.da *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.a.toFixed(2)})`;
          ctx.fill();
        }
      } else if (this.mode === "snow") {
        for (const p of this.particles) {
          p.y += p.vy;
          p.x += p.vx;
          if (p.y > h) { p.y = -5; p.x = Math.random() * w; }
          if (p.x > w) p.x = 0;
          if (p.x < 0) p.x = w;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.a})`;
          ctx.fill();
        }
      } else if (this.mode === "fireflies") {
        for (const p of this.particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.03;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const glow = (Math.sin(p.phase) + 1) * 0.4 + 0.15;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba(this.accent, glow);
          ctx.shadowBlur = 12;
          ctx.shadowColor = this.accent;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      } else if (this.mode === "orbs") {
        for (const p of this.particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -p.r) p.x = w + p.r;
          if (p.x > w + p.r) p.x = -p.r;
          if (p.y < -p.r) p.y = h + p.r;
          if (p.y > h + p.r) p.y = -p.r;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, hexToRgba(this.accent, 0.28));
          grad.addColorStop(1, hexToRgba(this.accent, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // ==========================================================================
  // PROFILE RENDERER
  // ==========================================================================

  function applyThemeToStage(stageEl, bgImgEl, fxEngine, rawTheme) {
    const t = Object.assign(getDefaultThemeConfig(), rawTheme || {});

    if (t.bgType === "solid") {
      stageEl.style.setProperty("--stage-bg", t.bgColor);
      bgImgEl.style.backgroundImage = "none";
      bgImgEl.style.opacity = "0";
      stageEl.style.setProperty("--stage-bg-dim", "0");
    } else if (t.bgType === "image" && sanitizeImageUrl(t.bgImage)) {
      stageEl.style.setProperty("--stage-bg", t.bgColor || "#0b0d14");
      bgImgEl.style.backgroundImage = `url("${sanitizeImageUrl(t.bgImage)}")`;
      bgImgEl.style.opacity = "1";
      stageEl.style.setProperty("--stage-bg-blur", `${t.bgBlur || 0}px`);
      stageEl.style.setProperty("--stage-bg-dim", String((t.bgDim || 0) / 100));
    } else {
      const grad = `linear-gradient(${t.gradAngle || 135}deg, ${t.grad1}, ${t.grad2}, ${t.grad3})`;
      stageEl.style.setProperty("--stage-bg", grad);
      bgImgEl.style.backgroundImage = "none";
      bgImgEl.style.opacity = "0";
      stageEl.style.setProperty("--stage-bg-dim", "0");
    }

    stageEl.style.setProperty("--card-bg", hexToRgba(t.cardColor, (t.cardOpacity ?? 65) / 100));
    stageEl.style.setProperty("--card-blur", `${t.cardBlur ?? 18}px`);
    stageEl.style.setProperty("--card-radius", `${t.cardRadius ?? 24}px`);
    stageEl.style.setProperty("--card-border", hexToRgba(t.borderColor, (t.borderOpacity ?? 15) / 100));
    stageEl.style.setProperty("--theme-accent", t.accentColor);
    stageEl.style.setProperty("--theme-accent-glow", hexToRgba(t.accentColor, 0.45));
    stageEl.style.setProperty("--theme-accent-soft", hexToRgba(t.accentColor, 0.16));
    stageEl.style.setProperty("--theme-accent-border", hexToRgba(t.accentColor, 0.35));
    stageEl.style.setProperty("--theme-text", t.textColor);
    stageEl.style.setProperty("--theme-subtext", t.subtextColor);
    stageEl.style.setProperty("--theme-font", t.font || "'Inter', sans-serif");
    stageEl.style.setProperty("--btn-radius", `${t.btnRadius ?? 14}px`);

    if (fxEngine) fxEngine.setMode(t.effect || "none", t.accentColor);
    return t;
  }

  function renderProfileCardHtml(profile, theme) {
    const avatarUrl = sanitizeImageUrl(profile.avatar_url);
    const initial = escapeHtml((profile.display_name || "?").trim().charAt(0).toUpperCase());
    const avatarHtml = avatarUrl
      ? `<img class="bio-avatar-img" src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(profile.display_name)}">`
      : `<div class="bio-avatar-fallback">${initial}</div>`;

    const statusHtml = profile.status_text
      ? `<div class="bio-status-pill">${escapeHtml(profile.status_text)}</div>`
      : "";

    const metaParts = [];
    if (profile.handle) metaParts.push(`<span>${escapeHtml(profile.handle)}</span>`);
    if (profile.location) metaParts.push(`<span>${escapeHtml(profile.location)}</span>`);
    const metaHtml = metaParts.length
      ? `<div class="bio-meta-row">${metaParts.join("<span>•</span>")}</div>`
      : "";

    const bioHtml = profile.bio
      ? `<p class="bio-bio">${escapeHtml(profile.bio)}</p>`
      : "";

    const badges = Array.isArray(profile.badges) ? profile.badges : [];
    const badgesHtml = badges.length
      ? `<div class="bio-badges">${badges.map((b) => `<span class="bio-badge">${escapeHtml(b)}</span>`).join("")}</div>`
      : "";

    const links = Array.isArray(profile.links) ? profile.links : [];
    const linksHtml = links.length
      ? `<div class="bio-links">${links
          .map((link) => {
            const plat = PLATFORMS.find((p) => p.id === link.platform) || PLATFORMS[PLATFORMS.length - 1];
            const safeTitle = escapeHtml(link.title || plat.name);
            const safeSub = link.subtitle ? `<div class="bio-link-sub">${escapeHtml(link.subtitle)}</div>` : "";
            const styleClass = `style-${theme.btnStyle || "glass"}`;

            if (link.copyOnly) {
              return `
                <button type="button" class="bio-link-btn ${styleClass}" data-copy-value="${escapeHtml(link.url || link.title)}">
                  <span class="bio-link-icon">${plat.icon}</span>
                  <span class="bio-link-info">
                    <div class="bio-link-title">${safeTitle}</div>
                    ${safeSub}
                  </span>
                  <span class="bio-link-arrow">${ICON_COPY}</span>
                </button>`;
            }

            const safeHref = sanitizeUrl(link.url) || "#";
            return `
              <a class="bio-link-btn ${styleClass}" href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">
                <span class="bio-link-icon">${plat.icon}</span>
                <span class="bio-link-info">
                  <div class="bio-link-title">${safeTitle}</div>
                  ${safeSub}
                </span>
                <span class="bio-link-arrow">${ICON_ARROW}</span>
              </a>`;
          })
          .join("")}</div>`
      : "";

    return `
      <article class="bio-card">
        <div class="bio-avatar-wrap shape-${theme.avatarShape || "circle"} ring-${theme.avatarRing || "accent"}">
          ${avatarHtml}
        </div>
        ${statusHtml}
        <h1 class="bio-name">${escapeHtml(profile.display_name || "Мой профиль")}</h1>
        ${metaHtml}
        ${bioHtml}
        ${badgesHtml}
        ${linksHtml}
      </article>
    `;
  }

  function bindCopyLinkButtons(containerEl) {
    containerEl.querySelectorAll("[data-copy-value]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy-value");
        if (val) {
          await copyText(val);
          showToast(`Скопировано: ${val}`, "success");
        }
      });
    });
  }

  // ==========================================================================
  // APPLICATION STATE
  // ==========================================================================

  const state = {
    profile: getDefaultProfile(),
    draft: null,
    dirty: false,
    auth: loadSavedAuth(), // { owner, repo, branch, token } or null
    pendingUploads: {
      avatarBase64: null,
      bgBase64: null
    }
  };

  const publicFx = new EffectsEngine(document.getElementById("profile-fx-canvas"));
  const previewFx = new EffectsEngine(document.getElementById("preview-fx-canvas"));

  // ==========================================================================
  // VIEWS & PROFILE LOADING
  // ==========================================================================

  async function loadPublicProfileData() {
    let loaded = null;

    // 1. Try fetching profile.json from the hosted site
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("profile.json?t=" + Date.now(), { cache: "no-store" });
        if (res.ok) loaded = await res.json();
      } catch (err) {
        console.warn("Could not fetch profile.json:", err);
      }
    }

    // 2. If user recently saved locally (or opened via file://), check local cache
    try {
      const cachedRaw = localStorage.getItem(LOCAL_PROFILE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        // Use local cache if file:// OR if it was published less than 3 minutes ago (while GitHub Pages rebuilds)
        if (!loaded || (cached.savedAt && Date.now() - cached.savedAt < 180000)) {
          loaded = cached.profile || cached;
        }
      }
    } catch {}

    const base = getDefaultProfile();
    if (loaded && typeof loaded === "object") {
      state.profile = Object.assign(base, loaded);
      state.profile.custom_theme = Object.assign(getDefaultThemeConfig(), loaded.custom_theme || {});
      state.profile.badges = Array.isArray(loaded.badges) ? loaded.badges : [];
      state.profile.links = Array.isArray(loaded.links) ? loaded.links : [];
      state.profile.saved_themes = Array.isArray(loaded.saved_themes) ? loaded.saved_themes : [];
    } else {
      state.profile = base;
    }
  }

  function showPublicProfile() {
    previewFx.stop();
    document.getElementById("view-editor").classList.add("hidden");
    document.getElementById("view-profile").classList.remove("hidden");

    const p = state.profile;
    document.title = p.display_name ? `${p.display_name} — Профиль` : "Мой профиль";

    const theme = applyThemeToStage(
      document.getElementById("profile-stage"),
      document.getElementById("profile-bg-image"),
      publicFx,
      p.custom_theme
    );

    const mount = document.getElementById("profile-card-mount");
    mount.innerHTML = renderProfileCardHtml(p, theme);
    bindCopyLinkButtons(mount);
  }

  function openEditor() {
    if (!state.auth || !state.auth.token) {
      openLoginModal();
      return;
    }
    publicFx.stop();
    document.getElementById("view-profile").classList.add("hidden");
    document.getElementById("view-editor").classList.remove("hidden");

    state.draft = JSON.parse(JSON.stringify(state.profile));
    state.draft.custom_theme = Object.assign(getDefaultThemeConfig(), state.draft.custom_theme || {});
    state.pendingUploads = { avatarBase64: null, bgBase64: null };
    state.dirty = false;

    const chip = document.getElementById("editor-mode-chip");
    chip.textContent = `GitHub: ${state.auth.owner}/${state.auth.repo}`;
    chip.classList.add("connected");

    document.title = "Редактор профиля";
    populateEditorFromDraft();
    renderLivePreview();
    updatePublishButton();
  }

  // ==========================================================================
  // EDITOR LOGIC & LIVE PREVIEW
  // ==========================================================================

  function markDirty() {
    state.dirty = true;
    updatePublishButton();
    renderLivePreview();
  }

  function updatePublishButton() {
    const btn = document.getElementById("btn-publish-profile");
    const txt = document.getElementById("publish-btn-text");
    txt.textContent = state.dirty ? "Опубликовать*" : "Опубликовано";
    btn.classList.toggle("btn-primary", state.dirty);
    btn.classList.toggle("btn-secondary", !state.dirty);
  }

  function renderLivePreview() {
    if (!state.draft) return;
    const stage = document.getElementById("preview-stage");
    const bgImg = document.getElementById("preview-bg-image");
    const mount = document.getElementById("preview-card-mount");

    const theme = applyThemeToStage(stage, bgImg, previewFx, state.draft.custom_theme);
    mount.innerHTML = renderProfileCardHtml(state.draft, theme);
    bindCopyLinkButtons(mount);
  }

  function populateEditorFromDraft() {
    const d = state.draft;
    const t = d.custom_theme;

    document.getElementById("input-display-name").value = d.display_name || "";
    document.getElementById("input-handle").value = d.handle || "";
    document.getElementById("input-status").value = d.status_text || "";
    document.getElementById("input-location").value = d.location || "";
    document.getElementById("input-bio").value = d.bio || "";
    document.getElementById("input-avatar-url").value =
      d.avatar_url && !d.avatar_url.startsWith("data:") ? d.avatar_url : "";

    renderAvatarMiniPreview();
    renderBadgesEditor();
    renderLinksEditor();
    renderThemesGrids();
    syncStudioControlsFromTheme(t);
  }

  function renderAvatarMiniPreview() {
    const box = document.getElementById("editor-avatar-preview");
    const url = sanitizeImageUrl(state.draft.avatar_url);
    if (url) {
      box.innerHTML = `<img src="${escapeHtml(url)}" alt="avatar">`;
    } else {
      const ch = escapeHtml((state.draft.display_name || "?").charAt(0).toUpperCase());
      box.innerHTML = `<span>${ch}</span>`;
    }
  }

  function renderBadgesEditor() {
    const list = document.getElementById("editor-badges-list");
    list.innerHTML = state.draft.badges
      .map(
        (b, i) => `
        <span class="badge-chip">
          ${escapeHtml(b)}
          <button type="button" data-del-badge="${i}" aria-label="Удалить">✕</button>
        </span>`
      )
      .join("");

    list.querySelectorAll("[data-del-badge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-badge"));
        state.draft.badges.splice(idx, 1);
        renderBadgesEditor();
        markDirty();
      });
    });
  }

  function renderPlatformQuickGrid() {
    const grid = document.getElementById("platform-quick-grid");
    grid.innerHTML = PLATFORMS.map(
      (p) => `
      <button type="button" class="platform-add-btn" data-add-platform="${p.id}">
        <span>${p.icon}</span>
        <span>${p.name}</span>
      </button>`
    ).join("");

    grid.querySelectorAll("[data-add-platform]").forEach((btn) => {
      btn.addEventListener("click", () => addNewLink(btn.getAttribute("data-add-platform")));
    });
  }

  function addNewLink(platformId) {
    const plat = PLATFORMS.find((p) => p.id === platformId) || PLATFORMS[PLATFORMS.length - 1];
    state.draft.links.push({
      id: uid(),
      platform: plat.id,
      title: plat.name,
      subtitle: "",
      url: "",
      copyOnly: plat.id === "discord"
    });
    renderLinksEditor();
    markDirty();
  }

  function renderLinksEditor() {
    const list = document.getElementById("editor-links-list");
    const countEl = document.getElementById("links-count");
    const emptyHint = document.getElementById("links-empty-hint");

    countEl.textContent = String(state.draft.links.length);
    emptyHint.classList.toggle("hidden", state.draft.links.length > 0);

    list.innerHTML = state.draft.links
      .map((link, idx) => {
        const plat = PLATFORMS.find((p) => p.id === link.platform) || PLATFORMS[PLATFORMS.length - 1];
        return `
          <div class="link-edit-item" data-link-idx="${idx}">
            <div class="link-edit-top">
              <span class="link-edit-badge">${plat.icon} ${escapeHtml(plat.name)}</span>
              <div class="link-edit-actions">
                <button type="button" class="icon-btn" data-move="-1" title="Вверх" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="icon-btn" data-move="1" title="Вниз" ${idx === state.draft.links.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="icon-btn danger" data-remove="1" title="Удалить">✕</button>
              </div>
            </div>
            <div class="link-edit-fields">
              <input type="text" class="field-input field-sm" data-field="title" placeholder="Название кнопки" value="${escapeHtml(link.title)}">
              <input type="text" class="field-input field-sm" data-field="subtitle" placeholder="Подпись (необязательно)" value="${escapeHtml(link.subtitle)}">
              <input type="text" class="field-input field-sm full" data-field="url" placeholder="${escapeHtml(plat.placeholder)}" value="${escapeHtml(link.url)}">
            </div>
            <label class="checkbox-inline">
              <input type="checkbox" data-field="copyOnly" ${link.copyOnly ? "checked" : ""}>
              Копировать текст при нажатии вместо перехода (удобно для Discord/тега)
            </label>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll(".link-edit-item").forEach((item) => {
      const idx = Number(item.getAttribute("data-link-idx"));

      item.querySelectorAll("[data-field]").forEach((input) => {
        const field = input.getAttribute("data-field");
        const ev = input.type === "checkbox" ? "change" : "input";
        input.addEventListener(ev, () => {
          state.draft.links[idx][field] = input.type === "checkbox" ? input.checked : input.value;
          markDirty();
        });
      });

      item.querySelectorAll("[data-move]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = Number(btn.getAttribute("data-move"));
          const target = idx + dir;
          if (target < 0 || target >= state.draft.links.length) return;
          const arr = state.draft.links;
          [arr[idx], arr[target]] = [arr[target], arr[idx]];
          renderLinksEditor();
          markDirty();
        });
      });

      item.querySelector("[data-remove]").addEventListener("click", () => {
        state.draft.links.splice(idx, 1);
        renderLinksEditor();
        markDirty();
      });
    });
  }

  function renderThemeSwatchCard(themeObj, isActive, canDelete) {
    const c = Object.assign(getDefaultThemeConfig(), themeObj.config);
    let bgStyle = "";
    if (c.bgType === "solid") {
      bgStyle = `background:${c.bgColor};`;
    } else if (c.bgType === "image" && sanitizeImageUrl(c.bgImage)) {
      bgStyle = `background-image:url('${escapeHtml(sanitizeImageUrl(c.bgImage))}');`;
    } else {
      bgStyle = `background:linear-gradient(${c.gradAngle}deg, ${c.grad1}, ${c.grad2}, ${c.grad3});`;
    }
    const cardBg = hexToRgba(c.cardColor, Math.max(0.45, (c.cardOpacity ?? 65) / 100));
    const borderCol = hexToRgba(c.borderColor, 0.35);

    return `
      <div class="theme-card ${isActive ? "active" : ""}" data-select-theme="${escapeHtml(themeObj.id)}">
        <div class="theme-swatch" style="${bgStyle}">
          <div class="theme-mini-card" style="background:${cardBg};border:1px solid ${borderCol};">
            <div class="theme-mini-dot" style="background:${c.accentColor};"></div>
            <div class="theme-mini-bar" style="background:${c.textColor};opacity:0.85;"></div>
            <div class="theme-mini-bar" style="background:${c.accentColor};width:52%;opacity:0.75;"></div>
          </div>
        </div>
        <div class="theme-card-footer">
          <span class="theme-card-name">${escapeHtml(themeObj.name)}</span>
          ${canDelete ? `<button type="button" class="icon-btn danger" data-del-saved-theme="${escapeHtml(themeObj.id)}" title="Удалить">✕</button>` : ""}
        </div>
      </div>
    `;
  }

  function renderThemesGrids() {
    const presetGrid = document.getElementById("preset-themes-grid");
    presetGrid.innerHTML = PRESET_THEMES.map((th) =>
      renderThemeSwatchCard(th, state.draft.theme_id === th.id, false)
    ).join("");

    presetGrid.querySelectorAll("[data-select-theme]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-select-theme");
        const found = PRESET_THEMES.find((t) => t.id === id);
        if (!found) return;
        state.draft.theme_id = found.id;
        state.draft.custom_theme = Object.assign({}, found.config);
        state.pendingUploads.bgBase64 = null;
        syncStudioControlsFromTheme(state.draft.custom_theme);
        renderThemesGrids();
        markDirty();
        showToast(`Тема «${found.name}» применена`, "success");
      });
    });

    const saved = state.draft.saved_themes || [];
    const savedGrid = document.getElementById("saved-themes-grid");
    const savedEmpty = document.getElementById("saved-themes-empty");
    savedEmpty.classList.toggle("hidden", saved.length > 0);

    savedGrid.innerHTML = saved
      .map((th) => renderThemeSwatchCard(th, state.draft.theme_id === th.id, true))
      .join("");

    savedGrid.querySelectorAll("[data-select-theme]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-del-saved-theme]")) return;
        const id = card.getAttribute("data-select-theme");
        const found = saved.find((t) => t.id === id);
        if (!found) return;
        state.draft.theme_id = found.id;
        state.draft.custom_theme = Object.assign(getDefaultThemeConfig(), found.config);
        syncStudioControlsFromTheme(state.draft.custom_theme);
        renderThemesGrids();
        markDirty();
        showToast(`Твоя тема «${found.name}» применена`, "success");
      });
    });

    savedGrid.querySelectorAll("[data-del-saved-theme]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-del-saved-theme");
        state.draft.saved_themes = state.draft.saved_themes.filter((t) => t.id !== id);
        renderThemesGrids();
        markDirty();
        showToast("Сохранённая тема удалена");
      });
    });
  }

  function syncStudioControlsFromTheme(t) {
    document.querySelectorAll("#bg-type-control .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-bg-type") === t.bgType);
    });
    document.getElementById("bg-panel-solid").classList.toggle("hidden", t.bgType !== "solid");
    document.getElementById("bg-panel-gradient").classList.toggle("hidden", t.bgType !== "gradient");
    document.getElementById("bg-panel-image").classList.toggle("hidden", t.bgType !== "image");

    document.getElementById("ctrl-bg-color").value = t.bgColor || "#0b0d14";
    document.getElementById("ctrl-grad-1").value = t.grad1 || "#0f172a";
    document.getElementById("ctrl-grad-2").value = t.grad2 || "#1e1b4b";
    document.getElementById("ctrl-grad-3").value = t.grad3 || "#090d16";
    document.getElementById("ctrl-grad-angle").value = t.gradAngle ?? 135;
    document.getElementById("val-grad-angle").textContent = `${t.gradAngle ?? 135}°`;

    document.getElementById("ctrl-bg-image-url").value =
      t.bgImage && !t.bgImage.startsWith("data:") ? t.bgImage : "";
    document.getElementById("ctrl-bg-blur").value = t.bgBlur ?? 0;
    document.getElementById("val-bg-blur").textContent = `${t.bgBlur ?? 0}px`;
    document.getElementById("ctrl-bg-dim").value = t.bgDim ?? 35;
    document.getElementById("val-bg-dim").textContent = `${t.bgDim ?? 35}%`;

    document.getElementById("ctrl-effect").value = t.effect || "none";

    document.getElementById("ctrl-card-color").value = t.cardColor || "#111827";
    document.getElementById("ctrl-accent-color").value = t.accentColor || "#818cf8";
    document.getElementById("ctrl-text-color").value = t.textColor || "#f8fafc";
    document.getElementById("ctrl-subtext-color").value = t.subtextColor || "#94a3b8";
    document.getElementById("ctrl-border-color").value = t.borderColor || "#ffffff";

    document.getElementById("ctrl-card-opacity").value = t.cardOpacity ?? 65;
    document.getElementById("val-card-opacity").textContent = `${t.cardOpacity ?? 65}%`;
    document.getElementById("ctrl-card-blur").value = t.cardBlur ?? 18;
    document.getElementById("val-card-blur").textContent = `${t.cardBlur ?? 18}px`;
    document.getElementById("ctrl-card-radius").value = t.cardRadius ?? 24;
    document.getElementById("val-card-radius").textContent = `${t.cardRadius ?? 24}px`;
    document.getElementById("ctrl-border-opacity").value = t.borderOpacity ?? 15;
    document.getElementById("val-border-opacity").textContent = `${t.borderOpacity ?? 15}%`;

    document.getElementById("ctrl-font").value = t.font || "'Inter', sans-serif";
    document.getElementById("ctrl-avatar-shape").value = t.avatarShape || "circle";
    document.getElementById("ctrl-avatar-ring").value = t.avatarRing || "accent";
    document.getElementById("ctrl-btn-style").value = t.btnStyle || "glass";
    document.getElementById("ctrl-btn-radius").value = String(t.btnRadius ?? 14);
  }

  // ==========================================================================
  // PUBLISH TO GITHUB
  // ==========================================================================

  async function publishProfile() {
    if (!state.draft) return;
    if (!state.auth || !state.auth.token) {
      openLoginModal();
      return;
    }

    const btn = document.getElementById("btn-publish-profile");
    btn.disabled = true;

    try {
      const toSave = JSON.parse(JSON.stringify(state.draft));
      const { owner, repo, branch, token } = state.auth;
      showToast("Публикую изменения в GitHub...");

      // 1. Upload avatar if newly selected OR stored as data:image URL
      const avatarB64 = state.pendingUploads.avatarBase64 || extractBase64FromDataUrl(toSave.avatar_url);
      if (avatarB64) {
        const avatarPath = `assets/avatar-${Date.now()}.webp`;
        await ghPutFile(owner, repo, branch, avatarPath, avatarB64, "Update avatar", token);
        const instantUrl = rawGitHubUrl(owner, repo, branch, avatarPath);
        toSave.avatar_url = instantUrl;
        state.draft.avatar_url = instantUrl;
        state.pendingUploads.avatarBase64 = null;
      }

      // 2. Upload background image if newly selected OR stored as data:image URL
      const bgB64 = state.pendingUploads.bgBase64 || extractBase64FromDataUrl(toSave.custom_theme.bgImage);
      if (bgB64 && toSave.custom_theme.bgType === "image") {
        const bgPath = `assets/bg-${Date.now()}.webp`;
        await ghPutFile(owner, repo, branch, bgPath, bgB64, "Update background image", token);
        const instantBgUrl = rawGitHubUrl(owner, repo, branch, bgPath);
        toSave.custom_theme.bgImage = instantBgUrl;
        state.draft.custom_theme.bgImage = instantBgUrl;
        state.pendingUploads.bgBase64 = null;
      }

      // 3. Upload any data:image backgrounds inside saved custom themes
      if (Array.isArray(toSave.saved_themes)) {
        for (let i = 0; i < toSave.saved_themes.length; i++) {
          const st = toSave.saved_themes[i];
          const stBgB64 = st && st.config ? extractBase64FromDataUrl(st.config.bgImage) : null;
          if (stBgB64) {
            const themeBgPath = `assets/theme-bg-${Date.now()}-${i}.webp`;
            await ghPutFile(owner, repo, branch, themeBgPath, stBgB64, "Update saved theme background", token);
            const instantThemeBgUrl = rawGitHubUrl(owner, repo, branch, themeBgPath);
            st.config.bgImage = instantThemeBgUrl;
            if (state.draft.saved_themes[i] && state.draft.saved_themes[i].config) {
              state.draft.saved_themes[i].config.bgImage = instantThemeBgUrl;
            }
          }
        }
      }

      // 4. Commit profile.json
      const jsonStr = JSON.stringify(toSave, null, 2);
      await ghPutFile(owner, repo, branch, "profile.json", utf8ToBase64(jsonStr), "Update profile", token);

      state.profile = JSON.parse(JSON.stringify(toSave));
      localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify({ profile: state.profile, savedAt: Date.now() }));
      state.dirty = false;
      renderAvatarMiniPreview();
      renderLivePreview();
      updatePublishButton();
      showToast("Опубликовано! Изменения сохранены в GitHub", "success");
    } catch (err) {
      showToast("Ошибка публикации: " + err.message, "error");
    } finally {
      btn.disabled = false;
    }
  }

  // ==========================================================================
  // OWNER LOGIN MODAL
  // ==========================================================================

  function openLoginModal() {
    if (state.auth && state.auth.token) {
      openEditor();
      return;
    }
    const detected = detectGitHubRepo();
    document.getElementById("login-gh-owner").value = detected.owner;
    document.getElementById("login-gh-repo").value = detected.repo;
    document.getElementById("login-gh-token").value = "";
    document.getElementById("login-error").classList.add("hidden");
    document.getElementById("login-modal").classList.remove("hidden");
  }

  function closeLoginModal() {
    document.getElementById("login-modal").classList.add("hidden");
  }

  // ==========================================================================
  // EVENT WIRING
  // ==========================================================================

  function bindEvents() {
    // Public profile buttons
    document.getElementById("btn-profile-share").addEventListener("click", async () => {
      const cleanUrl = window.location.href.split("#")[0];
      await copyText(cleanUrl);
      showToast("Ссылка скопирована! Можно вставлять в Telegram", "success");
    });

    document.getElementById("btn-open-owner-login").addEventListener("click", openLoginModal);

    // Login modal
    document.getElementById("btn-close-login").addEventListener("click", closeLoginModal);
    document.getElementById("login-modal").addEventListener("click", (e) => {
      if (e.target.id === "login-modal") closeLoginModal();
    });

    document.getElementById("owner-login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const owner = document.getElementById("login-gh-owner").value.trim();
      const repo = document.getElementById("login-gh-repo").value.trim();
      const token = document.getElementById("login-gh-token").value.trim();
      const errBox = document.getElementById("login-error");
      const submitBtn = document.getElementById("btn-gh-login-submit");

      errBox.classList.add("hidden");
      if (!owner || !repo || !token) {
        errBox.textContent = "Заполни ник GitHub, название репозитория и токен.";
        errBox.classList.remove("hidden");
        return;
      }

      submitBtn.disabled = true;
      try {
        const repoData = await ghVerifyRepo(owner, repo, token);
        const branch = repoData.default_branch || CFG.GITHUB_BRANCH || "main";
        state.auth = { owner, repo, branch, token };
        saveAuth(state.auth);
        closeLoginModal();
        showToast("Вход выполнен! Теперь изменения публикуются прямо в GitHub", "success");
        openEditor();
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
      }
    });

    // Editor header buttons
    document.getElementById("btn-back-to-profile").addEventListener("click", showPublicProfile);
    document.getElementById("btn-view-site").addEventListener("click", showPublicProfile);
    document.getElementById("btn-publish-profile").addEventListener("click", publishProfile);

    document.getElementById("btn-owner-logout").addEventListener("click", () => {
      state.auth = null;
      saveAuth(null);
      showToast("Ты вышел из режима владельца");
      showPublicProfile();
    });

    // Mobile pane switch
    document.querySelectorAll(".mobile-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pane = btn.getAttribute("data-pane");
        document.querySelectorAll(".mobile-switch-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("dash-editor-pane").classList.toggle("mobile-hidden", pane !== "editor");
        document.getElementById("dash-preview-pane").classList.toggle("mobile-hidden", pane !== "preview");
        if (pane === "preview") previewFx.resize();
      });
    });

    // Preview device toggle
    document.querySelectorAll(".device-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dev = btn.getAttribute("data-device");
        document.querySelectorAll(".device-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("preview-frame").classList.toggle("mobile", dev === "mobile");
        setTimeout(() => previewFx.resize(), 260);
      });
    });

    // Editor tabs
    document.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-tab");
        document.querySelectorAll(".editor-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + target));
      });
    });

    // Profile inputs
    document.getElementById("input-display-name").addEventListener("input", (e) => {
      state.draft.display_name = e.target.value;
      renderAvatarMiniPreview();
      markDirty();
    });
    document.getElementById("input-handle").addEventListener("input", (e) => {
      state.draft.handle = e.target.value;
      markDirty();
    });
    document.getElementById("input-status").addEventListener("input", (e) => {
      state.draft.status_text = e.target.value;
      markDirty();
    });
    document.getElementById("input-location").addEventListener("input", (e) => {
      state.draft.location = e.target.value;
      markDirty();
    });
    document.getElementById("input-bio").addEventListener("input", (e) => {
      state.draft.bio = e.target.value;
      markDirty();
    });

    // Avatar upload & URL
    document.getElementById("input-avatar-file").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const { dataUrl, base64 } = await compressImageFile(file, 420, 420, 0.85);
        state.draft.avatar_url = dataUrl;
        state.pendingUploads.avatarBase64 = base64;
        document.getElementById("input-avatar-url").value = "";
        renderAvatarMiniPreview();
        markDirty();
        showToast("Аватарка загружена! Нажми «Опубликовать»", "success");
      } catch (err) {
        showToast(err.message || "Ошибка загрузки фото", "error");
      }
      e.target.value = "";
    });

    document.getElementById("input-avatar-url").addEventListener("input", (e) => {
      state.draft.avatar_url = e.target.value.trim();
      state.pendingUploads.avatarBase64 = null;
      renderAvatarMiniPreview();
      markDirty();
    });

    document.getElementById("btn-remove-avatar").addEventListener("click", () => {
      state.draft.avatar_url = "";
      state.pendingUploads.avatarBase64 = null;
      document.getElementById("input-avatar-url").value = "";
      renderAvatarMiniPreview();
      markDirty();
    });

    // Badges
    const addBadgeAction = () => {
      const inp = document.getElementById("input-new-badge");
      const val = inp.value.trim();
      if (!val) return;
      if (state.draft.badges.length >= 8) {
        showToast("Можно добавить до 8 бейджей");
        return;
      }
      state.draft.badges.push(val);
      inp.value = "";
      renderBadgesEditor();
      markDirty();
    };
    document.getElementById("btn-add-badge").addEventListener("click", addBadgeAction);
    document.getElementById("input-new-badge").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addBadgeAction();
      }
    });

    // Custom link
    document.getElementById("btn-add-custom-link").addEventListener("click", () => addNewLink("custom"));

    // Studio: Background type
    document.querySelectorAll("#bg-type-control .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bgType = btn.getAttribute("data-bg-type");
        state.draft.custom_theme.bgType = bgType;
        state.draft.theme_id = "custom";
        syncStudioControlsFromTheme(state.draft.custom_theme);
        renderThemesGrids();
        markDirty();
      });
    });

    // Studio: Background image upload
    document.getElementById("input-bg-file").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const { dataUrl, base64 } = await compressImageFile(file, 1600, 1000, 0.82);
        state.draft.custom_theme.bgType = "image";
        state.draft.custom_theme.bgImage = dataUrl;
        state.pendingUploads.bgBase64 = base64;
        state.draft.theme_id = "custom";
        syncStudioControlsFromTheme(state.draft.custom_theme);
        markDirty();
        showToast("Фоновая картинка загружена! Нажми «Опубликовать»", "success");
      } catch (err) {
        showToast(err.message || "Ошибка загрузки картинки", "error");
      }
      e.target.value = "";
    });

    document.getElementById("ctrl-bg-image-url").addEventListener("input", (e) => {
      state.draft.custom_theme.bgType = "image";
      state.draft.custom_theme.bgImage = e.target.value.trim();
      state.pendingUploads.bgBase64 = null;
      state.draft.theme_id = "custom";
      markDirty();
    });

    document.getElementById("btn-clear-bg-image").addEventListener("click", () => {
      state.draft.custom_theme.bgImage = "";
      state.pendingUploads.bgBase64 = null;
      document.getElementById("ctrl-bg-image-url").value = "";
      markDirty();
    });

    // Helper for studio inputs
    const bindThemeCtrl = (elId, key, opts = {}) => {
      const el = document.getElementById(elId);
      const ev = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(ev, () => {
        const val = opts.number ? Number(el.value) : el.value;
        state.draft.custom_theme[key] = val;
        state.draft.theme_id = "custom";
        if (opts.labelId) {
          document.getElementById(opts.labelId).textContent = `${val}${opts.unit || ""}`;
        }
        markDirty();
      });
    };

    bindThemeCtrl("ctrl-bg-color", "bgColor");
    bindThemeCtrl("ctrl-grad-1", "grad1");
    bindThemeCtrl("ctrl-grad-2", "grad2");
    bindThemeCtrl("ctrl-grad-3", "grad3");
    bindThemeCtrl("ctrl-grad-angle", "gradAngle", { number: true, labelId: "val-grad-angle", unit: "°" });
    bindThemeCtrl("ctrl-bg-blur", "bgBlur", { number: true, labelId: "val-bg-blur", unit: "px" });
    bindThemeCtrl("ctrl-bg-dim", "bgDim", { number: true, labelId: "val-bg-dim", unit: "%" });
    bindThemeCtrl("ctrl-effect", "effect");

    bindThemeCtrl("ctrl-card-color", "cardColor");
    bindThemeCtrl("ctrl-accent-color", "accentColor");
    bindThemeCtrl("ctrl-text-color", "textColor");
    bindThemeCtrl("ctrl-subtext-color", "subtextColor");
    bindThemeCtrl("ctrl-border-color", "borderColor");

    bindThemeCtrl("ctrl-card-opacity", "cardOpacity", { number: true, labelId: "val-card-opacity", unit: "%" });
    bindThemeCtrl("ctrl-card-blur", "cardBlur", { number: true, labelId: "val-card-blur", unit: "px" });
    bindThemeCtrl("ctrl-card-radius", "cardRadius", { number: true, labelId: "val-card-radius", unit: "px" });
    bindThemeCtrl("ctrl-border-opacity", "borderOpacity", { number: true, labelId: "val-border-opacity", unit: "%" });

    bindThemeCtrl("ctrl-font", "font");
    bindThemeCtrl("ctrl-avatar-shape", "avatarShape");
    bindThemeCtrl("ctrl-avatar-ring", "avatarRing");
    bindThemeCtrl("ctrl-btn-style", "btnStyle");
    bindThemeCtrl("ctrl-btn-radius", "btnRadius", { number: true });

    // Save custom theme
    document.getElementById("btn-save-custom-theme").addEventListener("click", () => {
      const inp = document.getElementById("input-custom-theme-name");
      const name = inp.value.trim() || `Моя тема #${(state.draft.saved_themes.length || 0) + 1}`;
      const newTheme = {
        id: "my-theme-" + uid(),
        name,
        config: Object.assign({}, state.draft.custom_theme)
      };
      state.draft.saved_themes.unshift(newTheme);
      state.draft.theme_id = newTheme.id;
      inp.value = "";
      renderThemesGrids();
      markDirty();
      showToast(`Своя тема «${name}» сохранена во вкладке «Темы»`, "success");
    });
  }

  // ==========================================================================
  // INIT
  // ==========================================================================

  async function init() {
    try {
      renderPlatformQuickGrid();
      bindEvents();
    } catch (err) {
      console.error("Init UI error:", err);
    }
    try {
      await loadPublicProfileData();
    } catch (err) {
      console.error("Load profile error:", err);
    }
    showPublicProfile();

    if (window.location.hash === "#admin") {
      openLoginModal();
    }
  }

  init();
})();
