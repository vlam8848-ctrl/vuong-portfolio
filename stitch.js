/* ==========================================================================
   Vương Studio — Stitch AI Design Portfolio Script
   Prompt Matcher · Filter Tabs · Theme Toggle · 13 3D Icons · Multi-Media Modal
   ========================================================================== */

(() => {
  const TOOLS = [
    { name: "Photoshop (Ps)", cat: "Graphic Design", icon: "./assets/icon-ps.png" },
    { name: "Illustrator (Ai)", cat: "Graphic Design", icon: "./assets/icon-ai.png" },
    { name: "Canva", cat: "Graphic Design", icon: "./assets/icon-canva.png" },
    { name: "After Effects (Ae)", cat: "Video & Motion", icon: "./assets/icon-ae.png" },
    { name: "Premiere Pro (Pr)", cat: "Video & Motion", icon: "./assets/icon-pr.png" },
    { name: "CapCut", cat: "Video & Motion", icon: "./assets/icon-capcut.png" },
    { name: "ChatGPT", cat: "AI Creative", icon: "./assets/icon-chatgpt.png" },
    { name: "Claude", cat: "AI Creative", icon: "./assets/icon-claude.png" },
    { name: "Google Antigravity", cat: "AI Coding", icon: "./assets/icon-antigravity.png" },
    { name: "Google Stitch", cat: "AI UI Design", icon: "./assets/icon-stitch.png" },
    { name: "AI Image Gen", cat: "AI Visual", icon: "./assets/icon-ai-img.png" },
    { name: "AI Video Gen", cat: "AI Video", icon: "./assets/icon-ai-vid.png" },
    { name: "AI Automation", cat: "Workflow", icon: "./assets/icon-ai-auto.png" }
  ];

  const PROJECTS = [
    {
      no: "01",
      group: "graphic",
      cat: "Commercial & Advertising",
      title: "COMMERCIAL & ADVERTISING DESIGN",
      summary: "Thiết kế hình ảnh quảng cáo sản phẩm công nghệ, thiết bị điện tử (ASUS ProArt, NUC Mini PC, HP).",
      date: "13 ấn phẩm · 2023–2026",
      cover: { type: "image", src: "./assets/works/01-commercial/media-13.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/01-commercial/media-13.jpg", label: "ASUS ProArt & NUC — Key Visual 20/11" },
        { type: "image", src: "./assets/works/01-commercial/media-04.jpg", label: "ASUS ProArt PA248QFV — Hiển thị sắc nét" },
        { type: "image", src: "./assets/works/01-commercial/media-05.jpg", label: "Commercial Tech Banner 02" },
        { type: "image", src: "./assets/works/01-commercial/media-06.jpg", label: "Commercial Tech Banner 03" },
        { type: "image", src: "./assets/works/01-commercial/media-08.jpg", label: "Commercial Tech Banner 04" },
        { type: "image", src: "./assets/works/01-commercial/media-01.jpg", label: "Product Feature 01" },
        { type: "image", src: "./assets/works/01-commercial/media-02.jpg", label: "Product Feature 02" },
        { type: "image", src: "./assets/works/01-commercial/media-03.jpg", label: "Product Feature 03" },
        { type: "image", src: "./assets/works/01-commercial/media-10.jpg", label: "HP 280 G9 Desktop" },
        { type: "image", src: "./assets/works/01-commercial/media-11.jpg", label: "Commercial Visual OP1" }
      ]
    },
    {
      no: "02",
      group: "graphic",
      cat: "Marketing Campaign",
      title: "MARKETING CAMPAIGN",
      summary: "Concept & key visual cho Black Friday, Giáng Sinh, Halloween, FujiHome và khuyến mãi theo mùa.",
      date: "5 chiến dịch · 2023–2026",
      cover: { type: "image", src: "./assets/works/02-campaign/media-02.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/02-campaign/media-02.jpg", label: "Black Friday — Build cấu hình giảm linh đình" },
        { type: "image", src: "./assets/works/02-campaign/media-01.jpg", label: "FujiHome — Gia dụng chính hãng" },
        { type: "image", src: "./assets/works/02-campaign/media-05.jpg", label: "Halloween — Logitech Giải pháp hội họp" },
        { type: "image", src: "./assets/works/02-campaign/media-03.jpg", label: "Giáng Sinh — ASUS NUC 15 Series" },
        { type: "image", src: "./assets/works/02-campaign/media-04.jpg", label: "Giáng Sinh — Dell Laptop" }
      ]
    },
    {
      no: "03",
      group: "graphic",
      cat: "Social Media Design",
      title: "SOCIAL MEDIA DESIGN",
      summary: "Nội dung truyền thông Facebook, TikTok cho Nguyễn Kim × HP Poly, Ricoh, Chính Nhân.",
      date: "3 bộ album · 2023–2026",
      cover: { type: "image", src: "./assets/works/03-social/media-03.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/03-social/media-03.jpg", label: "Nguyễn Kim × HP Poly — Social Album" },
        { type: "image", src: "./assets/works/03-social/media-02.jpg", label: "Giáng Sinh Gõ Cửa — Máy quét Ricoh" },
        { type: "image", src: "./assets/works/03-social/media-01.jpg", label: "Chính Nhân — Social Series" }
      ]
    },
    {
      no: "04",
      group: "graphic",
      cat: "E-commerce & Web",
      title: "E-COMMERCE & WEBSITE DESIGN",
      summary: "Banner website, pop-up trang chủ, thumbnail sản phẩm và landing page thương mại điện tử.",
      date: "5 giao diện · 2023–2026",
      cover: { type: "image", src: "./assets/works/04-ecommerce/media-01.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/04-ecommerce/media-01.jpg", label: "Chính Nhân — Black Friday Web Pop-up" },
        { type: "image", src: "./assets/works/04-ecommerce/media-05.jpg", label: "Nguyễn Kim — Noel Web Pop-up" },
        { type: "image", src: "./assets/works/04-ecommerce/media-03.jpg", label: "Chính Nhân — Noel E-commerce Banner" },
        { type: "image", src: "./assets/works/04-ecommerce/media-04.jpg", label: "Noel Website Campaign" },
        { type: "image", src: "./assets/works/04-ecommerce/media-02.jpg", label: "NKC Website Layout" }
      ]
    },
    {
      no: "05",
      group: "graphic",
      cat: "Event & Print POSM",
      title: "EVENT & PRINT DESIGN",
      summary: "Poster, backdrop 7m×4m, màn hình LED, standee tĩnh/động & ấn phẩm giải Pickleball.",
      date: "10+ ấn phẩm · 2023–2026",
      cover: { type: "image", src: "./assets/works/05-event/media-01.jpg" },
      gallery: [
        { type: "image", src: "./assets/works/05-event/media-01.jpg", label: "AI Trong Kỷ Nguyên Số — Key Visual" },
        { type: "image", src: "./assets/works/05-event/media-02.jpg", label: "Backdrop Đón Khách — AI Kỷ Nguyên Số" },
        { type: "image", src: "./assets/works/05-event/media-03.jpg", label: "Photobooth Check-in Sự Kiện" },
        { type: "video", src: "./assets/works/05-event/media-04.mp4", label: "Standee Động LED (MP4)" },
        { type: "image", src: "./assets/works/05-event/media-06.jpg", label: "Màn Hình LED Sân Khấu" },
        { type: "image", src: "./assets/works/05-event/media-13.jpg", label: "Backdrop Gala Dinner Pickleball" },
        { type: "image", src: "./assets/works/05-event/media-12.jpg", label: "Backdrop Sân 7m×4m" },
        { type: "image", src: "./assets/works/05-event/media-10.jpg", label: "Cổng Chào Tết Sự Kiện" }
      ]
    },
    {
      no: "06",
      group: "video-ai",
      cat: "Video & Motion Graphics",
      title: "VIDEO & MOTION GRAPHICS",
      summary: "Sản xuất TVC quảng cáo (BIDV Cashback, Bầu LPI), motion graphics và TikTok Storytelling.",
      date: "4 video · 2023–2026",
      cover: { type: "video", src: "./assets/works/06-video/media-01.mp4" },
      gallery: [
        { type: "video", src: "./assets/works/06-video/media-01.mp4", label: "BAU_LPI_16X9 — Motion & Commercial Video" },
        { type: "video", src: "./assets/works/06-video/media-02.mp4", label: "BIDV CASHBACK — Quảng cáo & Motion" },
        { type: "video", src: "./assets/works/06-video/media-05.mp4", label: "Đế Chế Ngầm (P1) — TikTok Storytelling" },
        { type: "video", src: "./assets/works/05-event/media-04.mp4", label: "Standee Motion LED" }
      ]
    },
    {
      no: "07",
      group: "video-ai",
      cat: "AI Creative Projects",
      title: "AI CREATIVE PROJECTS",
      summary: "Ứng dụng ChatGPT, Claude, Grok AI, Google Stitch & Antigravity vào tạo ảnh/video AI và tự động hóa.",
      date: "4 sản phẩm AI · 2024–2026",
      cover: { type: "video", src: "./assets/works/06-video/media-03.mp4" },
      gallery: [
        { type: "video", src: "./assets/works/06-video/media-03.mp4", label: "AI Video Generation 01 (Grok AI)" },
        { type: "video", src: "./assets/works/06-video/media-04.mp4", label: "AI Video Generation 02 (Grok AI)" },
        { type: "image", src: "./assets/works/05-event/media-01.jpg", label: "AI Trong Kỷ Nguyên Số" },
        { type: "image", src: "./assets/project-07.jpg", label: "AI Creative Studio 3D" }
      ]
    }
  ];

  /* Render Tools Grid */
  const toolsGrid = document.getElementById("stToolsGrid");
  if (toolsGrid) {
    toolsGrid.innerHTML = TOOLS.map(
      (t) => `
      <div class="st-tool-tile">
        <img src="${t.icon}" alt="${t.name}" loading="lazy" />
        <b>${t.name}</b>
        <small>${t.cat}</small>
      </div>`
    ).join("");
  }

  /* Render Recent Projects Compact List */
  const recentList = document.getElementById("stRecentList");
  if (recentList) {
    recentList.innerHTML = PROJECTS.slice(0, 5)
      .map((p, idx) => {
        const thumb =
          p.cover.type === "video"
            ? `<video src="${p.cover.src}" muted preload="metadata" playsinline></video>`
            : `<img src="${p.cover.src}" alt="${p.title}" loading="lazy" />`;
        return `
        <button type="button" class="st-recent-item" data-open-case="${idx}">
          <span class="st-recent-thumb">${thumb}</span>
          <span class="st-recent-meta">
            <b>${p.no}. ${p.title}</b>
            <span>${p.cat} · ${p.date}</span>
          </span>
        </button>`;
      })
      .join("");
  }

  /* Render Works Showcase Grid with Filter */
  const worksGrid = document.getElementById("stWorksGrid");
  let currentFilter = "all";

  function renderWorks(filter = "all") {
    currentFilter = filter;
    const list = PROJECTS.map((p, idx) => ({ ...p, idx })).filter(
      (p) => filter === "all" || p.group === filter
    );
    worksGrid.innerHTML = list
      .map((p) => {
        const media =
          p.cover.type === "video"
            ? `<video class="st-work-fg" src="${p.cover.src}" autoplay muted loop playsinline preload="metadata"></video>`
            : `<img class="st-work-blur" src="${p.cover.src}" alt="" /><img class="st-work-fg" src="${p.cover.src}" alt="${p.title}" loading="lazy" />`;
        return `
        <button type="button" class="st-work-card" data-open-case="${p.idx}">
          <div class="st-work-frame">
            ${media}
            <span class="st-work-count">${p.gallery.length} sản phẩm</span>
          </div>
          <div class="st-work-body">
            <small>${p.no} · ${p.cat}</small>
            <h3>${p.title}</h3>
            <p>${p.summary}</p>
          </div>
        </button>`;
      })
      .join("");
  }
  renderWorks("all");

  document.querySelectorAll(".st-seg button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".st-seg button").forEach((b) => b.classList.remove("is-on"));
      btn.classList.add("is-on");
      renderWorks(btn.dataset.filter);
    });
  });

  /* Theme Toggle (Light Stitch <-> Dark Stitch #191a1f) */
  function toggleTheme() {
    document.body.classList.toggle("st-dark");
  }
  document.getElementById("stPaletteBtn")?.addEventListener("click", toggleTheme);
  document.getElementById("stThemeHeaderBtn")?.addEventListener("click", toggleTheme);

  /* Interactive AI Prompt Composer */
  const promptInput = document.getElementById("stPromptInput");
  const aiReply = document.getElementById("stAiReply");
  const aiMatchTitle = document.getElementById("stAiMatchTitle");
  const aiMatchDesc = document.getElementById("stAiMatchDesc");
  const aiOpenCase = document.getElementById("stAiOpenCase");
  let matchedIdx = 0;

  function matchPrompt(text) {
    const q = (text || "").toLowerCase();
    if (/video|motion|tvc|tiktok|bidv|ae|premiere|capcut/.test(q)) matchedIdx = 5;
    else if (/ai|stitch|antigravity|grok|prompt|tự động|automation/.test(q)) matchedIdx = 6;
    else if (/black friday|giáng sinh|noel|halloween|campaign|chiến dịch/.test(q)) matchedIdx = 1;
    else if (/social|facebook|album|ricoh|nguyễn kim/.test(q)) matchedIdx = 2;
    else if (/web|landing|e-commerce|tmđt|pop-up|popup/.test(q)) matchedIdx = 3;
    else if (/event|backdrop|standee|poster|sự kiện|pickleball|led|in ấn/.test(q)) matchedIdx = 4;
    else matchedIdx = 0;

    const p = PROJECTS[matchedIdx];
    aiMatchTitle.textContent = `✨ Vương Studio gợi ý: ${p.no}. ${p.title}`;
    aiMatchDesc.textContent = `${p.summary} (${p.gallery.length} sản phẩm thực tế sẵn sàng xem ngay).`;
    aiReply.hidden = false;
  }

  document.getElementById("stSubmitBtn")?.addEventListener("click", () => {
    matchPrompt(promptInput.value);
  });

  promptInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      matchPrompt(promptInput.value);
    }
  });

  document.querySelectorAll("[data-prompt]").forEach((chip) => {
    chip.addEventListener("click", () => {
      promptInput.value = chip.dataset.prompt;
      matchPrompt(chip.dataset.prompt);
    });
  });

  document.getElementById("stSampleBtn")?.addEventListener("click", () => {
    const samples = [
      "Thiết kế banner công nghệ ASUS ProArt",
      "Chiến dịch Black Friday & Giáng Sinh",
      "Sản xuất video AI & Motion Graphics"
    ];
    const next = samples[Math.floor(Math.random() * samples.length)];
    promptInput.value = next;
    matchPrompt(next);
  });

  aiOpenCase?.addEventListener("click", () => openModal(matchedIdx));

  /* Case Study Modal (Masonry + Video Row) */
  const modal = document.getElementById("stModal");
  const modalCount = document.getElementById("stModalCount");
  const modalCat = document.getElementById("stModalCat");
  const modalTitle = document.getElementById("stModalTitle");
  const modalDesc = document.getElementById("stModalDesc");
  const modalHero = document.getElementById("stModalHero");
  const modalGallery = document.getElementById("stModalGallery");
  let activeIdx = 0;

  function setModalHero(item, title) {
    modalHero.innerHTML =
      item.type === "video"
        ? `<video src="${item.src}" controls autoplay playsinline aria-label="${title}"></video>`
        : `<img src="${item.src}" alt="${title}" />`;
  }

  function renderModal(idx) {
    activeIdx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeIdx];
    modalCount.textContent = `${p.no} / 0${PROJECTS.length}`;
    modalCat.textContent = p.cat;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.summary;
    setModalHero(p.gallery[0], p.title);

    const videos = p.gallery.map((x, i) => ({ ...x, i })).filter((x) => x.type === "video");
    const images = p.gallery.map((x, i) => ({ ...x, i })).filter((x) => x.type === "image");
    let html = "";
    if (videos.length) {
      html += `<h3 style="margin:0 0 12px;font-size:14px;text-transform:uppercase;color:var(--muted)">Video &amp; Motion (${videos.length})</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px">
          ${videos.map((v) => `<div class="st-gal-item" style="margin:0"><video src="${v.src}" controls preload="metadata" playsinline></video><span>${v.label}</span></div>`).join("")}
        </div>`;
    }
    if (images.length) {
      html += `<h3 style="margin:0 0 12px;font-size:14px;text-transform:uppercase;color:var(--muted)">Hình ảnh thiết kế (${images.length} — bấm để phóng to)</h3>
        <div class="st-masonry">
          ${images.map((im) => `<div class="st-gal-item"><img src="${im.src}" alt="${im.label}" loading="lazy" style="cursor:pointer" data-st-preview="${im.i}" /><span>${im.label}</span></div>`).join("")}
        </div>`;
    }
    modalGallery.innerHTML = html;
    modal.scrollTop = 0;
  }

  function openModal(idx) {
    renderModal(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.querySelectorAll("video").forEach((v) => v.pause());
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-case]");
    if (trigger) openModal(Number(trigger.dataset.openCase));
  });

  modalGallery?.addEventListener("click", (e) => {
    const im = e.target.closest("[data-st-preview]");
    if (im) {
      const item = PROJECTS[activeIdx].gallery[Number(im.dataset.stPreview)];
      setModalHero(item, item.label);
      modal.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.getElementById("stModalPrev")?.addEventListener("click", () => renderModal(activeIdx - 1));
  document.getElementById("stModalNext")?.addEventListener("click", () => renderModal(activeIdx + 1));
  document.getElementById("stModalClose")?.addEventListener("click", closeModal);
  document.getElementById("stPrevWork")?.addEventListener("click", () => openModal(activeIdx - 1));
  document.getElementById("stNextWork")?.addEventListener("click", () => openModal(activeIdx + 1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(activeIdx - 1);
    if (e.key === "ArrowRight") renderModal(activeIdx + 1);
  });
})();
