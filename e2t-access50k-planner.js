/* ============================================================================
   EARN2TRADE ACCESS 50K (LIVESIM) — FLEXIBLE PAYOUT ROADMAP PLANNER
   Allows customizing current balance, completed winning days, daily profit,
   desired safety cushion above $50,100 locked floor, and Wave 1–4 requests.
   ============================================================================ */
(function () {
  const curBalIn = document.getElementById("e2tCurBalance");
  const daysDoneIn = document.getElementById("e2tDaysDone");
  const dailyIn = document.getElementById("e2tDailyProfit");
  const minBufIn = document.getElementById("e2tMinBuffer");
  const reqInputs = [1, 2, 3, 4].map((i) => document.getElementById("e2tReq" + i));
  const outBox = document.getElementById("e2tPlannerOutput");
  if (!curBalIn || !outBox || reqInputs.some((el) => !el)) return;

  const START_BAL = 50000;
  const FLOOR_LOCK = 50100;
  const MIN_WIN_DAY = 150;
  const CAPS = [2000, 2000, 2500, 2500];
  const PRESETS = {
    fast: { daily: 300, minBuf: 650, reqs: [1500, 2000, 2500, 2500] },
    balanced: { daily: 300, minBuf: 900, reqs: [2000, 2000, 2500, 2500] },
    safe53k: { daily: 300, minBuf: 1900, reqs: [2000, 2000, 2500, 2500] }
  };

  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function update() {
    const startBal = Math.max(START_BAL, Number(curBalIn.value) || START_BAL);
    const initialDaysDone = Math.max(0, Math.min(30, Math.floor(Number(daysDoneIn.value) || 0)));
    const daily = Math.max(0, Number(dailyIn.value) || 0);
    const minBuf = Math.max(0, Number(minBufIn.value) || 0);

    if (daily <= 0) {
      outBox.innerHTML = `<div class="st-guard-box" style="color:var(--kz-rose)">Nhập mức lãi mục tiêu mỗi ngày lớn hơn $0 để tính lộ trình.</div>`;
      return;
    }

    const warnDaily =
      daily < MIN_WIN_DAY
        ? `<div style="margin-bottom:12px;padding:10px 14px;border-radius:10px;background:rgba(251,113,133,0.12);border:1px solid rgba(251,113,133,0.35);color:var(--kz-rose);font-size:13px">
            ⚠️ Lưu ý: Gói Access 50K yêu cầu mỗi ngày thắng phải đạt tối thiểu <strong>$${MIN_WIN_DAY}/ngày</strong> mới được tính vào 5 ngày rút tiền. Với mức <strong>${fmt(daily)}/ngày</strong>, bạn sẽ cần nhiều ngày hơn hoặc tăng target ngày lên ≥ $${MIN_WIN_DAY}.
          </div>`
        : "";

    let bal = startBal;
    let totalDaysAdded = 0;
    let totalNet = 0;
    const rows = [];

    for (let i = 0; i < 4; i++) {
      const cap = CAPS[i];
      const rawReq = Number(reqInputs[i].value) || 500;
      const req = Math.min(cap, Math.max(500, rawReq));
      const wasCapped = rawReq > cap;
      const gross = req * 0.5;
      const net = gross * 0.9;

      const minBalForReq = START_BAL + req;
      const minBalForBuf = FLOOR_LOCK + minBuf + gross;
      const targetBalBefore = Math.max(minBalForReq, minBalForBuf);

      const profitNeeded = Math.max(0, targetBalBefore - bal);
      const daysForProfit = Math.ceil(profitNeeded / daily);
      const minWinDaysNeeded = i === 0 ? Math.max(0, 5 - initialDaysDone) : 5;
      const daysAdded = Math.max(minWinDaysNeeded, daysForProfit);

      totalDaysAdded += daysAdded;
      const cumDays = initialDaysDone + totalDaysAdded;
      const balBefore = bal + daysAdded * daily;
      const balAfter = balBefore - gross;
      const cushion = balAfter - FLOOR_LOCK;
      totalNet += net;
      bal = balAfter;

      let badgeClass = "tag-green";
      let badgeText = "An toàn";
      if (cushion < 500) {
        badgeClass = "tag-rose";
        badgeText = "Mỏng";
      } else if (cushion < 900) {
        badgeClass = "tag-gold";
        badgeText = "Trung bình";
      }

      rows.push(`
        <tr>
          <td class="col-label">Lần ${i + 1}</td>
          <td class="mono">+${daysAdded} ngày <span style="color:var(--kz-muted);font-size:11.5px">(Tổng ${cumDays}d)</span></td>
          <td class="mono">${fmt(balBefore)}</td>
          <td class="mono">${fmt(req)}${wasCapped ? ` <span style="color:var(--kz-gold);font-size:11px">(Cap ${fmt(cap)})</span>` : ""}</td>
          <td class="mono">${fmt(gross)}</td>
          <td class="mono" style="color:var(--kz-green);font-weight:700">${fmt(net)}</td>
          <td class="mono">${fmt(balAfter)}</td>
          <td class="mono"><span class="tag ${badgeClass}">${fmt(cushion)} · ${badgeText}</span></td>
        </tr>
      `);
    }

    const finalCushion = bal - FLOOR_LOCK;
    outBox.innerHTML = `
      ${warnDaily}
      <div class="firm-meta-grid" style="margin-bottom:14px">
        <div class="meta-tile">
          <div class="meta-tile-label">Số ngày cần trade thêm (4 lần)</div>
          <div class="meta-tile-val mono" style="color:var(--kz-cyan)">+${totalDaysAdded} ngày</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Tổng cộng ${initialDaysDone + totalDaysAdded} ngày từ đầu</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Tổng thực nhận về túi (90%)</div>
          <div class="meta-tile-val mono" style="color:var(--kz-green)">${fmt(totalNet)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Chưa trừ phí cổng Rise / Deel</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Số dư TK sau Lần 4</div>
          <div class="meta-tile-val mono" style="color:var(--kz-strong)">${fmt(bal)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Khóa sàn tại $50,100</div>
        </div>
        <div class="meta-tile">
          <div class="meta-tile-label">Đệm an toàn cuối kỳ</div>
          <div class="meta-tile-val mono" style="color:var(--kz-gold)">${fmt(finalCushion)}</div>
          <div style="font-size:11.5px;color:var(--kz-muted);margin-top:2px">Chịu được ~${Math.floor(finalCushion / daily)} ngày lỗ</div>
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
          <tbody>${rows.join("")}</tbody>
        </table>
      </div>
    `;
  }

  document.querySelectorAll("[data-preset-strategy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-preset-strategy");
      const p = PRESETS[key];
      if (!p) return;
      dailyIn.value = p.daily;
      minBufIn.value = p.minBuf;
      p.reqs.forEach((v, idx) => {
        reqInputs[idx].value = v;
      });
      document.querySelectorAll("[data-preset-strategy]").forEach((el) => {
        el.classList.toggle("active", el.getAttribute("data-preset-strategy") === key);
      });
      update();
    });
  });

  [curBalIn, daysDoneIn, dailyIn, minBufIn, ...reqInputs].forEach((el) =>
    el.addEventListener("input", update)
  );
  update();
})();
