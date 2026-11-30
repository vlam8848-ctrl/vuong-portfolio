/* ==========================================================================
   Dreamland Portfolio — Lâm Quốc Vương (Blue & Blaze Orange Edition)
   Real Photos · Real Videos · 12 3D Icons · Multi-Media Case Study Modal
   ========================================================================== */

(() => {
  const root = document.getElementById("dlRoot");

  /* -------------------- 1. Hero Letter Stagger & Ready State -------------------- */
  const heroTitle = document.getElementById("heroTitle");
  if (heroTitle) {
    const raw = heroTitle.textContent.trim();
    heroTitle.innerHTML = [...raw]
      .map((ch, i) => `<span style="--i:${i}">${ch === " " ? "&nbsp;" : ch}</span>`)
      .join("");
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.add("dl-ready"));
  });

  document.getElementById("scrollCueBtn")?.addEventListener("click", () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  });

  /* -------------------- 2. Mouse Parallax -------------------- */
  window.addEventListener(
    "pointermove",
    (e) => {
      const mx = (e.clientX / window.innerWidth) * 2 - 1;
      const my = (e.clientY / window.innerHeight) * 2 - 1;
      root.style.setProperty("--mx", mx.toFixed(3));
      root.style.setProperty("--my", my.toFixed(3));
    },
    { passive: true }
  );

  /* -------------------- 3. Personal Strengths Toggle -------------------- */
  document.querySelectorAll(".dl-fact").forEach((btn) => {
    btn.addEventListener("click", () => {
      const on = btn.classList.toggle("dl-fact-on");
      btn.setAttribute("aria-pressed", String(on));
    });
  });

  /* -------------------- 4. Vương OS — 12 Real 3D Software & AI Icons -------------------- */
  const TOOLS = [
    {
      name: "Photoshop (Ps)",
      category: "Graphic Design",
      icon: "./assets/icon-ps.png",
      pct: 95,
      desc: "Photo Manipulation, Retouching, Key Visual & Advertising Banner Design."
    },
    {
      name: "Illustrator (Ai)",
      category: "Graphic Design",
      icon: "./assets/icon-ai.png",
      pct: 92,
      desc: "Branding & Visual Identity, Typography, Poster & POSM Print Design."
    },
    {
      name: "Canva",
      category: "Graphic Design",
      icon: "./assets/icon-canva.png",
      pct: 92,
      desc: "Triển khai nhanh bộ ấn phẩm Social Media & template đồng bộ cho đội nhóm."
    },
    {
      name: "After Effects (Ae)",
      category: "Video & Motion",
      icon: "./assets/icon-ae.png",
      pct: 86,
      desc: "Motion Graphics, Visual Effects, animation quảng cáo và chuyển động logo."
    },
    {
      name: "Premiere Pro (Pr)",
      category: "Video & Motion",
      icon: "./assets/icon-pr.png",
      pct: 88,
      desc: "Video Editing, sản xuất TVC, video giới thiệu sản phẩm & Creative Storytelling."
    },
    {
      name: "CapCut",
      category: "Video & Motion",
      icon: "./assets/icon-capcut.png",
      pct: 94,
      desc: "Short-form Video Production cho TikTok, Facebook Reels với nhịp dựng bắt trend."
    },
    {
      name: "ChatGPT",
      category: "AI & Creative Tech",
      icon: "./assets/icon-chatgpt.png",
      pct: 95,
      desc: "AI Content Creation, phát triển ý tưởng, kịch bản & Prompt Engineering."
    },
    {
      name: "Claude",
      category: "AI & Creative Tech",
      icon: "./assets/icon-claude.png",
      pct: 93,
      desc: "Xây dựng cấu trúc nội dung, storyboard chi tiết & giải pháp tự động hóa."
    },
    {
      name: "Google Antigravity",
      category: "AI & Creative Tech",
      icon: "./assets/icon-antigravity.png",
      pct: 90,
      desc: "AI-assisted Coding & Creative Automation xây dựng giao diện và công cụ hỗ trợ thiết kế."
    },
    {
      name: "AI Image Gen",
      category: "AI & Creative Tech",
      icon: "./assets/icon-ai-img.png",
      pct: 94,
      desc: "Tạo hình ảnh quảng cáo, concept nhân vật và key visual chất lượng cao bằng AI."
    },
    {
      name: "AI Video Gen",
      category: "AI & Creative Tech",
      icon: "./assets/icon-ai-vid.png",
      pct: 88,
      desc: "Sản xuất video AI, chuyển động điện ảnh và hiệu ứng thị giác sáng tạo."
    },
    {
      name: "AI Automation",
      category: "AI & Creative Tech",
      icon: "./assets/icon-ai-auto.png",
      pct: 89,
      desc: "AI Workflow Optimization — tối ưu quy trình thiết kế và tăng tốc sản xuất nội dung."
    }
  ];

  const osIcons = document.getElementById("osIcons");
  const osWin = document.getElementById("osWin");
  const osWinTitle = document.getElementById("osWinTitle");
  const osWinIcon = document.getElementById("osWinIcon");
  const osWinMeta = document.getElementById("osWinMeta");
  const osWinBar = document.getElementById("osWinBar");
  const osWinDesc = document.getElementById("osWinDesc");
  const osWinClose = document.getElementById("osWinClose");
  const osWinClosePill = document.getElementById("osWinClosePill");
  const crtScreenEl = document.getElementById("crtScreen");

  function closeOsWin() {
    if (!osWin) return;
    osWin.hidden = true;
    osIcons?.querySelectorAll("button").forEach((b) => b.classList.remove("dl-os-on"));
  }

  if (osIcons) {
    TOOLS.forEach((tool) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = `<img src="${tool.icon}" alt="${tool.name}" /><em>${tool.name}</em>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (btn.classList.contains("dl-os-on") && !osWin.hidden) {
          closeOsWin();
          return;
        }
        osIcons.querySelectorAll("button").forEach((b) => b.classList.remove("dl-os-on"));
        btn.classList.add("dl-os-on");
        osWinTitle.textContent = tool.name;
        osWinIcon.innerHTML = `<img src="${tool.icon}" alt="${tool.name}" />`;
        osWinMeta.textContent = `${tool.category} · Thành thạo ${tool.pct}%`;
        osWinBar.style.width = `${tool.pct}%`;
        osWinDesc.textContent = tool.desc;
        osWin.hidden = false;
        osWin.style.animation = "none";
        void osWin.offsetWidth;
        osWin.style.animation = "";
      });
      osIcons.appendChild(btn);
    });
  }

  osWinClose?.addEventListener("click", closeOsWin);
  osWinClosePill?.addEventListener("click", closeOsWin);
  crtScreenEl?.addEventListener("click", (e) => {
    if (osWin && !osWin.hidden && !e.target.closest("#osWin") && !e.target.closest("#osIcons button")) {
      closeOsWin();
    }
  });

  /* -------------------- 5. 05. Selected Works (Real Portfolio Assets) -------------------- */
  const PROJECTS = [
    {
      no: "01",
      variant: "dl-v0",
      pc: "#ea580c",
      pb: "#ffedd5",
      cat: "01 · Commercial & Advertising",
      title: "COMMERCIAL & ADVERTISING DESIGN",
      summary:
        "Thiết kế hình ảnh quảng cáo sản phẩm công nghệ, thiết bị điện tử (ASUS ProArt, NUC Mini PC, HP, phụ kiện...) với ánh sáng studio nổi bật và bố cục kích thích mua hàng.",
      result: "✦ Tech & Electronics",
      client: "ASUS ProArt · HP · Chính Nhân",
      year: "2023 — 2026",
      scope: "Key Visual · Product Banner · Retouching",
      tools: "Photoshop, Illustrator, ChatGPT",
      badge: "./assets/icon-ps.png",
      cover: { type: "image", src: "./assets/works/01-commercial/media-07.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/01-commercial/media-13.jpg", label: "ASUS ProArt & NUC — Key Visual 20/11" },
        { type: "image", src: "./assets/works/01-commercial/media-04.jpg", label: "ASUS ProArt PA248QFV — Hiển thị sắc nét" },
        { type: "image", src: "./assets/works/01-commercial/media-05.jpg", label: "Commercial Tech Banner 02" },
        { type: "image", src: "./assets/works/01-commercial/media-06.jpg", label: "Commercial Tech Banner 03" },
        { type: "image", src: "./assets/works/01-commercial/media-08.jpg", label: "Commercial Tech Banner 04" },
        { type: "image", src: "./assets/works/01-commercial/media-01.jpg", label: "Product Feature Highlight 01" },
        { type: "image", src: "./assets/works/01-commercial/media-02.jpg", label: "Product Feature Highlight 02" },
        { type: "image", src: "./assets/works/01-commercial/media-03.jpg", label: "Product Feature Highlight 03" },
        { type: "image", src: "./assets/works/01-commercial/media-10.jpg", label: "HP 280 G9 Business Desktop" },
        { type: "image", src: "./assets/works/01-commercial/media-11.jpg", label: "Commercial Key Visual OP1" },
        { type: "image", src: "./assets/works/01-commercial/media-07.jpg", label: "Commercial Showcase 07" },
        { type: "image", src: "./assets/works/01-commercial/media-09.jpg", label: "Commercial Showcase 09" },
        { type: "image", src: "./assets/works/01-commercial/media-12.jpg", label: "Commercial Showcase 12" }
      ]
    },
    {
      no: "02",
      variant: "dl-v1",
      pc: "#dc2626",
      pb: "#fee2e2",
      cat: "02 · Marketing Campaign",
      title: "MARKETING CAMPAIGN",
      summary:
        "Phát triển concept và hệ thống hình ảnh đồng bộ cho các chiến dịch lớn: Black Friday, Giáng Sinh, Halloween, FujiHome và các chương trình ưu đãi theo mùa.",
      result: "✦ Black Friday · Giáng Sinh · Halloween",
      client: "FujiHome · ASUS · Logitech · Chính Nhân",
      year: "2023 — 2026",
      scope: "Concept · Key Visual · Seasonal Campaign",
      tools: "Photoshop, Illustrator, Canva, ChatGPT",
      badge: "./assets/icon-ai.png",
      cover: { type: "image", src: "./assets/works/02-campaign/media-03.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/02-campaign/media-02.jpg", label: "Black Friday — Build cấu hình giảm linh đình" },
        { type: "image", src: "./assets/works/02-campaign/media-01.jpg", label: "FujiHome — Gia dụng chính hãng giá tốt" },
        { type: "image", src: "./assets/works/02-campaign/media-05.jpg", label: "Halloween — Logitech Giải pháp hội họp" },
        { type: "image", src: "./assets/works/02-campaign/media-03.jpg", label: "Giáng Sinh — ASUS NUC 15 Series" },
        { type: "image", src: "./assets/works/02-campaign/media-04.jpg", label: "Giáng Sinh — Dell Laptop Campaign" }
      ]
    },
    {
      no: "03",
      variant: "dl-v2",
      pc: "#1d4ed8",
      pb: "#dbeafe",
      cat: "03 · Social Media",
      title: "SOCIAL MEDIA DESIGN",
      summary:
        "Thiết kế hệ thống bài đăng mạng xã hội, Social Album và Product Banner cho Nguyễn Kim, HP, Ricoh, Chính Nhân, Smart Connection, Silicon Power và Wanbo với bố cục đồng bộ, bắt mắt.",
      result: "✦ Social Album · Digital Posts · Product Banner",
      client: "Nguyễn Kim · HP · Ricoh · Chính Nhân · Smart Connection · Silicon Power · Wanbo",
      year: "2023 — 2026",
      scope: "Social Media · Social Album · Product Banner · Digital Content · Creative Templates",
      tools: "Photoshop, Canva, CapCut, ChatGPT",
      badge: "./assets/icon-canva.png",
      manifestUrl: "./assets/works/03-social/manifest.json",
      cover: { type: "image", src: "./assets/works/03-social/hp-officejet-pro-9730.jpg" },
      gallery: []
    },
    {
      no: "04",
      variant: "dl-v3",
      pc: "#f59e0b",
      pb: "#e0f2fe",
      cat: "04 · E-commerce & Web",
      title: "E-COMMERCE & WEBSITE DESIGN",
      summary:
        "Thiết kế banner website, pop-up trang chủ, thumbnail sản phẩm và giao diện chiến dịch thương mại điện tử cho Chính Nhân & Nguyễn Kim.",
      result: "✦ Website Banner · Pop-up · Sàn TMĐT",
      client: "Chính Nhân · Nguyễn Kim Computer",
      year: "2023 — 2026",
      scope: "Web Header · Hero Pop-up · E-commerce UI",
      tools: "Photoshop, Illustrator, Antigravity",
      badge: "./assets/icon-antigravity.png",
      cover: { type: "image", src: "./assets/works/04-ecommerce/media-01.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/04-ecommerce/media-01.jpg", label: "Chính Nhân — Black Friday Web Pop-up" },
        { type: "image", src: "./assets/works/04-ecommerce/media-05.jpg", label: "Nguyễn Kim — Giao diện Noel Web Pop-up" },
        { type: "image", src: "./assets/works/04-ecommerce/media-03.jpg", label: "Chính Nhân — Noel E-commerce Banner" },
        { type: "image", src: "./assets/works/04-ecommerce/media-04.jpg", label: "Noel Website Campaign" },
        { type: "image", src: "./assets/works/04-ecommerce/media-02.jpg", label: "NKC Website Layout" }
      ]
    },
    {
      no: "05",
      variant: "dl-v0",
      pc: "#1d4ed8",
      pb: "#e0e7ff",
      cat: "05 · Event & Print POSM",
      title: "EVENT & PRINT DESIGN",
      summary:
        "Thiết kế trọn bộ nhận diện sự kiện & in ấn khổ lớn: Backdrop 7m×4m, màn hình LED, standee tĩnh & động, cổng chào Tết và giải Pickleball Nguyễn Kim mở rộng.",
      result: "✦ Backdrop · LED · Standee",
      client: "Dell · Autodesk · TechData · Nguyễn Kim",
      year: "2023 — 2026",
      scope: "Event Identity · Large Print · LED Screen",
      tools: "Illustrator, Photoshop, After Effects",
      badge: "./assets/icon-ai.png",
      cover: { type: "image", src: "./assets/works/05-event/media-01.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/05-event/media-01.jpg", label: "Sự kiện AI Trong Kỷ Nguyên Số — Key Visual" },
        { type: "image", src: "./assets/works/05-event/media-02.jpg", label: "Backdrop Đón Khách — AI Kỷ Nguyên Số" },
        { type: "image", src: "./assets/works/05-event/media-03.jpg", label: "Photobooth Check-in Sự Kiện" },
        { type: "video", src: "./assets/works/05-event/media-04.mp4", label: "Standee Động LED — AI Kỷ Nguyên Số" },
        { type: "image", src: "./assets/works/05-event/media-06.jpg", label: "Màn Hình LED Sân Khấu Chính" },
        { type: "image", src: "./assets/works/05-event/media-07.jpg", label: "ASUS Expert Series — Nền tảng công nghệ AI" },
        { type: "image", src: "./assets/works/05-event/media-05.jpg", label: "ASUS Expert Series — Thông tin sự kiện" },
        { type: "image", src: "./assets/works/05-event/media-08.jpg", label: "Giải bóng đá NKC — Vươn tầm cao mới" },
        { type: "image", src: "./assets/works/05-event/media-12.jpg", label: "Backdrop Sân Thi Đấu 7m×4m" },
        { type: "image", src: "./assets/works/05-event/media-13.jpg", label: "Backdrop Gala Dinner Pickleball 4m×2.5m" },
        { type: "image", src: "./assets/works/05-event/media-11.jpg", label: "Pickleball Nguyễn Kim — Banner nhà tài trợ" },
        { type: "image", src: "./assets/works/05-event/media-14.jpg", label: "Bảng thi đấu Pickleball Nguyễn Kim" },
        { type: "image", src: "./assets/works/05-event/media-15.jpg", label: "Banner chào mừng vận động viên" },
        { type: "image", src: "./assets/works/05-event/media-17.jpg", label: "Standee nhà tài trợ Pickleball" },
        { type: "image", src: "./assets/works/05-event/media-16.jpg", label: "Standee Gala 1m8×0.8m" },
        { type: "image", src: "./assets/works/05-event/media-10.jpg", label: "Cổng Chào Tết Sự Kiện" },
        { type: "image", src: "./assets/works/05-event/media-09.jpg", label: "Backdrop Thời Trang Giấy" },
        { type: "image", src: "./assets/works/05-event/media-18.jpg", label: "Back to School 2025" }
      ]
    },
    {
      no: "06",
      variant: "dl-v4",
      pc: "#ff5a1f",
      pb: "#dbeafe",
      cat: "06 · Video & Motion",
      title: "VIDEO & MOTION GRAPHICS",
      summary:
        "Sản xuất video quảng cáo (TVC, BIDV Cashback), motion graphics 16:9, video ngắn TikTok Storytelling & hậu kỳ âm thanh/chuyển động chuyên nghiệp.",
      result: "✦ TVC · Motion Graphics · TikTok Story",
      client: "BIDV · Bầu LPI · TikTok Series",
      year: "2023 — 2026",
      scope: "Video Editing · Motion Graphics · Storytelling",
      tools: "After Effects, Premiere Pro, CapCut, Gemini, Codex",
      badge: "./assets/icon-ae.png",
      cover: { type: "video", src: "./assets/works/06-video/media-01.mp4" },
      gallery: [
        { type: "video", src: "./assets/works/06-video/media-01.mp4", label: "BAU_LPI_16X9 — Motion & Commercial Video" },
        { type: "video", src: "./assets/works/06-video/media-02.mp4", label: "BIDV CASHBACK — Quảng cáo & Motion" },
        { type: "video", src: "./assets/works/06-video/media-05.mp4", label: "Đế Chế Ngầm (P1) — TikTok Storytelling" },
        { type: "video", src: "./assets/works/05-event/media-04.mp4", label: "Standee Motion LED — AI Kỷ Nguyên Số" }
      ]
    },
    {
      no: "07",
      variant: "dl-v5",
      pc: "#1d4ed8",
      pb: "#e0e7ff",
      cat: "07 · AI Creative Projects",
      title: "AI CREATIVE PROJECTS",
      summary:
        "Ứng dụng trí tuệ nhân tạo (ChatGPT, Claude, Grok AI, Google Antigravity) vào sáng tạo hình ảnh 3D, video AI chuyển động điện ảnh, nhân vật và tự động hóa quy trình thiết kế.",
      result: "✦ AI Video · AI Image · Antigravity Automation",
      client: "SG.CR · R&D & Ứng dụng Thực tế Doanh nghiệp",
      year: "2024 — 2026",
      scope: "Prompt Engineering · AI Video · Workflow",
      tools: "ChatGPT, Claude, Antigravity, Grok AI, Gemini, Codex",
      badge: "./assets/icon-ai-img.png",
      cover: { type: "video", src: "./assets/works/06-video/media-03.mp4" },
      gallery: [
        { type: "video", src: "./assets/works/06-video/media-03.mp4", label: "AI Video Generation 01 (Grok AI)" },
        { type: "video", src: "./assets/works/06-video/media-04.mp4", label: "AI Video Generation 02 (Grok AI)" },
        { type: "video", src: "./assets/works/07-ai/grok-ai-03.mp4", label: "SG.CR — Happy Halloween Mascot (Grok AI)" },
        { type: "video", src: "./assets/works/07-ai/coming-soon.mp4", label: "SG.CR Electric — Coming Soon Teaser (AI Video)" },
        { type: "image", src: "./assets/works/05-event/media-01.jpg", label: "AI Trong Kỷ Nguyên Số — Visual Concept" },
        { type: "image", src: "./assets/project-07.jpg", label: "AI Creative Studio & Workflow 3D" }
      ]
    },
    {
      no: "08",
      slug: "08-content",
      variant: "dl-v4",
      pc: "#ec5c27",
      pb: "#ffedd5",
      cat: "08 · Content Creation & Social Video",
      title: "CONTENT CREATION & SOCIAL VIDEO PRODUCTION",
      summary:
        "Phát triển ý tưởng, viết kịch bản, quay dựng, hậu kỳ và triển khai video Social Media cho các thương hiệu nội dung trên Facebook và TikTok.",
      result: "✦ Người Dẫn Truyện · Bé Nghĩa Năng Lượng · Xe Điện Xứ Dừa",
      client: "Người Dẫn Truyện · Bé Nghĩa Năng Lượng · Xe Điện Xứ Dừa",
      year: "2024 — Present",
      scope: "Content Strategy · Scriptwriting · Filming · Video Editing · Social Media",
      tools: "Premiere Pro, After Effects, CapCut, Photoshop, Canva, ChatGPT, Gemini, Grok AI, Claude, Codex, Antigravity",
      badge: "./assets/icon-pr.png",
      manifestUrl: "./assets/works/08-content/manifest.json",
      cover: { type: "video", src: "./assets/works/06-video/media-05.mp4" },
      gallery: []
    }
  ];

  function renderCoverMarkup(cover, title, countLabel) {
    const pill = `<span class="dl-w-count-pill">${countLabel}</span>`;
    if (cover.type === "video") {
      return `<video class="dl-mask-fg" src="${cover.src}" autoplay muted loop playsinline preload="metadata" aria-label="${title}"></video>${pill}`;
    }
    return `<img class="dl-mask-blur" src="${cover.src}" alt="" aria-hidden="true" /><img class="dl-mask-fg" src="${cover.src}" alt="${title}" loading="lazy" />${pill}`;
  }

  const worksList = document.getElementById("worksList");
  const workArticles = [];
  if (worksList) {
    PROJECTS.forEach((p, idx) => {
      const article = document.createElement("article");
      article.className = `dl-wk ${p.variant}`;
      article.style.setProperty("--pc", p.pc);
      article.style.setProperty("--pb", p.pb);
      const countLabel = p.gallery.length
        ? `${p.gallery.length} sản phẩm · Bấm để xem`
        : "Khám phá bộ sưu tập · Bấm để xem";
      const btnLabel = p.gallery.length
        ? `Xem toàn bộ (${p.gallery.length}) sản phẩm →`
        : "Xem toàn bộ sản phẩm →";
      article.innerHTML = `
        <button type="button" class="dl-media" data-open-case="${idx}" aria-label="Xem chi tiết ${p.title}">
          <span class="dl-mask">${renderCoverMarkup(p.cover, p.title, countLabel)}</span>
          <img class="dl-w-badge3d" src="${p.badge}" alt="" aria-hidden="true" />
        </button>
        <div class="dl-w-text">
          <span class="dl-w-no">${p.no}</span>
          <small>${p.cat}</small>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <span class="dl-res">${p.result}</span>
          <button type="button" class="dl-w-btn" data-open-case="${idx}">${btnLabel}</button>
        </div>
      `;
      worksList.appendChild(article);
      workArticles[idx] = article;
    });
  }

  const totalWorksEl = document.getElementById("totalWorksCount");
  if (totalWorksEl) {
    totalWorksEl.textContent = String(PROJECTS.length).padStart(2, "0");
  }

  PROJECTS.forEach((p, idx) => {
    if (!p.manifestUrl) return;
    fetch(`${p.manifestUrl}?v=content-08-v1`)
      .then((res) => (res.ok ? res.json() : null))
      .then((manifest) => {
        if (!manifest) return;
        const cat = manifest.category || {};
        const rawItems = Array.isArray(manifest.artworks)
          ? manifest.artworks
          : Array.isArray(manifest.items)
            ? manifest.items
            : null;
        if (!rawItems) return;

        if (cat.heroSrc) {
          p.cover = { type: "image", src: `./${cat.heroSrc}` };
        }
        if (Array.isArray(cat.brands) && cat.brands.length) {
          p.client = cat.brands.join(" · ");
        }
        if (cat.scope) p.scope = cat.scope;
        if (cat.year) p.year = cat.year;
        if (Array.isArray(cat.tools) && cat.tools.length) {
          p.tools = cat.tools.map((t) => t.name).join(", ");
        }
        p.gallery = rawItems.map((item) => ({
          type: item.mediaType === "video" ? "video" : "image",
          src: `./${item.src || item.poster || ""}`,
          label: item.title
        }));

        const article = workArticles[idx];
        if (!article) return;
        const countLabel = `${p.gallery.length} sản phẩm · Bấm để xem`;
        const mask = article.querySelector(".dl-mask");
        if (mask) mask.innerHTML = renderCoverMarkup(p.cover, p.title, countLabel);
        const btn = article.querySelector(".dl-w-btn");
        if (btn) btn.textContent = `Xem toàn bộ (${p.gallery.length}) sản phẩm →`;
      })
      .catch(() => {});
  });

  /* 3D tilt hover on project media cards */
  document.querySelectorAll(".dl-media").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const my = ((e.clientY - r.top) / r.height) * 2 - 1;
      card.style.setProperty("--mx", mx.toFixed(3));
      card.style.setProperty("--my", my.toFixed(3));
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--mx", "0");
      card.style.setProperty("--my", "0");
    });
  });

  /* Case Study Modal Logic */
  const caseModal = document.getElementById("caseModal");
  const caseCount = document.getElementById("caseCount");
  const caseCat = document.getElementById("caseCat");
  const caseTitle = document.getElementById("caseTitle");
  const caseHero = document.getElementById("caseHero");
  const caseMeta = document.getElementById("caseMeta");
  const caseDesc = document.getElementById("caseDesc");
  const caseRes = document.getElementById("caseRes");
  const caseGallery = document.getElementById("caseGallery");
  const caseGalleryTitle = document.getElementById("caseGalleryTitle");
  const caseNextTitle = document.getElementById("caseNextTitle");
  let activeIdx = 0;

  function setHeroMedia(item, title) {
    if (item.type === "video") {
      caseHero.innerHTML = `<video src="${item.src}" controls autoplay playsinline aria-label="${title}"></video>`;
    } else {
      caseHero.innerHTML = `<img src="${item.src}" alt="${title}" />`;
    }
  }

  function renderCase(idx) {
    activeIdx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeIdx];
    const next = PROJECTS[(activeIdx + 1) % PROJECTS.length];

    caseModal.style.setProperty("--pc", p.pc);
    caseModal.style.setProperty("--pb", p.pb);
    caseCount.textContent = `${p.no} / ${String(PROJECTS.length).padStart(2, "0")}`;
    caseCat.textContent = p.cat;
    caseTitle.textContent = p.title;
    setHeroMedia(p.gallery[0], p.title);
    caseMeta.innerHTML = `
      <div><dt>Thương hiệu / Lĩnh vực</dt><dd>${p.client}</dd></div>
      <div><dt>Thời gian</dt><dd>${p.year}</dd></div>
      <div><dt>Phạm vi</dt><dd>${p.scope}</dd></div>
      <div><dt>Công cụ</dt><dd>${p.tools}</dd></div>
    `;
    caseDesc.textContent = p.summary;
    caseRes.textContent = p.result;
    caseGalleryTitle.textContent = `Bộ sưu tập thực tế (${p.gallery.length} sản phẩm — bấm ảnh để phóng to)`;
    const videos = p.gallery.map((item, i) => ({ ...item, i })).filter((x) => x.type === "video");
    const images = p.gallery.map((item, i) => ({ ...item, i })).filter((x) => x.type === "image");
    let html = "";
    if (videos.length) {
      html += `<div><h4 class="dl-gallery-subhead">Video &amp; Motion (${videos.length})</h4><div class="dl-gallery-videos">` +
        videos.map((v) => `<div class="dl-gallery-item"><video src="${v.src}" controls preload="metadata" playsinline></video><span>${v.label}</span></div>`).join("") +
        `</div></div>`;
    }
    if (images.length) {
      html += `<div><h4 class="dl-gallery-subhead">Hình ảnh thiết kế (${images.length})</h4><div class="dl-gallery-masonry">` +
        images.map((im) => `<div class="dl-gallery-item"><img src="${im.src}" alt="${im.label}" loading="lazy" style="cursor:pointer" data-preview-idx="${im.i}" /><span>${im.label}</span></div>`).join("") +
        `</div></div>`;
    }
    caseGallery.innerHTML = html;
    caseNextTitle.textContent = next.title;
    caseModal.scrollTop = 0;
  }

  caseGallery?.addEventListener("click", (e) => {
    const img = e.target.closest("[data-preview-idx]");
    if (img) {
      const item = PROJECTS[activeIdx].gallery[Number(img.dataset.previewIdx)];
      setHeroMedia(item, item.label);
      caseModal.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  function openCase(idx) {
    renderCase(idx);
    caseModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCase() {
    // Pause any playing videos inside modal
    caseModal.querySelectorAll("video").forEach((v) => v.pause());
    caseModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-case]");
    if (trigger) { const paths = ["01-commercial","02-campaign","03-social","04-ecommerce","05-event","06-video","07-ai","08-content"]; location.href = "./" + (PROJECTS[Number(trigger.dataset.openCase)]?.slug || paths[Number(trigger.dataset.openCase)]) + "/index.html"; }
  });

  document.getElementById("casePrev")?.addEventListener("click", () => renderCase(activeIdx - 1));
  document.getElementById("caseNext")?.addEventListener("click", () => renderCase(activeIdx + 1));
  document.getElementById("caseNextBig")?.addEventListener("click", () => renderCase(activeIdx + 1));
  document.getElementById("caseClose")?.addEventListener("click", closeCase);
  document.getElementById("caseCloseBottom")?.addEventListener("click", closeCase);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && caseModal.hidden && osWin && !osWin.hidden) {
      closeOsWin();
      return;
    }
    if (caseModal.hidden) return;
    if (e.key === "Escape") closeCase();
    if (e.key === "ArrowLeft") renderCase(activeIdx - 1);
    if (e.key === "ArrowRight") renderCase(activeIdx + 1);
  });

  /* -------------------- 6. Scroll Reveal & Parallax Progress (--p) -------------------- */
  const crtScreen = document.getElementById("crtScreen");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          if (entry.target === crtScreen) crtScreen.classList.add("dl-on");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll("[data-reveal], .dl-wk").forEach((el) => revealObserver.observe(el));
  if (crtScreen) revealObserver.observe(crtScreen);

  const parallaxEls = document.querySelectorAll("[data-parallax], .dl-wk");
  let ticking = false;
  function updateParallax() {
    const vh = window.innerHeight;
    parallaxEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      el.style.setProperty("--p", progress.toFixed(4));
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateParallax();

  /* -------------------- 7. Interactive Envelope -------------------- */
  const envBtn = document.getElementById("envBtn");
  envBtn?.addEventListener("click", () => {
    const open = envBtn.classList.toggle("dl-env-open");
    envBtn.setAttribute("aria-expanded", String(open));
  });
})();
