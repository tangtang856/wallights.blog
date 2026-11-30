/**
 * Wallights.blog - Pure Native Client Scripts
 * Handles mobile drawer, interactive airport comparator, search/filter
 * Strictly zero external dependencies, works with file:// protocol
 */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Menu Toggle
  const mobileToggleBtn = document.querySelector(".mobile-toggle");
  const mobileNavPanel = document.querySelector(".mobile-nav-panel");

  if (mobileToggleBtn && mobileNavPanel) {
    mobileToggleBtn.addEventListener("click", function () {
      const isVisible = mobileNavPanel.style.display === "block";
      mobileNavPanel.style.display = isVisible ? "none" : "block";
    });

    mobileNavPanel.addEventListener("click", function (e) {
      if (e.target === mobileNavPanel) {
        mobileNavPanel.style.display = "none";
      }
    });
  }

  // 2. Interactive Compare Matrix Tool
  const compareTableContainer = document.getElementById("compare-matrix-wrap");
  const slot1 = document.getElementById("compare-slot-1");
  const slot2 = document.getElementById("compare-slot-2");
  const slot3 = document.getElementById("compare-slot-3");

  if (compareTableContainer && typeof AIRPORTS_DATA !== "undefined" && slot1 && slot2) {
    function populateDropdowns() {
      const slots = [slot1, slot2, slot3];
      slots.forEach((slot, index) => {
        if (!slot) return;
        slot.innerHTML = index === 2 ? '<option value="">-- 选择第3家机场 (可选) --</option>' : '<option value="">-- 请选择机场 --</option>';
        AIRPORTS_DATA.forEach(ap => {
          const opt = document.createElement("option");
          opt.value = ap.id;
          opt.textContent = ap.name;
          slot.appendChild(opt);
        });
      });

      // Default selection
      if (slot1.options.length > 1) slot1.selectedIndex = 1; // FlyingBird
      if (slot2.options.length > 2) slot2.selectedIndex = 2; // Wlink
      if (slot3 && slot3.options.length > 3) slot3.selectedIndex = 3; // Suda
    }

    function renderCompareMatrix() {
      const selectedIds = [slot1.value, slot2.value, slot3 ? slot3.value : ""].filter(Boolean);
      const selectedAirports = selectedIds.map(id => AIRPORTS_DATA.find(a => a.id === id)).filter(Boolean);

      if (selectedAirports.length === 0) {
        compareTableContainer.innerHTML = '<div class="alert-box alert-warning">请至少选择一家机场以查看参数对比。</div>';
        return;
      }

      // Check current path depth to compute relative prefix to review pages
      // compare/index.html -> review/slug/index.html is "../review/slug/index.html"
      const prefix = "../";

      let html = '<div class="table-responsive"><table class="data-table">';
      
      // Header Row
      html += '<thead><tr><th style="width: 180px;">对比维度</th>';
      selectedAirports.forEach(ap => {
        html += `<th style="text-align: center;"><strong>${ap.name}</strong><br><span style="font-size: 0.8rem; font-weight: normal; color: var(--primary);">${ap.lineType}</span></th>`;
      });
      html += '</tr></thead><tbody>';

      // Dimensions
      const rows = [
        { label: "起步套餐价格", render: ap => `<strong style="font-size: 1.1rem; color: var(--neutral-dark);">${ap.currency}${ap.startingPrice}</strong> / ${ap.billingCycle}` },
        { label: "起始套餐流量", render: ap => `<strong>${ap.startingTraffic} ${ap.trafficUnit}</strong>` },
        { label: "单 GB 折合单价", render: ap => `<span style="color: var(--success); font-weight: 700;">¥${ap.unitPricePerGB.toFixed(3)}</span> / GB` },
        { label: "线路架构类型", render: ap => ap.lineType },
        { label: "支持协议", render: ap => ap.protocols.map(p => `<span class="tag-badge">${p}</span>`).join(" ") },
        { label: "节点主流覆盖", render: ap => ap.regions.slice(0, 5).join("、") + (ap.regions.length > 5 ? " 等" : "") },
        { label: "同时在线设备", render: ap => ap.deviceLimit },
        { label: "AI 智能模型解锁", render: ap => ap.aiSupport.join("、") },
        { label: "海外流媒体解锁", render: ap => ap.streamingSupport.join("、") },
        { label: "核验状态", render: ap => `<span class="tag-badge tag-verified">${ap.testStatus}</span>` },
        { 
          label: "核心优势特点", 
          render: ap => '<ul style="margin: 0; padding-left: 18px; font-size: 0.86rem; text-align: left;">' + ap.advantages.map(adv => `<li>${adv}</li>`).join("") + '</ul>' 
        },
        { 
          label: "使用注意事项", 
          render: ap => '<ul style="margin: 0; padding-left: 18px; font-size: 0.86rem; text-align: left; color: var(--warning);">' + ap.disadvantages.map(dis => `<li>${dis}</li>`).join("") + '</ul>' 
        },
        {
          label: "详细评测与直达",
          render: ap => `<a href="${prefix}review/${ap.slug}/index.html" class="hero-btn hero-btn-outline" style="font-size: 0.82rem; padding: 6px 12px; margin-right: 6px;">深度评测</a> <a href="${prefix}airport/${ap.slug}/index.html" class="hero-btn hero-btn-primary" style="font-size: 0.82rem; padding: 6px 12px;">档案库</a>`
        }
      ];

      rows.forEach(r => {
        html += `<tr><td><strong>${r.label}</strong></td>`;
        selectedAirports.forEach(ap => {
          html += `<td style="text-align: center;">${r.render(ap)}</td>`;
        });
        html += '</tr>';
      });

      html += '</tbody></table></div>';
      compareTableContainer.innerHTML = html;
    }

    populateDropdowns();
    renderCompareMatrix();

    slot1.addEventListener("change", renderCompareMatrix);
    slot2.addEventListener("change", renderCompareMatrix);
    if (slot3) slot3.addEventListener("change", renderCompareMatrix);
  }

  // 3. Quick Filter / Keyword Highlight
  const filterInput = document.getElementById("airport-filter-input");
  if (filterInput) {
    filterInput.addEventListener("input", function (e) {
      const keyword = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll(".airport-card");
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (!keyword || text.includes(keyword)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // 4. Header Contact Us Dropdown Toggle
  const contactWrapper = document.querySelector('.nav-contact-wrapper');
  const contactBtn = document.getElementById('headerContactBtn');
  if (contactBtn && contactWrapper) {
    contactBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      contactWrapper.classList.toggle('active');
    });

    document.addEventListener('click', function (e) {
      if (!contactWrapper.contains(e.target)) {
        contactWrapper.classList.remove('active');
      }
    });
  }

});
