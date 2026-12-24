/* ============================================================================
   EARN2TRADE A–Z INTERACTIVE JOURNEY COCKPIT (25K · 50K · 100K · 150K ACCESS & 100K TCP)
   - Account Switcher syncs all 4 lifecycle steps:
     Step 1: Vòng Thi (Evaluation)
     Step 2: Lên LiveSim® & Khóa Sàn (Funded Stage)
     Step 3: Thủ Tục Rút Tiền (KYC · W-8BEN · RiseWorks · Lịch Thứ 6 -> Thứ 4)
     Step 4: Chiến Lược Rút Tối Ưu Lần 1->4 & Bảng Tính Linh Hoạt + SVG Động
   ============================================================================ */
(function () {
  const stepPanel = document.getElementById("e2tStepPanel");
  const stepCards = document.querySelectorAll("[data-az-step]");
  const tierBtns = document.querySelectorAll("[data-e2t-tier]");
  const plannerSection = document.getElementById("e2tStep4PlannerBox");

  const curBalIn = document.getElementById("e2tCurBalance");
  const daysDoneIn = document.getElementById("e2tDaysDone");
  const dailyIn = document.getElementById("e2tDailyProfit");
  const minBufIn = document.getElementById("e2tMinBuffer");
  const reqInputs = [1, 2, 3, 4].map((i) => document.getElementById("e2tReq" + i));
  const reqLabels = [1, 2, 3, 4].map((i) => document.getElementById("e2tReqLabel" + i));
  const svgWrap = document.getElementById("e2tDynamicSvgWrap");
  const compareGrid = document.getElementById("e2tStrategyCompareGrid");
  const outBox = document.getElementById("e2tPlannerOutput");

  if (!stepPanel || !curBalIn || !outBox || reqInputs.some((el) => !el)) return;

  const TIERS = {
    "25k": {
      type: "access",
      label: "25K Access",
      startBal: 25000,
      floorLock: 25100,
      evalCost: "$109 (trả 1 lần · 60 ngày)",
      target: "$1,500",
      drawdown: "$1,000 EOD",
      dll: "Không có Hard DLL (Self-DLL -$300/ngày)",
      consistencyEval: "40% (Max ≤ $600/ngày · 3 ngày × +$500)",
      activation: "$0 phí kích hoạt",
      minWinDay: 100,
      caps: [1000, 1000, 1250, 1250],
      riskGuide: "$75–$100/lệnh (2–3 MNQ / 2–3 MGC)",
      rhythm2Micro: "Hạ còn 1–2 Micros (risk $35–$50) → chốt ≥$115/ngày rồi khóa máy",
      defaultBal: 25000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 150, minBuf: 250, reqs: [750, 1000, 1250, 1250], label: "Rút ngay Ngày 5 ($25,750)" },
        balanced: { daily: 150, minBuf: 500, reqs: [1000, 1000, 1250, 1250], label: "Tối ưu Cap $1,000 & Đệm $500+" },
        safe: { daily: 150, minBuf: 1000, reqs: [1000, 1000, 1250, 1250], label: "Đệm dày $1,000" }
      }
    },
    "50k": {
      type: "access",
      label: "50K Access",
      startBal: 50000,
      floorLock: 50100,
      evalCost: "$165 (trả 1 lần · 60 ngày)",
      target: "$3,000",
      drawdown: "$2,000 EOD",
      dll: "Không có Hard DLL (Self-DLL -$600/ngày)",
      consistencyEval: "40% (Max ≤ $1,200/ngày · 3 ngày × +$1,000)",
      activation: "$0 phí kích hoạt",
      minWinDay: 150,
      caps: [2000, 2000, 2500, 2500],
      riskGuide: "$150–$200/lệnh (4–6 MNQ / 4–5 MGC)",
      rhythm2Micro: "Hạ còn 1–2 Micros (risk $50–$75) → chốt ≥$170/ngày rồi khóa máy",
      defaultBal: 50600,
      defaultDaysDone: 2,
      presets: {
        fast: { daily: 300, minBuf: 650, reqs: [1500, 2000, 2500, 2500], label: "Rút ngay Ngày 5 ($51,500)" },
        balanced: { daily: 300, minBuf: 900, reqs: [2000, 2000, 2500, 2500], label: "Tối ưu Cap $2,000 & Đệm $1,000" },
        safe: { daily: 300, minBuf: 1900, reqs: [2000, 2000, 2500, 2500], label: "Mốc $53K · Đệm dày $1,900" }
      }
    },
    "100k": {
      type: "access",
      label: "100K Access",
      startBal: 100000,
      floorLock: 100100,
      evalCost: "$265 (trả 1 lần · 60 ngày)",
      target: "$6,000",
      drawdown: "$3,000 EOD",
      dll: "Không có Hard DLL (Self-DLL -$900/ngày)",
      consistencyEval: "40% (Max ≤ $2,400/ngày · 3 ngày × +$2,000)",
      activation: "$0 phí kích hoạt",
      minWinDay: 200,
      caps: [2500, 2500, 3500, 3500],
      riskGuide: "$300–$350/lệnh (7–10 MNQ / 8–10 MGC)",
      rhythm2Micro: "Hạ còn 2–3 Micros (risk $100–$130) → chốt ≥$220/ngày rồi khóa máy",
      defaultBal: 100000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 500, minBuf: 1000, reqs: [2500, 2500, 3500, 3500], label: "Rút ngay Ngày 5 ($102,500)" },
        balanced: { daily: 500, minBuf: 1900, reqs: [2500, 2500, 3500, 3500], label: "Tối ưu Cap $2,500 & Đệm $1,900+" },
        safe: { daily: 500, minBuf: 2900, reqs: [2500, 2500, 3500, 3500], label: "Đệm dày $2,900+" }
      }
    },
    "150k": {
      type: "access",
      label: "150K Access",
      startBal: 150000,
      floorLock: 150100,
      evalCost: "Trả 1 lần · 60 ngày",
      target: "$9,000",
      drawdown: "$4,500 EOD",
      dll: "Không có Hard DLL (Self-DLL -$1,350/ngày)",
      consistencyEval: "40% (Max ≤ $3,600/ngày · 3 ngày × +$3,000)",
      activation: "$0 phí kích hoạt",
      minWinDay: 250,
      caps: [3000, 3000, 4500, 4500],
      riskGuide: "$450/lệnh (10–11 MNQ / 11 MGC · max 12M)",
      rhythm2Micro: "Hạ còn 3–4 Micros (risk $130–$160) → chốt ≥$270/ngày rồi khóa máy",
      defaultBal: 150000,
      defaultDaysDone: 0,
      presets: {
        fast: { daily: 600, minBuf: 1400, reqs: [3000, 3000, 4500, 4500], label: "Rút ngay Ngày 5 ($153,000)" },
        balanced: { daily: 600, minBuf: 2400, reqs: [3000, 3000, 4500, 4500], label: "Tối ưu Cap $3,000 & Đệm $2,400+" },
        safe: { daily: 600, minBuf: 3900, reqs: [3000, 3000, 4500, 4500], label: "Đệm dày $3,900+" }
      }
    },
    "100k_tcp": {
      type: "tcp",
      label: "100K TCP",
      startBal: 100000,
      floorLock: 100100,
      evalCost: "$350/tháng (~$175 khi sale 50%, kèm 1 Reset khi Rebill)",
      target: "$6,000",
      drawdown: "$3,500 EOD",
      dll: "CẢNH BÁO: Hard DLL $2,200 (Auto-Lock -$800/ngày)",
      consistencyEval: "30% (Max ≤ $1,800/ngày · ≥ 4 ngày thắng)",
      activation: "$139 (trừ thẳng vào lần rút đầu tiên)",
      minWinDay: 200,
      caps: [3000, 3000, 3000, 3000],
      riskGuide: "$300–$375/lệnh (7–10 MNQ / 7–9 MGC · max 8M)",
      rhythm2Micro: "Hạ còn 3–4 Micros (risk $120–$150) → chốt ≥$250/ngày rồi khóa máy",
      defaultBal: 100000,
      defaultDaysDone: 0
    }
  };

  let activeTierKey = "50k";
  let activeStep = 4; // Default to Step 4 (Live payout strategy) or user can click 1-4
  const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function renderStepContent() {
    const t = TIERS[activeTierKey] || TIERS["50k"];
    const isTcp = t.type === "tcp";

    stepCards.forEach((btn) => {
      const s = Number(btn.getAttribute("data-az-step"));
      btn.classList.toggle("active", s === activeStep);
      btn.setAttribute("aria-selected", s === activeStep ? "true" : "false");
    });

    if (plannerSection) {
      plannerSection.style.display = activeStep === 4 && !isTcp ? "block" : "none";
    }

    if (activeStep === 1) {
      stepPanel.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
          <div>
            <span class="tag tag-cyan" style="margin-bottom:4px">BƯỚC 1 / 4 · VÒNG THI (${t.label.toUpperCase()})</span>
            <h4 style="margin:0;font-size:18px;font-weight:800;color:var(--kz-strong)">Mục tiêu: Vượt vòng thi an toàn — Không chạm Drawdown &amp; Đúng Consistency</h4>
          </div>
          <button type="button" class="st-preset-btn" data-goto-step="2">Đã đỗ? Sang Bước 2 →</button>
        </div>
        <div class="st-rules-strip" style="margin-bottom:14px">
          <div class="meta-tile"><div class="meta-tile-label">Chi phí &amp; Thời hạn</div><div class="meta-tile-val" style="font-size:13.5px">${t.evalCost}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Target / Drawdown</div><div class="meta-tile-val mono" style="color:var(--kz-green)">${t.target} / ${t.drawdown}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Daily Loss Limit</div><div class="meta-tile-val" style="color:${isTcp ? "var(--kz-rose)" : "var(--kz-green)"};font-size:13.5px">${t.dll}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Consistency Vòng Thi</div><div class="meta-tile-val" style="color:var(--kz-gold);font-size:13px">${t.consistencyEval}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Risk &amp; Size gợi ý</div><div class="meta-tile-val mono" style="color:var(--kz-cyan);font-size:13.5px">${t.riskGuide}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Giờ đóng phiên (Cutoff)</div><div class="meta-tile-val" style="font-size:12.5px">${isTcp ? "5:00 PM – 3:50 PM CT (Hard Breach nếu quên!)" : "5:00 PM – 3:50 PM CT (Access tự Auto-Flatten)"}</div></div>
        </div>
        <div class="st-guard-box" style="margin-top:0">
          <div><strong>Cách đi lệnh tối ưu ở Bước 1:</strong> Chia đều target thành ${isTcp ? "4 phiên (+$1,500/phiên)" : "3–5 phiên đều đặn"} để không bao giờ vượt trần Consistency (${isTcp ? "30%" : "40%"}). Đạt trần lãi ngày là <strong>khóa máy nghỉ ngay</strong>.</div>
          <div><strong>Lưu ý quan trọng:</strong> Đặt tối thiểu 1 lệnh/tuần để tránh lỗi Inactivity. Nếu muốn chạy nhiều tài khoản Earn2Trade cùng lúc, bắt buộc <strong>tách mã hoặc tách giờ vào lệnh</strong> (ví dụ TK #1 đánh MNQ, TK #2 đánh MGC). Giờ đóng phiên chuẩn đã nới lên <strong>3:50 PM CT</strong> (03:50 sáng VN Hè / 04:50 sáng Đông; riêng Access có Auto-Flatten không cháy nếu lỡ quên).</div>
        </div>
      `;
    } else if (activeStep === 2) {
      stepPanel.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
          <div>
            <span class="tag tag-green" style="margin-bottom:4px">BƯỚC 2 / 4 · LÊN LIVESIM® &amp; KHÓA SÀN (${t.label.toUpperCase()})</span>
            <h4 style="margin:0;font-size:18px;font-weight:800;color:var(--kz-strong)">Mục tiêu: Gỡ Consistency → Xây đệm khóa sàn ${fmt(t.floorLock)} → Tích 5 ngày thắng</h4>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="st-preset-btn" data-goto-step="1">← Về Bước 1</button>
            <button type="button" class="st-preset-btn" data-goto-step="3">Đủ 5 ngày? Sang Bước 3 →</button>
          </div>
        </div>
        <div class="st-rules-strip" style="margin-bottom:14px">
          <div class="meta-tile"><div class="meta-tile-label">Phí kích hoạt LiveSim</div><div class="meta-tile-val" style="color:var(--kz-cyan);font-size:13.5px">${t.activation}</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Consistency Rule</div><div class="meta-tile-val" style="color:var(--kz-green)">GỠ BỎ 100%</div></div>
          <div class="meta-tile"><div class="meta-tile-label">Mức khóa sàn (Floor)</div><div class="meta-tile-val mono" style="color:var(--kz-rose)">${fmt(t.floorLock)}</div></div>
        </div>
        <div class="st-grid-2">
          <div class="meta-tile" style="padding:14px;border-left:3px solid var(--kz-cyan)">
            <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-cyan);margin-bottom:4px">NHỊP 1 · NGÀY 1–2: XÂY ĐỆM &amp; KHÓA SÀN</div>
            <div style="font-size:13px;color:var(--kz-text2);line-height:1.55">
              • Dùng size chuẩn: <strong>${t.riskGuide}</strong>.<br/>
              • Vì đã <strong>gỡ Consistency</strong>, bạn có thể đánh dứt khoát 1–2 phiên đẹp để đưa số dư vượt mức rút mục tiêu (ví dụ ${isTcp ? "+$3,600" : fmt(t.startBal + t.caps[0])}) nhằm tạo lớp đệm dày trên sàn <strong>${fmt(t.floorLock)}</strong>.
            </div>
          </div>
          <div class="meta-tile" style="padding:14px;border-left:3px solid var(--kz-green)">
            <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-green);margin-bottom:4px">NHỊP 2 · NGÀY 3–5: LẤY ĐỦ 5 NGÀY THẮNG AN TOÀN</div>
            <div style="font-size:13px;color:var(--kz-text2);line-height:1.55">
              • Mỗi chu kỳ rút cần tối thiểu <strong>5 ngày lãi ròng ≥ ${fmt(t.minWinDay)}/ngày</strong> (sau phí commission) và tổng chu kỳ dương.<br/>
              • <strong>Chiến thuật:</strong> ${t.rhythm2Micro} để không làm bay lớp đệm đã xây ở Nhịp 1!
            </div>
          </div>
        </div>
      `;
    } else if (activeStep === 3) {
      stepPanel.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
          <div>
            <span class="tag tag-gold" style="margin-bottom:4px">BƯỚC 3 / 4 · THỦ TỤC RÚT TIỀN &amp; KYC (${t.label.toUpperCase()})</span>
            <h4 style="margin:0;font-size:18px;font-weight:800;color:var(--kz-strong)">Checklist chuẩn để duyệt rút lần đầu 100% không bị trả lại hồ sơ</h4>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="st-preset-btn" data-goto-step="2">← Về Bước 2</button>
            <button type="button" class="st-preset-btn" data-goto-step="4">Xem Chiến lược Lần 1–4 →</button>
          </div>
        </div>
        <div class="st-grid-2">
          <div class="meta-tile" style="padding:15px;border-left:3px solid var(--kz-gold)">
            <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-gold);margin-bottom:6px">1. HỒ SƠ KYC &amp; FORM THUẾ W-8BEN</div>
            <ul class="bullet-list" style="margin:0;font-size:13px;line-height:1.55">
              <li><strong>Đồng bộ 3 đầu:</strong> Địa chỉ trên <strong>Profile Earn2Trade</strong> = <strong>Proof of Address (POA)</strong> = <strong>Line 3 trên W-8BEN</strong> (CCCD dùng xác minh danh tính, không bắt buộc trùng địa chỉ tạm trú).</li>
              <li><strong>Điền W-8BEN cho VN:</strong> Ngày sinh &amp; ngày ký theo chuẩn Mỹ <strong>MM-DD-YYYY</strong>; Line 6a điền MST/CCCD 12 số; <strong>Part II (Line 9, 10) ĐỂ TRỐNG HOÀN TOÀN</strong> (VN–Mỹ chưa có hiệp định thuế hiệu lực).</li>
              <li><strong>Ký tên:</strong> Nên in ra ký tay rồi scan (hoặc Print to PDF rồi ký nét tay) để tránh lỗi chứng thư số XFA.</li>
            </ul>
          </div>
          <div class="meta-tile" style="padding:15px;border-left:3px solid var(--kz-green)">
            <div class="mono" style="font-size:11px;font-weight:800;color:var(--kz-green);margin-bottom:6px">2. CỔNG RISEWORKS &amp; LỊCH NHẬN TIỀN</div>
            <ul class="bullet-list" style="margin:0;font-size:13px;line-height:1.55">
              <li><strong>Trùng Email &amp; Tên pháp lý:</strong> Đăng ký RiseWorks (<code>pay.riseworks.io</code>) bằng <strong>đúng Email đã đăng ký Earn2Trade</strong> và tên không dấu trùng CCCD.</li>
              <li><strong>Lịch gửi lệnh:</strong> Gửi yêu cầu trước <strong>2:00 PM CT Thứ Sáu</strong> (~02:00 sáng T7 VN mùa Hè / 03:00 sáng mùa Đông) → duyệt và trả tiền vào <strong>Thứ Tư tuần kế tiếp</strong>.</li>
              <li><strong>Cơ chế tiền về (${t.label}):</strong> ${isTcp ? "Rút ≥ $3,000 để hưởng <strong>80/20</strong> (Lần 1 trừ $139 activation)." : `Yêu cầu $X → rút <strong>50% Gross</strong> chia <strong>90/10</strong> (= <strong>45% của $X</strong>), giữ 50% lại TK. Ngay khi gửi lệnh rút, sàn khóa cứng ở <strong>${fmt(t.floorLock)}</strong>.`}</li>
            </ul>
          </div>
        </div>
      `;
    } else {
      if (isTcp) {
        stepPanel.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
            <div>
              <span class="tag tag-gold" style="margin-bottom:4px">BƯỚC 4 / 4 · CHIẾN LƯỢC RÚT 100K TCP (SCALE LÊN $400K)</span>
              <h4 style="margin:0;font-size:18px;font-weight:800;color:var(--kz-strong)">Lộ trình rút trọn $6,000 LiveSim ($4,661 net) → Nâng bậc Live $150K → $400K</h4>
            </div>
            <button type="button" class="st-preset-btn" data-goto-step="3">← Về Bước 3</button>
          </div>
          <div class="table-wrap">
            <table class="prop-table">
              <thead>
                <tr><th>Đợt rút</th><th>Cần trade thêm</th><th>Mục tiêu số dư</th><th>Yêu cầu rút</th><th>Thực nhận về ví</th><th>Balance sau rút</th></tr>
              </thead>
              <tbody>
                <tr><td class="col-label">Lần 1 (Tuần 1–2)</td><td class="mono" style="color:var(--kz-cyan);font-weight:700">+$4,500</td><td class="mono">$104,500</td><td class="mono">$3,000</td><td class="mono" style="color:var(--kz-green);font-weight:800">+$2,261 net <span style="color:var(--kz-muted);font-size:11px">(80/20, -$139)</span></td><td class="mono"><strong>$101,500</strong> <span style="color:var(--kz-muted);font-size:11px">(Đệm $1,400)</span></td></tr>
                <tr><td class="col-label">Lần 2 (Hoàn tất LiveSim)</td><td class="mono" style="color:var(--kz-cyan);font-weight:700">+$3,000</td><td class="mono">$104,500</td><td class="mono">$3,000</td><td class="mono" style="color:var(--kz-green);font-weight:800">+$2,400 net <span style="color:var(--kz-muted);font-size:11px">(80/20, $0 phí)</span></td><td class="mono"><strong>$101,500</strong> → Nâng bậc <strong>Live $150K</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div class="st-guard-box">
            <div><strong>Lưu ý khi lên Live $150K:</strong> Tài khoản Live thật chuyển sang Intraday Trailing Drawdown (đến khi khóa sàn) và chịu phí data sàn CME hàng tháng — bắt buộc chốt TP cứng 1.5–2R, không gồng lỗ ảo.</div>
          </div>
        `;
      } else {
        stepPanel.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <div>
              <span class="tag tag-green" style="margin-bottom:4px">BƯỚC 4 / 4 · CHIẾN LƯỢC RÚT LẦN 1 → 4 (${t.label.toUpperCase()})</span>
              <h4 style="margin:0;font-size:18px;font-weight:800;color:var(--kz-strong)">Biểu đồ dòng tiền, So sánh Chiến lược A/B &amp; Bảng tính lộ trình linh hoạt</h4>
            </div>
            <button type="button" class="st-preset-btn" data-goto-step="3">← Về Bước 3</button>
          </div>
        `;
      }
    }

    stepPanel.querySelectorAll("[data-goto-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStep = Number(btn.getAttribute("data-goto-step")) || 1;
        renderStepContent();
      });
    });
  }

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

      const prevBal = bal;
      const minBalForReq = tier.startBal + req;
      const minBalForBuf = tier.floorLock + minBuf + gross;
      const targetBalBefore = Math.max(minBalForReq, minBalForBuf);

      const profitNeeded = Math.max(0, targetBalBefore - prevBal);
      const minExtraForMaxCap = Math.max(0, tier.startBal + cap - prevBal);
      const daysForProfit = Math.ceil(profitNeeded / daily);
      const minWinDaysNeeded = i === 0 ? Math.max(0, 5 - initialDaysDone) : 5;
      const daysAdded = Math.max(minWinDaysNeeded, daysForProfit);

      totalDaysAdded += daysAdded;
      const cumDays = initialDaysDone + totalDaysAdded;
      const profitAdded = daysAdded * daily;
      const balBefore = prevBal + profitAdded;
      const balAfter = balBefore - gross;
      const cushion = balAfter - tier.floorLock;
      totalNet += net;
      bal = balAfter;

      rows.push({
        wave: i + 1,
        prevBal,
        daysAdded,
        cumDays,
        profitAdded,
        minExtraForMaxCap,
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

  function renderDynamicSvg(tier, startBal, res) {
    if (!svgWrap) return;
    const W = 1040;
    const H = 240;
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
    const minVal = Math.min(...allVals) - tier.startBal * 0.004;
    const maxVal = Math.max(...allVals) + tier.startBal * 0.012;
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
    if (!compareGrid || tier.type !== "access") return;
    const fast = computeRoadmap(tier, tier.startBal, 0, tier.presets.fast.daily, tier.presets.fast.minBuf, tier.presets.fast.reqs);
    const bal = computeRoadmap(tier, tier.startBal, 0, tier.presets.balanced.daily, tier.presets.balanced.minBuf, tier.presets.balanced.reqs);

    const renderMiniRows = (res) =>
      res.rows
        .map(
          (r) => `
        <tr>
          <td class="col-label">Lần ${r.wave}</td>
          <td class="mono">Ngày ${r.cumDays}</td>
          <td class="mono" style="color:var(--kz-cyan);font-weight:700">+${fmt(r.profitAdded)}</td>
          <td class="mono">${fmt(r.balBefore)}</td>
          <td class="mono">${fmt(r.req)}</td>
          <td class="mono" style="color:var(--kz-green);font-weight:700">${fmt(r.net)}</td>
          <td class="mono">${fmt(r.balAfter)}</td>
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
            <thead><tr><th>Lần</th><th>Ngày</th><th>Trade thêm</th><th>Mục tiêu</th><th>Yêu cầu</th><th>Thực nhận</th><th>Sau rút</th><th>Đệm</th></tr></thead>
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
            <thead><tr><th>Lần</th><th>Ngày</th><th>Trade thêm</th><th>Mục tiêu</th><th>Yêu cầu</th><th>Thực nhận</th><th>Sau rút</th><th>Đệm</th></tr></thead>
            <tbody>${renderMiniRows(bal)}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function update() {
    const tier = TIERS[activeTierKey] || TIERS["50k"];
    if (tier.type !== "access") return;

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
        const capSubNote =
          r.minExtraForMaxCap > 0
            ? `<div style="font-size:11px;color:var(--kz-muted)">Min Max Cap: +${fmt(r.minExtraForMaxCap)}</div>`
            : `<div style="font-size:11px;color:var(--kz-green)">Đủ ngưỡng Max Cap</div>`;
        return `
          <tr>
            <td class="col-label">Lần ${r.wave}</td>
            <td class="mono">+${r.daysAdded} ngày <span style="color:var(--kz-muted);font-size:11.5px">(Tổng ${r.cumDays}d)</span></td>
            <td class="mono" style="color:var(--kz-cyan);font-weight:700">+${fmt(r.profitAdded)}${capSubNote}</td>
            <td class="mono">${fmt(r.balBefore)}</td>
            <td class="mono">${fmt(r.req)}${r.wasCapped ? ` <span style="color:var(--kz-gold);font-size:11px">(Cap ${fmt(r.cap)})</span>` : ""}</td>
            <td class="mono">${fmt(r.gross)}</td>
            <td class="mono" style="color:var(--kz-green);font-weight:700">${fmt(r.net)}</td>
            <td class="mono"><strong>${fmt(r.balAfter)}</strong></td>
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
          <div class="meta-tile-label">Balance sau Lần 4</div>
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
              <th>Cần trade thêm</th>
              <th>Số dư mục tiêu</th>
              <th>Yêu cầu rút</th>
              <th>Gross (50%)</th>
              <th>Thực nhận (90%)</th>
              <th>Balance sau rút</th>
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
    if (tier.type !== "access") return;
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

    tierBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-e2t-tier") === tierKey);
    });

    if (tier.type === "access") {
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

    renderStepContent();
  }

  stepCards.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStep = Number(btn.getAttribute("data-az-step")) || 1;
      renderStepContent();
    });
  });

  tierBtns.forEach((btn) => {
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
