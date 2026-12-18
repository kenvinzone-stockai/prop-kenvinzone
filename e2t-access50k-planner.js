/* ============================================================================
   EARN2TRADE ACCESS (25K · 50K · 100K · 150K LIVESIM) — PAYOUT ROADMAP PLANNER
   Unified tier-aware engine: renders Strategy A/B comparison & flexible
   Wave 1–4 payout roadmap for 25K, 50K, 100K, and 150K Access accounts.
   ============================================================================ */
(function () {
  const curBalIn = document.getElementById("e2tCurBalance");
  const daysDoneIn = document.getElementById("e2tDaysDone");
  const dailyIn = document.getElementById("e2tDailyProfit");
  const minBufIn = document.getElementById("e2tMinBuffer");
  const reqInputs = [1, 2, 3, 4].map((i) => document.getElementById("e2tReq" + i));
  const reqLabels = [1, 2, 3, 4].map((i) => document.getElementById("e2tReqLabel" + i));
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
          Với <strong>+${fmt(tier.presets.fast.daily)}/ngày</strong> (sàn khóa <strong>${fmt(tier.floorLock)}</strong>): ${tier.presets.fast.label} để thu tiền về sớm nhất.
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
          Với <strong>+${fmt(tier.presets.balanced.daily)}/ngày</strong>: ${tier.presets.balanced.label} — tối ưu Max Cap &amp; an toàn tâm lý.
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
            ⚠️ Lưu ý: Gói <strong>${tier.label}</strong> yêu cầu mỗi ngày thắng phải đạt tối thiểu <strong>${fmt(tier.minWinDay)}/ngày</strong> mới được tính vào 5 ngày rút tiền. Với mức <strong>${fmt(daily)}/ngày</strong>, bạn cần tăng target ngày lên ≥ ${fmt(tier.minWinDay)}.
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
