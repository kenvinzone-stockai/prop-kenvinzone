/* ============================================================================
   EARN2TRADE ACCESS (25K · 50K · 100K · 150K LIVESIM) — UNIFIED COCKPIT ENGINE
   - Renders 6-tile Account Spec Strip (trading size + payout rules)
   - Dynamically plots SVG Equity & Safety Cushion Chart from live inputs
   - Renders Strategy A vs B comparison & Wave 1–4 Flexible Roadmap
   ============================================================================ */
(function () {
  const curBalIn = document.getElementById("e2tCurBalance");
  const daysDoneIn = document.getElementById("e2tDaysDone");
  const dailyIn = document.getElementById("e2tDailyProfit");
  const minBufIn = document.getElementById("e2tMinBuffer");
  const reqInputs = [1, 2, 3, 4].map((i) => document.getElementById("e2tReq" + i));
  const reqLabels = [1, 2, 3, 4].map((i) => document.getElementById("e2tReqLabel" + i));
  const specStrip = document.getElementById("e2tTierSpecStrip");
  const svgWrap = document.getElementById("e2tDynamicSvgWrap");
  const compareGrid = document.getElementById("e2tStrategyCompareGrid");
  const outBox = document.getElementById("e2tPlannerOutput");
  if (!curBalIn || !outBox || reqInputs.some((el) => !el)) return;

  const TIERS = {
    "25k": {
      label: "25K Access",
      startBal: 25000,
      floorLock: 25100,
      minWinDay: 100,
      caps: [1000, 1000, 1250, 1250],
      riskGuide: "$75–$100/lệnh (2–3 MNQ / 2–3 MGC)",
      dllGuide: "Không có Hard DLL · Self-DLL -$300/d",
      defaultBal: 25000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 150, minBuf: 250, reqs: [750, 1000, 1250, 1250], label: "Rút ngay Ngày 5 ($25,750)" },
        balanced: { daily: 150, minBuf: 500, reqs: [1000, 1000, 1250, 1250], label: "Tối ưu Cap $1,000 & Đệm $500+" },
        safe: { daily: 150, minBuf: 1000, reqs: [1000, 1000, 1250, 1250], label: "Đệm dày $1,000" }
      }
    },
    "50k": {
      label: "50K Access",
      startBal: 50000,
      floorLock: 50100,
      minWinDay: 150,
      caps: [2000, 2000, 2500, 2500],
      riskGuide: "$150–$200/lệnh (4–6 MNQ / 4–5 MGC)",
      dllGuide: "Không có Hard DLL · Self-DLL -$600/d",
      defaultBal: 50600,
      defaultDaysDone: 2,
      presets: {
        fast: { daily: 300, minBuf: 650, reqs: [1500, 2000, 2500, 2500], label: "Rút ngay Ngày 5 ($51,500)" },
        balanced: { daily: 300, minBuf: 900, reqs: [2000, 2000, 2500, 2500], label: "Tối ưu Cap $2,000 & Đệm $1,000" },
        safe: { daily: 300, minBuf: 1900, reqs: [2000, 2000, 2500, 2500], label: "Mốc $53K · Đệm dày $1,900" }
      }
    },
    "100k": {
      label: "100K Access",
      startBal: 100000,
      floorLock: 100100,
      minWinDay: 200,
      caps: [2500, 2500, 3500, 3500],
      riskGuide: "$300–$350/lệnh (7–10 MNQ / 8–10 MGC)",
      dllGuide: "Không có Hard DLL · Self-DLL -$900/d",
      defaultBal: 100000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 500, minBuf: 1000, reqs: [2500, 2500, 3500, 3500], label: "Rút ngay Ngày 5 ($102,500)" },
        balanced: { daily: 500, minBuf: 1900, reqs: [2500, 2500, 3500, 3500], label: "Tối ưu Cap $2,500 & Đệm $1,900+" },
        safe: { daily: 500, minBuf: 2900, reqs: [2500, 2500, 3500, 3500], label: "Đệm dày $2,900+" }
      }
    },
    "150k": {
      label: "150K Access",
      startBal: 150000,
      floorLock: 150100,
      minWinDay: 250,
      caps: [3000, 3000, 4500, 4500],
      riskGuide: "$450/lệnh (10–11 MNQ / 11 MGC · max 12M)",
      dllGuide: "Không có Hard DLL · Self-DLL -$1,350/d",
      defaultBal: 150000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 600, minBuf: 1400, reqs: [3000, 3000, 4500, 4500], label: "Rút ngay Ngày 5 ($153,000)" },
        balanced: { daily: 600, minBuf: 2400, reqs: [3000, 3000, 4500, 4500], label: "Tối ưu Cap $3,000 & Đệm $2,400+" },
        safe: { daily: 600, minBuf: 3900, reqs: [3000, 3000, 4500, 4500], label: "Đệm dày $3,900+" }
      }
    }
  };

  let activeTierKey = "50k";
  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function computeRoadmap(tier, startBal, initialDaysDone, daily, minBuf, reqValues) {
    let bal = Math.max(tier.startBal, startBal);
    let totalDaysAdded = 0;
    let totalNet = 0;
    const rows = [];

    for (let i = 0; i < 4; i++) {
      const cap = tier.caps[i];
      const rawReq = Number(reqValues[i]) || 500;
      const req = Math.min(cap, Math.max(500, rawReq));
      const wasCapped = rawReq > cap;
      const gross = req * 0.5;
      const net = gross * 0.9;

      const minBalForReq = tier.startBal + req;
      const minBalForBuf = tier.floorLock + minBuf + gross;
      const targetBalBefore = Math.max(minBalForReq, minBalForBuf);

      const profitNeeded = Math.max(0, targetBalBefore - bal);
      const daysForProfit = Math.ceil(profitNeeded / daily);
      const minWinDaysNeeded = i === 0 ? Math.max(0, 5 - initialDaysDone) : 5;
      const daysAdded = Math.max(minWinDaysNeeded, daysForProfit);

      totalDaysAdded += daysAdded;
      const cumDays = initialDaysDone + totalDaysAdded;
      const balBefore = bal + daysAdded * daily;
      const balAfter = balBefore - gross;
      const cushion = balAfter - tier.floorLock;
      totalNet += net;
      bal = balAfter;

      rows.push({
        wave: i + 1,
        daysAdded,
        cumDays,
        balBefore,
        req,
        cap,
        wasCapped,
        gross,
        net,
        balAfter,
        cushion
      });
    }

    return { rows, totalDaysAdded, totalNet, finalBal: bal, finalCushion: bal - tier.floorLock };
  }

  function renderSpecStrip(tier) {
    if (!specStrip) return;
    specStrip.innerHTML = `
      <div class="meta-tile">
        <div class="meta-tile-label">Risk &amp; Size gợi ý</div>
        <div class="meta-tile-val mono" style="color:var(--kz-cyan);font-size:13.5px">${tier.riskGuide}</div>
      </div>
      <div class="meta-tile">
        <div class="meta-tile-label">Giới hạn lỗ ngày</div>
        <div class="meta-tile-val" style="color:var(--kz-green);font-size:13.5px">${tier.dllGuide}</div>
      </div>
      <div class="meta-tile">
        <div class="meta-tile-label">Sàn khóa (Floor Lock)</div>
        <div class="meta-tile-val mono" style="color:var(--kz-rose)">${fmt(tier.floorLock)}</div>
      </div>
      <div class="meta-tile">
        <div class="meta-tile-label">Ngày thắng (≥ 5 ngày)</div>
        <div class="meta-tile-val mono" style="color:var(--kz-gold)">≥ ${fmt(tier.minWinDay)}/ngày</div>
      </div>
      <div class="meta-tile">
        <div class="meta-tile-label">Max Đợt 1–2 (Net 45%)</div>
        <div class="meta-tile-val mono">${fmt(tier.caps[0])} <span style="color:var(--kz-green)">(${fmt(tier.caps[0] * 0.45)} net)</span></div>
      </div>
      <div class="meta-tile">
        <div class="meta-tile-label">Max Đợt 3+ (Net 45%)</div>
        <div class="meta-tile-val mono">${fmt(tier.caps[2])} <span style="color:var(--kz-green)">(${fmt(tier.caps[2] * 0.45)} net)</span></div>
      </div>
    `;
  }

  function renderDynamicSvg(tier, startBal, res) {
    if (!svgWrap) return;
    const W = 1040;
    const H = 250;
    const padL = 78;
    const padR = 28;
    const padT = 36;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const allVals = [tier.floorLock, startBal];
    res.rows.forEach((r) => {
      allVals.push(r.balBefore, r.balAfter);
    });
    const minVal = Math.min(...allVals) - (tier.startBal * 0.004);
    const maxVal = Math.max(...allVals) + (tier.startBal * 0.012);
    const span = Math.max(100, maxVal - minVal);

    const yOf = (v) => Math.round(padT + plotH - ((v - minVal) / span) * plotH);
    const floorY = yOf(tier.floorLock);

    const points = [{ x: padL, y: yOf(startBal), label: "Start", val: startBal }];
    const stepW = plotW / 4;
    res.rows.forEach((r, idx) => {
      const peakX = Math.round(padL + stepW * (idx + 0.68));
      const dropX = Math.round(padL + stepW * (idx + 0.96));
      points.push({
        x: peakX,
        y: yOf(r.balBefore),
        isPeak: true,
        wave: r.wave,
        net: r.net,
        cushion: r.cushion,
        balBefore: r.balBefore,
        days: r.cumDays
      });
      points.push({
        x: dropX,
        y: yOf(r.balAfter),
        isDrop: true,
        gross: r.gross,
        balAfter: r.balAfter
      });
    });

    const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${floorY} L ${padL} ${floorY} Z`;

    const nodesHtml = points
      .map((p) => {
        if (p.isPeak) {
          const boxW = 152;
          const boxX = Math.min(W - boxW - 8, Math.max(padL, p.x - boxW / 2));
          const boxY = Math.max(6, p.y - 54);
          return `
            <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="#34D399" stroke="#0B162C" stroke-width="2"/>
            <rect x="${boxX}" y="${boxY}" width="${boxW}" height="44" rx="8" fill="#0B162C" stroke="#34D399" stroke-opacity="0.65"/>
            <text x="${boxX + boxW / 2}" y="${boxY + 16}" text-anchor="middle" fill="#F3BE62" font-size="10.5" font-family="JetBrains Mono" font-weight="800">LẦN ${p.wave} (N${p.days}): +${fmt(p.net)} net</text>
            <text x="${boxX + boxW / 2}" y="${boxY + 32}" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="JetBrains Mono">${fmt(p.balBefore)} · Đệm ${fmt(p.cushion)}</text>
          `;
        }
        if (p.isDrop) {
          return `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#38D5E7"/>`;
        }
        return `
          <circle cx="${p.x}" cy="${p.y}" r="5" fill="#38D5E7"/>
          <text x="${p.x}" y="${Math.min(H - 10, p.y + 18)}" text-anchor="middle" fill="#E2E8F0" font-size="10" font-family="JetBrains Mono" font-weight="700">${fmt(p.val)}</text>
        `;
      })
      .join("");

    svgWrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:660px;height:auto;display:block" role="img" aria-label="Biểu đồ lộ trình số dư và sàn khóa ${tier.label}">
        <defs>
          <linearGradient id="e2tDynGrad" x1="0" y1="0" x2="${W}" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38D5E7"/>
            <stop offset="50%" stop-color="#34D399"/>
            <stop offset="100%" stop-color="#F3BE62"/>
          </linearGradient>
          <linearGradient id="e2tDynArea" x1="0" y1="0" x2="0" y2="${H}" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#34D399" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#34D399" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 5"/>
        <line x1="${padL}" y1="${Math.round(padT + plotH / 2)}" x2="${W - padR}" y2="${Math.round(padT + plotH / 2)}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 5"/>
        <line x1="${padL}" y1="${floorY}" x2="${W - padR}" y2="${floorY}" stroke="#FB7185" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="8" y="${padT + 4}" fill="#94A3B8" font-size="10.5" font-family="JetBrains Mono">${fmt(maxVal)}</text>
        <text x="8" y="${floorY + 4}" fill="#FB7185" font-size="10.5" font-family="JetBrains Mono" font-weight="700">${fmt(tier.floorLock)}</text>
        <rect x="${padL + 14}" y="${Math.max(padT, floorY - 12)}" width="215" height="22" rx="6" fill="#0B162C" stroke="#FB7185" stroke-opacity="0.7"/>
        <text x="${padL + 121}" y="${Math.max(padT + 14, floorY + 2)}" text-anchor="middle" fill="#FDA4AF" font-size="10" font-family="JetBrains Mono" font-weight="700">KHÓA SÀN CỨNG: ${fmt(tier.floorLock)}</text>
        <path d="${areaPath}" fill="url(#e2tDynArea)"/>
        <path d="${linePath}" fill="none" stroke="url(#e2tDynGrad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${nodesHtml}
      </svg>
    `;
  }

  function renderStrategyCompare(tier) {
    if (!compareGrid) return;
    const fast = computeRoadmap(tier, tier.startBal, 0, tier.presets.fast.daily, tier.presets.fast.minBuf, tier.presets.fast.reqs);
    const bal = computeRoadmap(tier, tier.startBal, 0, tier.presets.balanced.daily, tier.presets.balanced.minBuf, tier.presets.balanced.reqs);

    const renderMiniRows = (res) =>
      res.rows
        .map(
          (r) => `
        <tr>
          <td class="col-label">Lần ${r.wave}</td>
          <td class="mono">Ngày ${r.cumDays}</td>
          <td class="mono">${fmt(r.balBefore)}</td>
          <td class="mono">${fmt(r.req)}</td>
          <td class="mono" style="color:var(--kz-green);font-weight:700">${fmt(r.net)}</td>
          <td class="mono">${fmt(r.cushion)}</td>
        </tr>`
        )
        .join("");

    compareGrid.innerHTML = `
      <div class="meta-tile" style="padding:14px;border-left:3px solid var(--kz-cyan)">
        <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-cyan);margin-bottom:4px">CHIẾN LƯỢC A · RÚT NHANH NHẤT (${tier.label.toUpperCase()})</div>
        <div style="font-size:12.5px;color:var(--kz-text2);margin-bottom:10px">
          Với <strong>+${fmt(tier.presets.fast.daily)}/ngày</strong> (sàn khóa <strong>${fmt(tier.floorLock)}</strong>): ${tier.presets.fast.label}.
        </div>
        <div class="table-wrap">
          <table class="prop-table">
            <thead><tr><th>Lần</th><th>Ngày</th><th>Số dư</th><th>Yêu cầu</th><th>Thực nhận</th><th>Đệm</th></tr></thead>
            <tbody>${renderMiniRows(fast)}</tbody>
          </table>
        </div>
      </div>

      <div class="meta-tile" style="padding:14px;border-left:3px solid var(--kz-gold)">
        <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-gold);margin-bottom:4px">CHIẾN LƯỢC B · KHUYÊN DÙNG (${tier.label.toUpperCase()})</div>
        <div style="font-size:12.5px;color:var(--kz-text2);margin-bottom:10px">
          Với <strong>+${fmt(tier.presets.balanced.daily)}/ngày</strong>: ${tier.presets.balanced.label}.
        </div>
        <div class="table-wrap">
          <table class="prop-table">
            <thead><tr><th>Lần</th><th>Ngày</th><th>Số dư</th><th>Yêu cầu</th><th>Thực nhận</th><th>Đệm</th></tr></thead>
            <tbody>${renderMiniRows(bal)}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function update() {
    const tier = TIERS[activeTierKey] || TIERS["50k"];
    const startBal = Math.max(tier.startBal, Number(curBalIn.value) || tier.startBal);
    const initialDaysDone = Math.max(0, Math.min(30, Math.floor(Number(daysDoneIn.value) || 0)));
    const daily = Math.max(0, Number(dailyIn.value) || 0);
    const minBuf = Math.max(0, Number(minBufIn.value) || 0);

    if (daily <= 0) {
      outBox.innerHTML = `<div class="st-guard-box" style="color:var(--kz-rose)">Nhập mức lãi mục tiêu mỗi ngày lớn hơn $0 để tính lộ trình.</div>`;
      return;
    }

    const warnDaily =
      daily < tier.minWinDay
        ? `<div style="margin-bottom:12px;padding:10px 14px;border-radius:10px;background:rgba(251,113,133,0.12);border:1px solid rgba(251,113,133,0.35);color:var(--kz-rose);font-size:13px">
            Lưu ý: Gói <strong>${tier.label}</strong> yêu cầu mỗi ngày thắng đạt tối thiểu <strong>${fmt(tier.minWinDay)}/ngày</strong> mới tính vào 5 ngày rút tiền. Với mức <strong>${fmt(daily)}/ngày</strong>, bạn cần tăng target ngày lên ≥ ${fmt(tier.minWinDay)}.
          </div>`
        : "";

    const res = computeRoadmap(
      tier,
      startBal,
      initialDaysDone,
      daily,
      minBuf,
      reqInputs.map((el) => el.value)
    );

    renderDynamicSvg(tier, startBal, res);

    const lowThresh = Math.round(tier.minWinDay * 3.5);
    const safeThresh = Math.round(tier.minWinDay * 6);

    const rowsHtml = res.rows
      .map((r) => {
        let badgeClass = "tag-green";
        let badgeText = "An toàn";
        if (r.cushion < lowThresh) {
          badgeClass = "tag-rose";
          badgeText = "Mỏng";
        } else if (r.cushion < safeThresh) {
          badgeClass = "tag-gold";
          badgeText = "Trung bình";
        }
        return `
          <tr>
            <td class="col-label">Lần ${r.wave}</td>
            <td class="mono">+${r.daysAdded} ngày <span style="color:var(--kz-muted);font-size:11.5px">(Tổng ${r.cumDays}d)</span></td>
            <td class="mono">${fmt(r.balBefore)}</td>
            <td class="mono">${fmt(r.req)}${r.wasCapped ? ` <span style="color:var(--kz-gold);font-size:11px">(Cap ${fmt(r.cap)})</span>` : ""}</td>
            <td class="mono">${fmt(r.gross)}</td>
            <td class="mono" style="color:var(--kz-green);font-weight:700">${fmt(r.net)}</td>
            <td class="mono">${fmt(r.balAfter)}</td>
            <td class="mono"><span class="tag ${badgeClass}">${fmt(r.cushion)} · ${badgeText}</span></td>
          </tr>`;
      })
      .join("");

    outBox.innerHTML = `
      ${warnDaily}
      <div class="firm-meta-grid" style="margin-bottom:14px">
        <div class="meta-tile">
          <div class="meta-tile-label">Số ngày cần trade thêm (4 lần)</div>
          <div class="meta-tile-val mono" style="color:var(--kz-cyan)">+${res.totalDaysAdded} ngày</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Tổng cộng ${initialDaysDone + res.totalDaysAdded} ngày từ đầu</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Tổng thực nhận về túi (90%)</div>
          <div class="meta-tile-val mono" style="color:var(--kz-green)">${fmt(res.totalNet)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Chưa trừ phí cổng Rise / Deel</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Số dư TK sau Lần 4</div>
          <div class="meta-tile-val mono" style="color:var(--kz-strong)">${fmt(res.finalBal)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Khóa sàn tại ${fmt(tier.floorLock)}</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Đệm an toàn cuối kỳ</div>
          <div class="meta-tile-val mono" style="color:var(--kz-gold)">${fmt(res.finalCushion)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Chịu được ~${Math.floor(res.finalCushion / daily)} ngày lỗ</div>
        </div>
      </div>
      <div class="table-wrap">
        <table class="prop-table">
          <thead>
            <tr>
              <th>Chu kỳ</th>
              <th>Thời gian</th>
              <th>Số dư mục tiêu</th>
              <th>Yêu cầu rút</th>
              <th>Gross (50%)</th>
              <th>Thực nhận (90%)</th>
              <th>Số dư còn lại</th>
              <th>Đệm an toàn</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  function applyPreset(presetKey) {
    const tier = TIERS[activeTierKey] || TIERS["50k"];
    const p = tier.presets[presetKey] || tier.presets.balanced;
    dailyIn.value = p.daily;
    minBufIn.value = p.minBuf;
    p.reqs.forEach((v, idx) => {
      reqInputs[idx].value = v;
    });
    document.querySelectorAll("[data-preset-strategy]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-preset-strategy") === presetKey);
    });
    update();
  }

  function selectTier(tierKey) {
    if (!TIERS[tierKey]) return;
    activeTierKey = tierKey;
    const tier = TIERS[tierKey];

    document.querySelectorAll("[data-e2t-tier]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-e2t-tier") === tierKey);
    });

    curBalIn.min = tier.startBal;
    curBalIn.value = tier.defaultBal;
    daysDoneIn.value = tier.defaultDaysDone;

    tier.caps.forEach((cap, idx) => {
      reqInputs[idx].max = cap;
      if (reqLabels[idx]) {
        reqLabels[idx].textContent = `Yêu cầu rút Lần ${idx + 1} (Max ${fmt(cap)})`;
      }
    });

    renderSpecStrip(tier);
    renderStrategyCompare(tier);
    applyPreset("balanced");
  }

  document.querySelectorAll("[data-e2t-tier]").forEach((btn) => {
    btn.addEventListener("click", () => selectTier(btn.getAttribute("data-e2t-tier")));
  });

  document.querySelectorAll("[data-preset-strategy]").forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-preset-strategy")));
  });

  [curBalIn, daysDoneIn, dailyIn, minBufIn, ...reqInputs].forEach((el) =>
    el.addEventListener("input", update)
  );

  selectTier("50k");
})();
