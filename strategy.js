/* ============================================================================
   KENVINZONE PROP HUB — STRATEGY & EXECUTION PLAYBOOK ENGINE
   Tối ưu chiến thuật đi lệnh đa quỹ (grouped by firm):
   1. FTMO CFD (2-Step Static): $10K · $25K · $50K · $100K · $200K
   2. The5ers: $100K Summer Plan
   3. Earn2Trade: $100K TCP · Access $100K · Access $50K · Access $25K
   4. Bulenox Momentum Qualification ($0 Activation): $50K EOD · $100K EOD · $25K EOD · $50K Opt 1 Trailing
   ============================================================================ */
(function () {
  const isEn = () => (window.KZ_LANG ? window.KZ_LANG.get() === "en" : false);

  const CFD_INSTRUMENTS = [
    { id: "XAUUSD", label: "XAUUSD (Gold — $10/pip/lot • $100/pt)", valPerUnitPerLot: 100, unitLabel: "Points ($1/oz)", defaultSl: 4 },
    { id: "EURUSD", label: "EURUSD / GBPUSD ($10/pip/lot)", valPerUnitPerLot: 10, unitLabel: "Pips", defaultSl: 15 },
    { id: "USDJPY", label: "USDJPY (~$6.7/pip/lot)", valPerUnitPerLot: 6.7, unitLabel: "Pips", defaultSl: 20 },
    { id: "NAS100", label: "US100 / NAS100 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 25 },
    { id: "US30", label: "US30 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 50 }
  ];

  function makeFtmoAccount(balance) {
    const k = balance / 1000;
    const t1 = balance * 0.10;
    const t2 = balance * 0.05;
    const dll = balance * 0.05;
    const maxL = balance * 0.10;
    const floor = balance - maxL;
    const riskStd = balance * 0.005;
    const riskSafe = balance * 0.0035;
    const riskAgg = balance * 0.0075;
    const pDll = balance * 0.02;
    const defTrig = -balance * 0.04;
    const finTrig = balance * 0.08;
    const recCap = balance * 0.045;
    const f = (n) => "$" + Number(n).toLocaleString("en-US");
    return {
      id: `ftmo${k}k`,
      firm: "ftmo",
      market: "cfd",
      accent: "#A78BFA",
      tagClass: "tag-violet",
      name: `FTMO $${k}K (2-Step Challenge)`,
      shortName: `FTMO $${k}K`,
      badge: `CFD / FOREX · 2 VÒNG · STATIC 10% (SÀN ${f(floor)})`,
      badgeEn: `CFD / FOREX · 2-STEP · 10% STATIC (${f(floor)} FLOOR)`,
      balance,
      target: t1,
      targetStep2: t2,
      dailyLimit: dll,
      maxLoss: maxL,
      ddType: `Static 10% (sàn cứng ${f(floor)})`,
      ddTypeEn: `10% Static (fixed ${f(floor)} floor)`,
      consistency: 0,
      consistencyLabel: "Không giới hạn Consistency (min 4 ngày/vòng)",
      consistencyLabelEn: "No Consistency rule (min 4 trading days/step)",
      newsRule: "Vòng thi: Được đánh tin • Funded Standard: CẤM ±2 phút quanh tin đỏ (trừ TK Swing 1:30)",
      newsRuleEn: "Eval: Allowed • Funded Standard: BANNED ±2 min around red news (unless Swing 1:30)",
      resetClock: "00:00 CE(S)T → 05:00 sáng VN (Hè) / 06:00 sáng VN (Đông)",
      resetClockEn: "00:00 CE(S)T → 05:00 AM ICT (Summer) / 06:00 AM ICT (Winter)",
      defaultRiskPct: 0.5,
      safeRiskPct: 0.35,
      stdRiskPct: 0.5,
      aggRiskPct: 0.75,
      personalDailyPct: 2.0,
      dailyProfitCap: 0,
      recommendedProfitCap: recCap,
      defenseTriggerLoss: defTrig,
      finishTriggerProfit: finTrig,
      instruments: CFD_INSTRUMENTS,
      roadmap: [
        { step: `Giai đoạn 1: Xây đệm ($0 → +${f(balance * 0.03)})`, detail: `Đi chuẩn 0.5% (${f(riskStd)}/lệnh), tìm 3 lệnh 2R (+${f(riskStd * 2)}/lệnh). Tuyệt đối không nâng lot sớm khi chưa có đệm lãi.` },
        { step: `Giai đoạn 2: Tăng tốc kỷ luật (+${f(balance * 0.03)} → +${f(finTrig)})`, detail: `Giữ 0.5%–0.75% (${f(riskStd)}–${f(riskAgg)}/lệnh), tối đa 2–3 lệnh/ngày. Chặn lỗ ngày cá nhân ở -${f(pDll)} (2%), cách xa Hard Daily -${f(dll)}.` },
        { step: `Giai đoạn 3: Về đích Step 1 (+${f(finTrig)} → +${f(t1)})`, detail: `Hạ ngay risk về 0.25%–0.35% (${f(riskSafe)}/lệnh) để tránh trượt chân phút chót. Đảm bảo đủ tối thiểu 4 ngày giao dịch.` },
        { step: `Vòng 2 Verification (Target ${f(t2)} / 5%)`, detail: `Chỉ cần 5 lệnh 2R ở mức risk 0.5% (${f(riskStd)}) rải đều ≥ 4 ngày. Không giới hạn thời gian thi — tuyệt đối không vội!` }
      ],
      roadmapEn: [
        { step: `Phase 1: Build Cushion ($0 → +${f(balance * 0.03)})`, detail: `Risk 0.5% (${f(riskStd)}/trade), aim for three 2R winners (+${f(riskStd * 2)} each). Never size up without buffer.` },
        { step: `Phase 2: Disciplined Growth (+${f(balance * 0.03)} → +${f(finTrig)})`, detail: `Keep risk at 0.5%–0.75% (${f(riskStd)}–${f(riskAgg)}), max 2–3 trades/day. Personal daily stop -${f(pDll)} (2%), safely inside -${f(dll)} DLL.` },
        { step: `Phase 3: Finish Line (+${f(finTrig)} → +${f(t1)})`, detail: `Cut risk to 0.25%–0.35% (${f(riskSafe)}) to lock gains cleanly. Confirm at least 4 distinct trading days.` },
        { step: `Step 2 Verification (${f(t2)} / 5% Target)`, detail: `Just five 2R wins at 0.5% (${f(riskStd)}) spread across ≥ 4 days. Unlimited time — zero rush.` }
      ],
      rulesChecklist: [
        `Đã kiểm tra equity hiện tại: Lỗ ngày + SL lệnh này KHÔNG vượt Personal Stop -${f(pDll)} (cách xa Hard DLL -${f(dll)}).`,
        "Không ôm lệnh qua 05:00 sáng VN (00:00 CE(S)T) khi đang lỗ ảo lớn — dễ dính trượt spread + swap phá Daily Loss.",
        "Nếu đã lên Funded Standard: Kiểm tra ForexFactory — KHÔNG mở/đóng/để dính SL-TP trong khung ±2 phút quanh tin đỏ.",
        "Đúng setup Aurora 1st/2nd Break hoặc vùng cấu trúc chuẩn, có SL cứng & TP 2R rõ ràng trước khi bấm lệnh."
      ],
      rulesChecklistEn: [
        `Verified equity: Today's P&L + this trade's SL stays inside Personal Daily Stop -${f(pDll)} (well inside -${f(dll)} DLL).`,
        "Not holding large floating losses across 00:00 CE(S)T rollover where wide spreads + swaps can breach Daily Loss.",
        "If Funded Standard: Checked ForexFactory — NO opening, closing, or SL/TP fills within ±2 min of red news.",
        "Matches Aurora 1st/2nd Break or valid structure with hard SL & clear 2R target before clicking."
      ]
    };
  }

  const ACCOUNTS = {
    ftmo10k: makeFtmoAccount(10000),
    ftmo25k: makeFtmoAccount(25000),
    ftmo50k: makeFtmoAccount(50000),
    ftmo100k: makeFtmoAccount(100000),
    ftmo200k: makeFtmoAccount(200000),

    the5ers100k: {
      id: "the5ers100k",
      firm: "the5ers",
      market: "cfd",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "The5ers $100K (Summer Plan)",
      shortName: "The5ers $100K · Summer",
      badge: "CFD / FOREX · 1 VÒNG · DAILY 3% / MAX 6%",
      badgeEn: "CFD / FOREX · 1-STEP · 3% DAILY / 6% MAX",
      balance: 100000,
      target: 10000,
      targetStep2: 0,
      dailyLimit: 3000,
      maxLoss: 6000,
      ddType: "Static 6% (sàn cứng $94,000)",
      ddTypeEn: "6% Static (fixed $94,000 floor)",
      consistency: 0.5,
      consistencyLabel: "50% (1 ngày KHÔNG vượt quá $5,000)",
      consistencyLabelEn: "50% (Max single day ≤ $5,000)",
      newsRule: "CẤM TUYỆT ĐỐI ±2 phút trước & sau tin đỏ (không mở, đóng, sửa lệnh hoặc để khớp lệnh chờ)",
      newsRuleEn: "STRICTLY BANNED ±2 min before & after high-impact news (no open, close, modify, or pending fills)",
      resetClock: "00:00 giờ server MT5 (tính từ max(Balance, Equity) đầu ngày)",
      resetClockEn: "00:00 MT5 Server Time (measured from max(Balance, Equity) at reset)",
      defaultRiskPct: 0.4,
      safeRiskPct: 0.25,
      stdRiskPct: 0.4,
      aggRiskPct: 0.5,
      personalDailyPct: 1.2,
      dailyProfitCap: 5000,
      recommendedProfitCap: 3500,
      defenseTriggerLoss: -2500,
      finishTriggerProfit: 8000,
      instruments: [
        { id: "XAUUSD", label: "XAUUSD (Gold — $10/pip/lot • $100/pt)", valPerUnitPerLot: 100, unitLabel: "Points ($1/oz)", defaultSl: 4 },
        { id: "EURUSD", label: "EURUSD / GBPUSD ($10/pip/lot)", valPerUnitPerLot: 10, unitLabel: "Pips", defaultSl: 15 },
        { id: "USDJPY", label: "USDJPY (~$6.7/pip/lot)", valPerUnitPerLot: 6.7, unitLabel: "Pips", defaultSl: 20 },
        { id: "NAS100", label: "NAS100 / US100 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 25 },
        { id: "US30", label: "US30 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 50 }
      ],
      roadmap: [
        { step: "Nguyên tắc sống còn: Risk 0.35% – 0.5% ($350–$500)", detail: "Max Loss chỉ 6% ($6,000) và Daily chỉ 3% ($3,000) nhưng Target tới 10% ($10,000). Đánh 1%/lệnh chỉ cần 3 lệnh SL là cháy ngày! Giữ risk 0.4% ($400) để có tới 15 viên đạn." },
        { step: "Khóa lãi ngày tại +$3,000 – +$3,500 (Chống vỡ 50% Consistency)", detail: "Luật 50% giới hạn 1 ngày tối đa $5,000. Hãy tự dừng máy ở +$3,500 (35% target) — chỉ cần 3–4 ngày thắng đẹp là pass gọn 10% mà không bao giờ bị đẩy target!" },
        { step: "Kỷ luật Tin đỏ ±2 phút (Vùng tử thần của The5ers)", detail: "Bật báo thức trước tin đỏ 5 phút. Đóng lệnh hoặc tuyệt đối không đặt lệnh chờ/SL sát giá trong khung 4 phút quanh tin để tránh bị hủy lãi hoặc vi phạm." },
        { step: "Chế độ phòng thủ khi âm -$2,500 (-2.5%)", detail: "Lập tức cắt nửa risk xuống 0.2% ($200/lệnh) cho tới khi hồi về -$1,000. Bảo toàn sàn $94,000 là ưu tiên số 1." }
      ],
      roadmapEn: [
        { step: "Survival Rule: Risk 0.35% – 0.5% ($350–$500)", detail: "With a tight 3% Daily ($3K) and 6% Max ($6K) vs 10% Target ($10K), risking 1% means 3 losses blow the day! Stick to 0.4% ($400) for a 15-loss runway." },
        { step: "Lock Daily Profit at +$3,000 – +$3,500 (50% Consistency Guard)", detail: "The 50% rule caps any single day at $5,000. Stop trading for the day at +$3,500 (35% target) — 3–4 clean sessions pass 10% effortlessly." },
        { step: "Strict ±2 Min High-Impact News Blackout", detail: "Set an alarm 5 minutes before red-folder news. Avoid any opens, closes, modifications, or tight SL/TP triggers inside the 4-minute window." },
        { step: "Defense Mode at -$2,500 (-2.5%)", detail: "Cut risk in half to 0.2% ($200/trade) until back above -$1,000. Protecting the $94,000 static floor comes first." }
      ],
      rulesChecklist: [
        "Kiểm tra lịch tin đỏ: KHÔNG có tin High-Impact nào trong ±5 phút tới trên cặp tiền / Vàng sắp đánh.",
        "Risk lệnh này ≤ 0.5% ($500) và tổng lỗ ngày tối đa ≤ -$1,200 (chỉ bằng 40% của Hard Daily -$3,000).",
        "Lãi hôm nay cộng TP dự kiến KHÔNG vượt quá $4,500 (giữ khoảng an toàn dưới trần Consistency 50% = $5,000).",
        "Không để lệnh chạy qua 00:00 giờ MT5 khi đang có lãi ảo lớn (vì Equity cao sẽ nâng mốc tính 3% Daily Loss cho ngày mới!)."
      ],
      rulesChecklistEn: [
        "Checked news calendar: NO high-impact news within ±5 min on the pair/gold I'm trading.",
        "Trade risk ≤ 0.5% ($500) and personal daily loss ≤ -$1,200 (40% of -$3,000 Hard Daily Limit).",
        "Today's P&L + projected TP stays ≤ $4,500 (safely below the 50% Consistency cap of $5,000).",
        "Not carrying large unrealized profits across 00:00 MT5 reset (high equity raises next day's 3% daily floor!)."
      ]
    },

    e2t100k: {
      id: "e2t100k",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Earn2Trade $100K TCP (TCP100)",
      shortName: "Earn2Trade $100K TCP",
      badge: "CME FUTURES · EOD $3.5K · CONSISTENCY 30%",
      badgeEn: "CME FUTURES · $3.5K EOD · 30% CONSISTENCY",
      balance: 100000,
      target: 6000,
      targetStep2: 0,
      dailyLimit: 2200,
      maxLoss: 3500,
      ddType: "EOD Trailing $3,500 (chỉ cập nhật cuối ngày)",
      ddTypeEn: "$3,500 EOD Trailing (updates once at close)",
      consistency: 0.3,
      consistencyLabel: "30% vòng thi (1 ngày TỐI ĐA $1,800 → cần ≥ 4 ngày)",
      consistencyLabelEn: "30% Eval only (Max single day ≤ $1,800 → ≥ 4 days)",
      newsRule: "Cho phép đánh tin, nhưng tránh trượt giá lớn làm chạm Hard DLL $2,200!",
      newsRuleEn: "News allowed, but beware slippage triggering the $2,200 Hard DLL!",
      resetClock: "Đóng toàn bộ lệnh trước 3:50 PM CT → 03:50 sáng VN (Hè) / 04:50 sáng VN (Đông)",
      resetClockEn: "Mandatory flat by 3:50 PM CT → 03:50 AM ICT (Summer) / 04:50 AM ICT (Winter)",
      defaultRiskPct: 0.35,
      safeRiskPct: 0.25,
      stdRiskPct: 0.35,
      aggRiskPct: 0.45,
      personalDailyPct: 0.9,
      dailyProfitCap: 1800,
      recommendedProfitCap: 1550,
      defenseTriggerLoss: -1400,
      finishTriggerProfit: 4500,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.35, micro: null }
      ],
      roadmap: [
        { step: "Công thức vàng 4 ngày pass TCP100: 4 × +$1,500 = +$6,000", detail: "Vì Consistency 30% khóa trần ngày ở $1,800, kịch bản đẹp nhất là mỗi ngày chốt đúng +$1,500 (25% target) rồi KHÓA NỀN TẢNG nghỉ. Tuyệt đối không tham vượt $1,800!" },
        { step: "Cài Auto-Lock cứng trên NinjaTrader / Tradovate / Rithmic", detail: "Cài Daily Loss Lock = -$900 (cách xa Hard DLL -$2,200 hơn 1 nửa) và Daily Profit Lock = +$1,600. Hệ thống tự đóng lệnh khi chạm mốc, loại bỏ 100% lỗi tâm lý." },
        { step: "Đi Micros (6–10 MNQ / MGC) thay vì ham đánh 8 Minis", detail: "Từ 02/11/2026 Earn2Trade cho phép cố định 8 Minis, nhưng với EOD $3,500 chỉ nên risk $300–$400/lệnh (tương đương 7–10 MNQ SL 20 điểm hoặc 1 Mini SL chặt)." },
        { step: "Lên LiveSim: Gỡ Consistency 30% & Tối ưu rút 80/20", detail: "Đỗ lên LiveSim chỉ cần tích 5 ngày lãi ≥ $200/ngày và gom từ $3,000 trở lên mới rút để ăn chia 80/20 (rút dưới $3K bị chia 50/50!). Nhớ: CẤM tuyệt đối Trade Copier!" }
      ],
      roadmapEn: [
        { step: "Golden 4-Day Pass Blueprint: 4 × +$1,500 = +$6,000", detail: "Because 30% Consistency caps any day at $1,800, lock your daily target at +$1,500 (25% of target) and walk away. Never let a single day exceed $1,800!" },
        { step: "Hard-Code Platform Auto-Locks (NinjaTrader / Tradovate / Rithmic)", detail: "Set Daily Loss Lock = -$900 (less than half of the -$2,200 Hard DLL) and Daily Profit Lock = +$1,600 so the platform enforces discipline automatically." },
        { step: "Trade Micros (6–10 MNQ / MGC) Instead of Maxing 8 Minis", detail: "Post-Nov 2, 2026 fixed cap is 8 Minis, but on a $3,500 EOD drawdown keep risk at $300–$400/trade (~7–10 MNQ with 20pt SL)." },
        { step: "LiveSim Phase: No 30% Rule & Hit $3,000 for 80/20 Split", detail: "Once on LiveSim, log 5 winning days ≥ $200 and withdraw ≥ $3,000 to unlock the 80/20 split (under $3K pays 50/50). Reminder: Trade Copiers are strictly banned!" }
      ],
      rulesChecklist: [
        "Đã cài cứng Auto-Lock ngày: Lỗ tối đa -$900 (chống Hard DLL -$2,200) & Lãi tối đa +$1,600 (chống vỡ Consistency 30% = $1,800).",
        "Không dùng Trade Copier / Copy Trade với bất kỳ tài khoản Earn2Trade nào khác (đi lệnh tay độc lập).",
        "Đã đặt báo thức đóng phẳng mọi lệnh & hủy lệnh chờ trước 3:40 PM CT (03:40 sáng VN Hè / 04:40 sáng Đông — sớm hơn hạn 3:50 PM CT).",
        "Kiểm tra phí hoa hồng & trượt giá (~$4.50/Mini, ~$1.30/Micro) để tổng lãi ngày thực nhận không bị lệch trần $1,800."
      ],
      rulesChecklistEn: [
        "Platform Auto-Locks armed: Daily Loss Lock -$900 (vs -$2,200 Hard DLL) & Daily Profit Lock +$1,600 (vs $1,800 30% cap).",
        "Zero Trade Copiers running across accounts — executing manually and independently.",
        "Alarm set to flatten all positions & cancel orders by 3:40 PM CT (10 min buffer before 3:50 PM CT cutoff).",
        "Factored in commissions (~$4.50/Mini, ~$1.30/Micro) so realized net day stays safely under $1,800."
      ]
    },

    e2t_acc100k: {
      id: "e2t_acc100k",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "Earn2Trade Access $100K (Trả 1 lần · 60 ngày)",
      shortName: "E2T Access $100K",
      badge: "CME FUTURES · KHÔNG DLL · CONSISTENCY 40% VÒNG THI · $0 KÍCH HOẠT",
      badgeEn: "CME FUTURES · NO DLL · 40% EVAL CONSISTENCY · $0 ACTIVATION",
      balance: 100000,
      target: 6000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 3000,
      ddType: "EOD Trailing $3,000 (LiveSim khóa sàn ở $100,100)",
      ddTypeEn: "$3,000 EOD Trailing (LiveSim locks floor at $100,100)",
      consistency: 0.4,
      consistencyLabel: "CÓ tính 40% ở vòng thi (1 ngày ≤ $2,400 → ≥ 3 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "40% Eval only (Max day ≤ $2,400 → ≥ 3 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức bình thường • Tận dụng lợi thế KHÔNG bị Hard Daily Loss Limit!",
      newsRuleEn: "News allowed • Benefit from NO Hard Daily Loss Limit (only EOD Drawdown applies)!",
      resetClock: "Đóng phẳng lệnh trước 3:50 PM CT (03:50 sáng VN Hè / 04:50 Đông) • Tối thiểu 1 lệnh/tuần",
      resetClockEn: "Flat by 3:50 PM CT (03:50 AM ICT Summer / 04:50 Winter) • Min 1 trade/week",
      defaultRiskPct: 0.35,
      safeRiskPct: 0.25,
      stdRiskPct: 0.35,
      aggRiskPct: 0.45,
      personalDailyPct: 0.9,
      dailyProfitCap: 2400,
      recommendedProfitCap: 2000,
      defenseTriggerLoss: -1200,
      finishTriggerProfit: 4500,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.35, micro: null }
      ],
      roadmap: [
        { step: "Công thức vàng 3 ngày pass Access 100K: 3 × +$2,000 = +$6,000", detail: "Access CÓ tính Consistency 40% ở vòng thi (trần 1 ngày = $2,400). Hãy cài Auto-Lock chốt lời cứng ở +$2,000/ngày (33.3% target) — chỉ cần 3 phiên thắng đẹp là đỗ gọn trong hạn 60 ngày mà không bị đẩy target!" },
        { step: "Không có Hard DLL nhưng BẮT BUỘC cài Self-DLL -$900/ngày", detail: "EOD Drawdown của Access 100K là $3,000 (chặt hơn $500 so với TCP100) và lỗ mở intraday vẫn tính vào sàn $3,000. Cài Self-DLL -$900/ngày giúp bạn luôn giữ được ≥3 ngày sai liên tiếp mà vẫn còn nguyên vốn." },
        { step: "Đi Micros linh hoạt (7–10 MNQ hoặc 8–10 MGC / lệnh)", detail: "Mức risk $300–$350/lệnh (0.3%–0.35%) giúp bạn có tới 8–10 viên đạn trước sàn $3,000. Ưu tiên setup 2R–3R của Aurora / BabyBump: 2 lệnh thắng 3R là chạm mốc khóa lãi +$2,000 nghỉ luôn!" },
        { step: "Lên Access LiveSim® ($0 kích hoạt): Khóa sàn $100,100 & Rút 90/10", detail: "Khi lên LiveSim, Consistency 40% được GỠ BỎ hoàn toàn. Tích 5 ngày lãi ≥$200/ngày và giữ chu kỳ dương ròng → gửi rút (50% yêu cầu được rút ra chia 90/10, 50% ở lại TK làm đệm). Floor tự khóa ở $100,100." }
      ],
      roadmapEn: [
        { step: "Golden 3-Day Pass Formula: 3 × +$2,000 = +$6,000", detail: "Access enforces 40% Consistency in Eval ($2,400 max single day). Hard-lock daily profit at +$2,000 (33.3%) — 3 clean sessions pass within your 60-day window without expanding the target." },
        { step: "No Hard DLL, Still Enforce Personal Self-DLL -$900/day", detail: "Access 100K EOD Drawdown is $3,000 (intraday open losses still count toward the $3,000 floor). A -$900 personal lock preserves a 3+ bad-day buffer." },
        { step: "Scale with Micros (7–10 MNQ or 8–10 MGC / trade)", detail: "Risking $300–$350/trade (0.3%–0.35%) gives 8–10 SLs of runway. Two clean 3R Aurora/BabyBump trades hit the +$2,000 daily lock." },
        { step: "Access LiveSim® ($0 Activation): Lock $100,100 Floor & 90/10 Split", detail: "40% Consistency disappears once funded. Log 5 winning days ≥$200/day, request payout (50% paid out at 90/10 split, 50% stays in account), and lock your floor at $100,100." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock nền tảng: Self-DLL -$900/ngày (bảo vệ EOD $3,000) & Khóa lãi +$2,000/ngày (chống vỡ Consistency 40% = $2,400).",
        "Đã đặt tối thiểu 1 lệnh trong tuần này để tránh bị khóa tài khoản Access do không hoạt động (Inactivity Rule).",
        "Đóng phẳng mọi lệnh trước 3:40 PM CT (03:40 sáng VN Hè / 04:40 Đông) và KHÔNG dùng Trade Copier.",
        "Nhớ: Lỗ ảo (unrealized) trong phiên nếu chạm sàn EOD $3,000 vẫn làm rớt tài khoản ngay — luôn đặt Hard SL!"
      ],
      rulesChecklistEn: [
        "Platform Auto-Locks armed: Self-DLL -$900/day (protects $3,000 EOD) & Profit Lock +$2,000/day (under $2,400 40% cap).",
        "Placed at least 1 trade this trading week to satisfy the Access weekly activity rule.",
        "Flattening all positions by 3:40 PM CT and executing manually (zero Trade Copiers).",
        "Remember: Intraday unrealized drawdown touching the $3,000 EOD floor still fails immediately — always use hard SL!"
      ]
    },

    e2t_acc50k: {
      id: "e2t_acc50k",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "Earn2Trade Access $50K (Tỷ lệ EOD/Target đẹp nhất)",
      shortName: "E2T Access $50K",
      badge: "CME FUTURES · $165 (60 NGÀY) · KHÔNG DLL · CONSISTENCY 40%",
      badgeEn: "CME FUTURES · $165 (60 DAYS) · NO DLL · 40% CONSISTENCY",
      balance: 50000,
      target: 3000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 2000,
      ddType: "EOD Trailing $2,000 (Tỷ lệ 1 : 1.5 đẹp nhất • LiveSim khóa ở $50,100)",
      ddTypeEn: "$2,000 EOD Trailing (Best 1:1.5 ratio • LiveSim locks at $50,100)",
      consistency: 0.4,
      consistencyLabel: "CÓ tính 40% ở vòng thi (1 ngày ≤ $1,200 → ≥ 3 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "40% Eval only (Max day ≤ $1,200 → ≥ 3 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức • Không có Hard Daily Loss Limit giúp dễ thở khi đánh Gold / Nasdaq",
      newsRuleEn: "News allowed • No Hard DLL gives breathing room on Gold & Nasdaq volatility",
      resetClock: "Đóng phẳng lệnh trước 3:50 PM CT (03:50 sáng VN Hè / 04:50 Đông) • Tối thiểu 1 lệnh/tuần",
      resetClockEn: "Flat by 3:50 PM CT (03:50 AM ICT Summer / 04:50 Winter) • Min 1 trade/week",
      defaultRiskPct: 0.4,
      safeRiskPct: 0.3,
      stdRiskPct: 0.4,
      aggRiskPct: 0.5,
      personalDailyPct: 1.2,
      dailyProfitCap: 1200,
      recommendedProfitCap: 1000,
      defenseTriggerLoss: -800,
      finishTriggerProfit: 2250,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 10, micro: "MNQ" },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 5, micro: "MES" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.3, micro: null }
      ],
      roadmap: [
        { step: "Vì sao Access $50K là gói 'ngon' nhất dòng Access?", detail: "Target $3,000 nhưng EOD Drawdown tới $2,000 (tỷ lệ chỉ 1.5x, thoáng hơn 100K là 2.0x!), phí 1 lần chỉ $165 cho 60 ngày và $0 kích hoạt. Rất lý tưởng để rải 2–3 tài khoản độc lập." },
        { step: "Công thức 3 ngày pass mượt: 3 × +$1,000 = +$3,000", detail: "Consistency 40% vòng thi khóa trần ngày ở $1,200. Cài Auto-Lock lãi ngày ở +$1,000 (33.3% target) → chỉ cần 3 ngày đánh đẹp (mỗi ngày 2–3 lệnh 2R risk $200) là pass sạch sẽ!" },
        { step: "Quản trị rủi ro chuẩn: $200/lệnh (5 MNQ SL 20pt hoặc 5 MGC SL 4pt)", detail: "Với EOD $2,000, risk $200/lệnh cho bạn trọn vẹn 10 lệnh SL liên tiếp. Cài Self-DLL cá nhân -$600/ngày (tối đa 3 SL/ngày) và tự hạ về $100/lệnh nếu tổng âm chạm -$800." },
        { step: "Lên LiveSim® ($0 kích hoạt): 5 ngày lãi ≥ $150 → Rút 90/10", detail: "Hết Consistency 40%! Chỉ cần 5 ngày có lãi ròng ≥$150/ngày để mở cổng rút tiền hàng tuần (thứ Tư). 50% số tiền yêu cầu được rút ra chia 90/10, 50% giữ lại trong tài khoản." }
      ],
      roadmapEn: [
        { step: "Why Access $50K Is the Sweet Spot", detail: "$3,000 target vs $2,000 EOD Drawdown (a generous 1.5x ratio vs 2.0x on 100K!), $165 one-time for 60 days, and $0 activation fee." },
        { step: "Clean 3-Day Pass Formula: 3 × +$1,000 = +$3,000", detail: "40% Eval Consistency caps any single day at $1,200. Set Auto-Lock at +$1,000/day (33.3%) — three solid sessions pass effortlessly." },
        { step: "Optimal Sizing: $200/trade (5 MNQ w/ 20pt SL or 5 MGC w/ 4pt SL)", detail: "Gives a full 10-loss runway inside $2,000 EOD. Enforce Self-DLL at -$600/day (max 3 SLs) and halve risk at -$800 total drawdown." },
        { step: "LiveSim® ($0 Activation): 5 Winning Days ≥ $150 → 90/10 Payout", detail: "No 40% consistency once funded! Log 5 days ≥$150 net profit to request weekly Wednesday payouts (50% gross withdrawal at 90/10 split, 50% stays as cushion)." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock nền tảng: Self-DLL -$600/ngày (bảo vệ EOD $2,000) & Khóa lãi +$1,000/ngày (dưới trần 40% = $1,200).",
        "Giữ size chuẩn 4–6 Micros (MNQ/MGC/MES) — không ham đánh 4 Minis full giới hạn hệ thống.",
        "Đảm bảo phát sinh ≥1 lệnh/tuần và đóng phẳng trước 3:40 PM CT (không dùng Trade Copier).",
        "Khi tổng lãi đạt +$2,250 → hạ risk về $120/lệnh để chốt gọn $750 cuối cùng!"
      ],
      rulesChecklistEn: [
        "Platform Auto-Locks set: Self-DLL -$600/day ($2,000 EOD guard) & Profit Lock +$1,000/day (under $1,200 40% cap).",
        "Sticking to 4–6 Micros (MNQ/MGC/MES) instead of maxing the 4-Mini cap.",
        "Logged ≥1 trade this week, flattening by 3:40 PM CT, zero Trade Copiers.",
        "Once at +$2,250 total profit, drop risk to $120/trade to lock in the final $750 safely."
      ]
    },

    e2t_acc25k: {
      id: "e2t_acc25k",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "Earn2Trade Access $25K (Khởi đầu $109 · 60 ngày)",
      shortName: "E2T Access $25K",
      badge: "CME FUTURES · $109 (60 NGÀY) · KHÔNG DLL · CONSISTENCY 40%",
      badgeEn: "CME FUTURES · $109 (60 DAYS) · NO DLL · 40% CONSISTENCY",
      balance: 25000,
      target: 1500,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 1000,
      ddType: "EOD Trailing $1,000 (LiveSim khóa sàn ở $25,100)",
      ddTypeEn: "$1,000 EOD Trailing (LiveSim locks floor at $25,100)",
      consistency: 0.4,
      consistencyLabel: "CÓ tính 40% ở vòng thi (1 ngày ≤ $600 → ≥ 3 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "40% Eval only (Max day ≤ $600 → ≥ 3 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức • Không có Hard Daily Loss Limit (nhưng cẩn thận biến động mạnh với EOD $1,000)",
      newsRuleEn: "News allowed • No Hard DLL (still respect volatility inside $1,000 EOD)",
      resetClock: "Đóng phẳng lệnh trước 3:50 PM CT (03:50 sáng VN Hè / 04:50 Đông) • Tối thiểu 1 lệnh/tuần",
      resetClockEn: "Flat by 3:50 PM CT (03:50 AM ICT Summer / 04:50 Winter) • Min 1 trade/week",
      defaultRiskPct: 0.4,
      safeRiskPct: 0.3,
      stdRiskPct: 0.4,
      aggRiskPct: 0.5,
      personalDailyPct: 1.2,
      dailyProfitCap: 600,
      recommendedProfitCap: 500,
      defenseTriggerLoss: -400,
      finishTriggerProfit: 1150,
      maxMinis: 2,
      maxMicros: 20,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 15, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 8, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.25, micro: null }
      ],
      roadmap: [
        { step: "Chỉ đánh Micros (2–3 MNQ / MES / MGC) — Tuyệt đối bỏ qua E-Mini", detail: "Với EOD Drawdown $1,000, đánh 1 Mini NQ ($20/pt) chỉ cần đi ngược 25 điểm là mất nửa tài khoản! Đi chuẩn 2–3 Micros với risk $75–$100/lệnh giúp bạn có 10–13 viên đạn cực kỳ thoải mái." },
        { step: "Công thức 3 ngày pass Access 25K: 3 × +$500 = +$1,500", detail: "Consistency 40% vòng thi khóa trần ngày ở $600. Cài Auto-Lock lãi ngày ở +$500 (33.3% target) — chỉ cần 2–3 lệnh thắng 2R (+$200/lệnh) là khóa máy nghỉ!" },
        { step: "Kỷ luật Self-DLL -$300/ngày & Phòng thủ tại -$400", detail: "Không có Hard DLL nhưng bạn tự đặt trần lỗ ngày -$300 (3 lệnh SL). Nếu tổng lỗ chạm -$400, hạ ngay về 1–2 Micros ($50/lệnh) cho tới khi hồi về dương." },
        { step: "Lên LiveSim® ($0 kích hoạt): 5 ngày lãi ≥ $100 → Rút 90/10", detail: "Gỡ hoàn toàn Consistency 40%. Tích 5 ngày lãi ròng ≥$100/ngày (mức dễ nhất trong toàn hệ thống Earn2Trade!), rút 50% số tiền yêu cầu chia 90/10, 50% ở lại TK." }
      ],
      roadmapEn: [
        { step: "Trade Micros Only (2–3 MNQ / MES / MGC) — Skip E-Minis", detail: "Inside a $1,000 EOD drawdown, 1 NQ Mini ($20/pt) loses half your account on a 25pt swing! Stick to 2–3 Micros risking $75–$100/trade for a 10–13 loss runway." },
        { step: "3-Day Pass Formula: 3 × +$500 = +$1,500", detail: "40% Eval Consistency caps any single day at $600. Lock daily profit at +$500 (33.3%) — just 2–3 clean 2R wins finish the session." },
        { step: "Self-DLL -$300/day & Defense Mode at -$400", detail: "Cap personal daily loss at -$300 (3 SLs). If total drawdown hits -$400, scale down to 1–2 Micros ($50/trade) until recovered." },
        { step: "LiveSim® ($0 Activation): 5 Winning Days ≥ $100 → 90/10 Payout", detail: "40% Consistency removed! Just 5 days ≥$100 net profit unlock weekly payouts (50% gross withdrawal at 90/10 split, 50% stays in account)." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock nền tảng: Self-DLL -$300/ngày (bảo vệ EOD $1,000) & Khóa lãi +$500/ngày (chống vỡ 40% = $600).",
        "Chỉ dùng hợp đồng Micro (MNQ, MES, MGC) với tối đa 2–3 HĐ/lệnh, tuyệt đối không bật Mini NQ/ES/GC.",
        "Đảm bảo phát sinh ≥1 lệnh/tuần và đóng phẳng mọi vị thế trước 3:40 PM CT (không dùng Trade Copier).",
        "Kiểm tra phí hoa hồng Micro (~$1.30/round-turn) để lãi ròng thực tế không vượt trần $600/ngày."
      ],
      rulesChecklistEn: [
        "Platform Auto-Locks set: Self-DLL -$300/day ($1,000 EOD guard) & Profit Lock +$500/day (under $600 40% cap).",
        "Trading Micros only (2–3 MNQ/MES/MGC max per entry) — zero E-Minis.",
        "Logged ≥1 trade this week, flattening by 3:40 PM CT, zero Trade Copiers.",
        "Factored in Micro commissions (~$1.30 RT) so net daily profit stays cleanly under $600."
      ]
    },

    bx_mom50_eod: {
      id: "bx_mom50_eod",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "Bulenox Momentum $50K (Option 2 EOD · $0 Kích hoạt)",
      shortName: "Momentum $50K · EOD ★",
      badge: "BULENOX MOMENTUM · OPT 2 EOD · $0 KÍCH HOẠT · SOFT DLL $1,200",
      badgeEn: "BULENOX MOMENTUM · OPT 2 EOD · $0 ACTIVATION · $1,200 SOFT DLL",
      balance: 50000,
      target: 3000,
      targetStep2: 0,
      dailyLimit: 1200,
      maxLoss: 2000,
      ddType: "EOD Drawdown $2,000 (chỉ cập nhật cuối ngày • Master khóa ở $50,100)",
      ddTypeEn: "$2,000 EOD Drawdown (updates at close • Master locks at $50,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn • Master Payout: 40% Consistency (khuyên khóa +$1,100/d)",
      consistencyLabelEn: "Eval: None • Master Payout: 40% Consistency (recommended lock +$1,100/d)",
      newsRule: "Cho phép đánh tin tức bình thường • ĐƯỢC phép Copy Trade nhiều tài khoản (tối đa 5 Master!)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master accounts via Rithmic!",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.4,
      safeRiskPct: 0.3,
      stdRiskPct: 0.4,
      aggRiskPct: 0.5,
      personalDailyPct: 1.2,
      dailyProfitCap: 0,
      recommendedProfitCap: 1100,
      defenseTriggerLoss: -800,
      finishTriggerProfit: 2250,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 10, micro: "MNQ" },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 5, micro: "MES" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.3, micro: null }
      ],
      roadmap: [
        { step: "Lợi thế số 1 của Momentum Opt 2 EOD: $0 Phí kích hoạt & Soft DLL!", detail: "Áp mã 5BAAG (-30%) chỉ ~$100/tháng, đỗ lên Master $0 phí kích hoạt (tiết kiệm ngay $148 so với Qualification!). Soft DLL $1,200 chạm chỉ khóa giao dịch hết ngày, KHÔNG cháy tài khoản!" },
        { step: "Đánh chuẩn 4–6 Micros ($150–$200/lệnh) theo EOD $2,000", detail: "Momentum Opt 2 áp dụng Scaling hợp đồng (tối đa 4 Minis). Khởi đầu chỉ cần đi 4–5 MNQ (SL 20pt = $160–$200) → có trọn vẹn 10 viên đạn trước sàn $2,000." },
        { step: "Vòng thi không có Consistency, nhưng vẫn nên khóa lãi +$1,100/ngày", detail: "Rèn thói quen chia đều 3 ngày (3 × +$1,000 = $3,000) để khi sang Master Account (có luật 40% Consistency khi rút tiền) bạn không bị sốc tâm lý!" },
        { step: "Lên Master: Giữ 100% cho $10K đầu tiên & Tận dụng Copy Trade 5 TK", detail: "Bulenox cho phép copy tối đa 5 TK Master cùng lúc (NinjaTrader / Quantower qua Rithmic). Vượt Safety Reserve ($2,100) là mở cổng rút $1,500/lần cho 3 lần đầu, từ lần 4 bỏ trần!" }
      ],
      roadmapEn: [
        { step: "Momentum Opt 2 EOD Edge: $0 Activation & Soft-Pause DLL", detail: "With code 5BAAG (-30% ≈ $100/mo), passing incurs $0 Master activation fee! Soft DLL ($1,200) only pauses trading until next session — it does NOT blow the account." },
        { step: "Trade 4–6 Micros ($150–$200/trade) Inside $2,000 EOD", detail: "Option 2 uses Scaling (up to 4 Minis). Starting with 4–5 MNQ (20pt SL = $160–$200) provides a 10-loss runway." },
        { step: "No Eval Consistency, Still Lock Daily Profit at +$1,100", detail: "Build the 3-day pass rhythm (3 × +$1,000 = $3,000) so you seamlessly comply with the 40% Master Payout Consistency rule." },
        { step: "Master Phase: Keep 100% of First $10K & Copy Up to 5 Accounts", detail: "Bulenox permits copying up to 5 Master accounts via Rithmic. Clear Safety Reserve to unlock $1,500 caps on first 3 payouts (uncapped from payout #4)." }
      ],
      rulesChecklist: [
        "Đã kiểm tra đúng Scaling Plan Option 2 hiện tại (không mở vượt số hợp đồng được phép ở bậc số dư hiện tại).",
        "Đặt Personal Stop -$600/ngày (cách xa Soft DLL -$1,200) và đóng phẳng toàn bộ lệnh trước 3:50 PM CT (hạn chót 3:59 PM CT).",
        "Nếu đã lên Master Account: giữ ngày lãi lớn nhất ≤ 40% tổng lãi chu kỳ để đủ điều kiện rút tiền ngay.",
        "Chỉ dùng Copy Trader giữa các tài khoản Bulenox của chính bạn (không copy chéo sang tài khoản Earn2Trade!)."
      ],
      rulesChecklistEn: [
        "Verified current Option 2 Scaling tier contract limit before entering.",
        "Personal Daily Stop -$600 (inside -$1,200 Soft DLL) and flattening all positions by 3:50 PM CT (3:59 PM CT cutoff).",
        "If on Master Account: keeping best day ≤ 40% of payout cycle profit for smooth withdrawals.",
        "Using Copy Trader strictly across your own Bulenox accounts (never cross-copy with Earn2Trade!)."
      ]
    },

    bx_mom100_eod: {
      id: "bx_mom100_eod",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "Bulenox Momentum $100K (Option 2 EOD · $0 Kích hoạt)",
      shortName: "Momentum $100K · EOD",
      badge: "BULENOX MOMENTUM · OPT 2 EOD · $0 KÍCH HOẠT · SOFT DLL $2,500",
      badgeEn: "BULENOX MOMENTUM · OPT 2 EOD · $0 ACTIVATION · $2,500 SOFT DLL",
      balance: 100000,
      target: 6000,
      targetStep2: 0,
      dailyLimit: 2500,
      maxLoss: 3000,
      ddType: "EOD Drawdown $3,000 (chỉ cập nhật cuối ngày • Master khóa ở $100,100)",
      ddTypeEn: "$3,000 EOD Drawdown (updates at close • Master locks at $100,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn • Master Payout: 40% Consistency (khuyên khóa +$2,000/d)",
      consistencyLabelEn: "Eval: None • Master Payout: 40% Consistency (recommended lock +$2,000/d)",
      newsRule: "Cho phép đánh tin tức bình thường • ĐƯỢC phép Copy Trade tối đa 5 TK Master",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master accounts",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.25,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 0,
      recommendedProfitCap: 2000,
      defenseTriggerLoss: -1200,
      finishTriggerProfit: 4500,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Tiết kiệm $248 phí kích hoạt Master nhờ gói Momentum $100K", detail: "Áp mã 5BAAG (-30%) còn ~$173.60/tháng và $0 kích hoạt khi đỗ. Chú ý EOD Drawdown là $3,000 cho Target $6,000 (tỷ lệ 1 : 2) nên phải quản trị risk chặt hơn gói $50K." },
        { step: "Giữ Risk chuẩn 0.3% ($300/lệnh = 7–8 MNQ hoặc 7–8 MGC)", detail: "Với EOD $3,000, risk $300/lệnh cho bạn đúng 10 viên đạn liên tiếp. Cài Personal Stop -$900/ngày (chỉ bằng 36% Soft DLL $2,500) để không bao giờ bị rút máu sâu trong 1 phiên." },
        { step: "Lộ trình 3–4 phiên pass gọn: +$1,800 đến +$2,000/ngày", detail: "Cần 10 lệnh thắng 2R (+$600/lệnh) rải đều 3–4 ngày. Khi đạt +$4,500, hạ risk về $200/lệnh để chốt $1,500 cuối an toàn." },
        { step: "Lên Master $100K: 100% $10K đầu & Trần rút $1,750 (3 lần đầu)", detail: "Tích lũy vượt Safety Reserve ($3,100), giữ ngày lãi lớn nhất ≤ 40% tổng lãi chu kỳ. Từ lần rút thứ 4 trở đi gỡ hoàn toàn trần rút!" }
      ],
      roadmapEn: [
        { step: "Save $248 Activation Fee with Momentum $100K", detail: "Code 5BAAG (-30% ≈ $173.60/mo) with $0 Master activation. Note the tighter 2:1 Target-to-EOD ratio ($6,000 / $3,000), requiring strict sizing." },
        { step: "Stick to 0.3% Risk ($300/trade = 7–8 MNQ or 7–8 MGC)", detail: "Gives a clean 10-SL runway inside $3,000 EOD. Personal daily stop -$900 (well inside $2,500 Soft DLL)." },
        { step: "3–4 Session Pass Plan: +$1,800 to +$2,000/day", detail: "Ten 2R wins (+$600 each) spread across 3–4 sessions. Drop risk to $200/trade once at +$4,500." },
        { step: "Master $100K: 100% First $10K & $1,750 Cap (First 3 Payouts)", detail: "Clear Safety Reserve, keep best day ≤ 40% of cycle profits, and unlock uncapped withdrawals from payout #4." }
      ],
      rulesChecklist: [
        "Kiểm tra đúng bậc Scaling Option 2 hiện tại (tối đa 8 Minis khi đủ đệm) — ưu tiên đi Micros (7–8 MNQ/MGC).",
        "Cài Personal Stop -$900/ngày (tránh xa Soft DLL -$2,500) và đóng phẳng trước 3:50 PM CT.",
        "Trên Master: kiểm tra tỷ trọng ngày lãi lớn nhất ≤ 40% trước khi gửi yêu cầu rút tiền.",
        "Nếu tổng âm chạm -$1,200 → tự động cắt nửa risk xuống $150/lệnh cho tới khi hồi về dương."
      ],
      rulesChecklistEn: [
        "Verified Option 2 Scaling contract tier (up to 8 Minis) — sticking to 7–8 Micros.",
        "Personal Daily Stop -$900 (inside -$2,500 Soft DLL) and flattening before 3:50 PM CT.",
        "On Master: verified best day ≤ 40% of payout cycle profit.",
        "If drawdown reaches -$1,200, auto-halve risk to $150/trade until recovered."
      ]
    },

    bx_mom25_eod: {
      id: "bx_mom25_eod",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "Bulenox Momentum $25K (Option 2 EOD · $0 Kích hoạt)",
      shortName: "Momentum $25K · EOD",
      badge: "BULENOX MOMENTUM · OPT 2 EOD · $0 KÍCH HOẠT · SOFT DLL $600",
      badgeEn: "BULENOX MOMENTUM · OPT 2 EOD · $0 ACTIVATION · $600 SOFT DLL",
      balance: 25000,
      target: 1500,
      targetStep2: 0,
      dailyLimit: 600,
      maxLoss: 1000,
      ddType: "EOD Drawdown $1,000 (chỉ cập nhật cuối ngày • Master khóa ở $25,100)",
      ddTypeEn: "$1,000 EOD Drawdown (updates at close • Master locks at $25,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn • Master Payout: 40% Consistency (khuyên khóa +$550/d)",
      consistencyLabelEn: "Eval: None • Master Payout: 40% Consistency (recommended lock +$550/d)",
      newsRule: "Cho phép đánh tin tức • ĐƯỢC phép Copy Trade tối đa 5 TK Master",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master accounts",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.4,
      safeRiskPct: 0.3,
      stdRiskPct: 0.4,
      aggRiskPct: 0.5,
      personalDailyPct: 1.2,
      dailyProfitCap: 0,
      recommendedProfitCap: 550,
      defenseTriggerLoss: -400,
      finishTriggerProfit: 1150,
      maxMinis: 2,
      maxMicros: 20,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 15, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 8, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.25, micro: null }
      ],
      roadmap: [
        { step: "Chi phí siêu nhẹ (~$65.80 sau mã 5BAAG -30%) & $0 Kích hoạt", detail: "Lý tưởng để tập đánh EOD hoặc nhân bản 3–5 tài khoản copy trade cùng lúc với số vốn khởi điểm cực thấp, không lo khoản phí kích hoạt $143 khi đỗ." },
        { step: "Chỉ đánh Micros (2–3 MNQ / MES / MGC — Risk $75–$100/lệnh)", detail: "Với EOD $1,000, risk $100/lệnh cho 10 lệnh SL liên tiếp. Soft DLL $600 tự khóa ngày nếu bạn mất kiểm soát — bảo vệ tài khoản khỏi cháy trong 1 phiên." },
        { step: "3 phiên pass gọn: 3 × +$500 = +$1,500", detail: "Chỉ cần 2–3 lệnh thắng 2R (+$200/lệnh) mỗi phiên là khóa máy nghỉ. Khi đạt +$1,150, hạ về 1–2 Micros ($50/lệnh) chốt $350 cuối." },
        { step: "Lên Master $25K: 100% $10K đầu & Trần rút $1,000 (3 lần đầu)", detail: "Duy trì Consistency 40% trên Master để rút mượt $1,000/lần cho 3 chu kỳ đầu tiên." }
      ],
      roadmapEn: [
        { step: "Ultra-Low Entry (~$65.80 w/ 5BAAG -30%) & $0 Activation", detail: "Great for testing EOD discipline or scaling 3–5 copy-traded accounts without paying $143 Master activation." },
        { step: "Micros Only (2–3 MNQ / MES / MGC — $75–$100 Risk/Trade)", detail: "10-SL runway inside $1,000 EOD. Soft DLL $600 pauses the day automatically if hit." },
        { step: "3-Session Pass: 3 × +$500 = +$1,500", detail: "2–3 clean 2R wins (+$200) per session. Drop to 1–2 Micros once at +$1,150." },
        { step: "Master $25K: 100% First $10K & $1,000 Cap (First 3 Payouts)", detail: "Maintain 40% payout consistency on Master for smooth $1,000 withdrawals." }
      ],
      rulesChecklist: [
        "Chỉ dùng Micros (2–3 MNQ/MES/MGC) — không bật Mini NQ/ES/GC trên tài khoản EOD $1,000.",
        "Đặt Personal Stop -$300/ngày (bằng 50% Soft DLL -$600) và đóng phẳng trước 3:50 PM CT.",
        "Nếu tổng lỗ chạm -$400 → hạ về 1–2 Micros ($50/lệnh) cho đến khi hồi về dương.",
        "Trên Master: giữ ngày lãi cao nhất ≤ 40% tổng lãi chu kỳ rút."
      ],
      rulesChecklistEn: [
        "Trading Micros only (2–3 MNQ/MES/MGC) — zero E-Minis on $1,000 EOD.",
        "Personal Daily Stop -$300 (50% of -$600 Soft DLL) and flat before 3:50 PM CT.",
        "At -$400 drawdown, cut to 1–2 Micros ($50/trade) until back to breakeven.",
        "On Master: best day ≤ 40% of withdrawal cycle profits."
      ]
    },

    bx_mom50_opt1: {
      id: "bx_mom50_opt1",
      firm: "bulenox",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Bulenox Momentum $50K (Option 1 Intraday Trailing · $0 Kích hoạt)",
      shortName: "Momentum $50K · Opt 1",
      badge: "BULENOX MOMENTUM · OPT 1 INTRADAY TRAILING · KHÔNG DLL · $0 KÍCH HOẠT",
      badgeEn: "BULENOX MOMENTUM · OPT 1 INTRADAY TRAILING · NO DLL · $0 ACTIVATION",
      balance: 50000,
      target: 3000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 2000,
      ddType: "Intraday Trailing $2,000 (KÉO THEO CẢ LÃI ẢO! • Không Scaling)",
      ddTypeEn: "$2,000 Intraday Trailing (TRAILS UNREALIZED PROFIT! • No Scaling)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn • Master Payout: 40% Consistency (khuyên khóa +$1,100/d)",
      consistencyLabelEn: "Eval: None • Master Payout: 40% Consistency (recommended lock +$1,100/d)",
      newsRule: "Cho phép đánh tin, nhưng cẩn thận râu giật mạnh kéo sàn Intraday Trailing lên rồi quét SL!",
      newsRuleEn: "News allowed, but beware spikes dragging your Intraday Trailing floor upward!",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.35,
      safeRiskPct: 0.25,
      stdRiskPct: 0.35,
      aggRiskPct: 0.45,
      personalDailyPct: 1.0,
      dailyProfitCap: 0,
      recommendedProfitCap: 1100,
      defenseTriggerLoss: -750,
      finishTriggerProfit: 2250,
      maxMinis: 7,
      maxMicros: 70,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 15, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 8, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 10, micro: "MNQ" },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 5, micro: "MES" }
      ],
      roadmap: [
        { step: "Chiến thuật BẮT BUỘC cho Option 1: Chốt TP cứng, CẤM thả gồng thả rông!", detail: "Option 1 kéo sàn Drawdown theo cả LÃI ẢO (unrealized)! Nếu lệnh đang xanh +$800 mà bạn không chốt rồi giá quay về hòa vốn, bạn đã MẤT OAN $800 Drawdown! Luôn đặt TP cứng 1.5R–2R và kéo BE nhanh." },
        { step: "Đánh Scalping dứt khoát (5–6 MNQ / MGC · Risk $150–$175/lệnh)", detail: "Áp mã 5BAAG (-45% ≈ $78.65/tháng, $0 kích hoạt, KHÔNG DLL, KHÔNG Scaling). Dùng phong cách Scalper (BabyBump / Aurora 1st Break) ăn nhanh chốt gọn +$300 đến +$350/lệnh." },
        { step: "Tuyệt đối KHÔNG nhồi thêm lệnh khi đang có lãi ảo chưa chốt", detail: "Nhồi lệnh làm biên độ dao động equity phình to, đẩy sàn Intraday Trailing lên sát giá hiện tại và rất dễ bị râu quét cháy dù cả ngày vẫn đang xanh!" },
        { step: "Lên Master Opt 1: Khóa sàn ở $50,100 là an toàn tuyệt đối", detail: "Khi tích lũy đủ +$2,100 lãi thực, sàn Trailing dừng vĩnh viễn ở $50,100 — từ lúc này tài khoản trở nên cực kỳ dễ thở. Nhớ giữ Consistency 40% khi rút tiền." }
      ],
      roadmapEn: [
        { step: "Mandatory Option 1 Rule: Use Hard TPs — NEVER Let Winners Round-Trip!", detail: "Option 1 trails UNREALIZED profit! Letting a +$800 winner return to breakeven permanently burns $800 of drawdown. Always use hard 1.5R–2R targets." },
        { step: "Crisp Scalping Size (5–6 MNQ / MGC · $150–$175 Risk/Trade)", detail: "Code 5BAAG (-45% ≈ $78.65/mo, $0 activation, No DLL, No Scaling). Take crisp +$300–$350 scalps and bank realized equity." },
        { step: "Never Pyramid Heavily on Floating Profits", detail: "Adding contracts widens unrealized swings and drags your trailing floor right up behind price." },
        { step: "Master Opt 1: Lock the $50,100 Floor First", detail: "Once realized profit clears +$2,100, the trailing floor locks permanently at $50,100. Keep best day ≤ 40% for payouts." }
      ],
      rulesChecklist: [
        "Đã đặt sẵn Hard TP cố định (1.5R–2R) trước khi bấm lệnh — TUYỆT ĐỐI không để lệnh xanh mạnh quay về hòa vốn!",
        "Đã kiểm tra sàn Intraday Trailing thực tế trên Rithmic Trader Pro (không nhìn nhầm Balance!).",
        "Đặt Personal Stop -$500/ngày và đóng phẳng toàn bộ lệnh trước 3:50 PM CT.",
        "Hạn chế đánh đúng giây ra tin CPI/NFP dễ tạo râu kéo sàn Trailing lên rồi sập ngược."
      ],
      rulesChecklistEn: [
        "Hard 1.5R–2R TP placed immediately — NEVER let big unrealized winners round-trip to BE!",
        "Checked live Intraday Trailing threshold inside Rithmic Trader Pro (not just closed balance).",
        "Personal Daily Stop -$500 and flattening all positions by 3:50 PM CT.",
        "Avoiding exact CPI/NFP spike seconds that drag the trailing floor upward before reversing."
      ]
    },

    e2t_acc50k_live: {
      id: "e2t_acc50k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "💰 LIVE / LiveSim® — Earn2Trade 50K Access (Rút Nhanh & An Toàn 90/10)",
      shortName: "💰 Live 50K Access ★",
      badge: "FUNDED LIVESIM® · GỠ CONSISTENCY 40% · KHÓA SÀN $50,100 · CHIA 90/10",
      badgeEn: "FUNDED LIVESIM® · NO 40% RULE · $50,100 FLOOR LOCK · 90/10 SPLIT",
      balance: 50000,
      target: 2500,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 2000,
      ddType: "EOD $2,000 → Khóa vĩnh viễn tại $50,100 khi đạt $52,100 hoặc khi rút lần 1",
      ddTypeEn: "$2,000 EOD → Locks permanently at $50,100 at $52,100 or upon 1st payout",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 40% Consistency! Chỉ cần 5 ngày lãi ròng ≥ $150/ngày mỗi chu kỳ rút",
      consistencyLabelEn: "40% Consistency REMOVED! Only 5 winning days ≥ $150/day per payout",
      newsRule: "Được đánh tin tức • Không có Hard DLL (nhưng lỗ mở chạm sàn $48K/$50.1K vẫn rớt ngay!)",
      newsRuleEn: "News allowed • No Hard DLL (open loss hitting $48K/$50.1K floor still breaches!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 0,
      recommendedProfitCap: 900,
      defenseTriggerLoss: -700,
      finishTriggerProfit: 2000,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.25, micro: null }
      ],
      roadmap: [
        { step: "Ngày 1–2 (Xây đệm nhanh & Khóa sàn $50,100): Đẩy lãi lên +$2,000", detail: "Hết luật 40% Consistency rồi! Đi chuẩn $150–$200/lệnh (4–5 MNQ / MGC), săn 2 phiên đẹp mỗi phiên +$800 → +$1,000 để cán mốc $52,100 và KHÓA VĨNH VIỄN sàn Drawdown ở $50,100." },
        { step: "Ngày 3–5 (Hạ siêu nhỏ tích đủ 5 ngày ≥ $150): 1–2 Micros chốt +$170 nghỉ!", detail: "Khi đã có đệm ~$2,000, tuyệt đối KHÔNG đánh to nữa! Hạ ngay về 2 Micros (risk $50–$75/lệnh), mỗi ngày ăn đúng +$160 đến +$200 rồi KHÓA NỀN TẢNG để gom đủ 3 ngày qualifying cuối an toàn 100%." },
        { step: "Chốt rút Lần 1 (Thứ Sáu < 2PM CT): Yêu cầu $2,000 → Nhận $900 Net + Còn $1,500 đệm!", detail: "Tránh bẫy rút non ở $750 (chỉ còn $400 đệm rất dễ cháy!). Khi tài khoản đạt +$2,500 → gửi rút $2,000 → 50% thành gross ($1,000 × 90% = $900 net về túi Thứ Tư), 50% ở lại TK giúp bạn giữ nguyên ~$1,400–$1,500 buffer trên sàn $50,100!" },
        { step: "Vòng lặp ổn định mỗi 1–2 tuần (Chu kỳ 2+): Rút đều $700–$1,000 net", detail: "Nhờ còn sẵn $1,400+ buffer trên sàn khóa $50,100, bạn đánh $150/lệnh cực nhẹ đầu, lặp lại chu kỳ 5 ngày lãi ≥$150 (2 ngày ăn đệm + 3 ngày chốt nhẹ) để rút đều đặn hàng tuần mà không bao giờ cháy sàn!" }
      ],
      roadmapEn: [
        { step: "Days 1–2 (Build Cushion & Lock $50,100 Floor): Push to +$2,000", detail: "40% Consistency is GONE! Risk $150–$200/trade (4–5 MNQ/MGC), aim for 2 clean sessions (+$800–$1,000 each) to cross $52,100 and permanently lock your floor at $50,100." },
        { step: "Days 3–5 (Micro-Harvest Final 3 Winning Days ≥ $150): Lock +$170 & Stop!", detail: "With ~$2,000 cushion locked, drop to 2 Micros ($50–$75 risk), bank +$160–$200/day, and lock the platform immediately until all 5 qualifying days are logged." },
        { step: "1st Withdrawal (Fri < 2PM CT): Request $2,000 → $900 Net + $1,500 Buffer Left!", detail: "Avoid withdrawing too early at +$750 (leaves only $400 buffer!). At +$2,500, request $2,000 → 50% gross ($1,000 × 90% = $900 net paid Wednesday), leaving ~$1,400–$1,500 live cushion above $50,100!" },
        { step: "Repeatable Weekly/Bi-Weekly Cycle (Payout #2+)", detail: "With $1,400+ cushion safely above the locked $50,100 floor, risk $150/trade and repeat the 5-day cycle for steady, stress-free payouts." }
      ],
      rulesChecklist: [
        "Đang ở pha nào? Nếu đang ở Ngày 3–5 tích đủ 5 ngày ≥$150 → ĐÃ HẠ về 1–2 Micros (risk ≤ $75) chưa?",
        "ĐÃ KIỂM TRA tổng chu kỳ rút phải dương ròng và mỗi ngày qualifying đạt ≥ $150 SAU KHI TRỪ PHÍ hoa hồng!",
        "Không rút non khi buffer sau rút (Balance - Gross rút - $50,100) còn dưới $1,000 — luôn giữ đệm ≥ $1,200!",
        "Gửi yêu cầu rút trước 2:00 PM CT Thứ Sáu • Đóng phẳng trước 3:40 PM CT • KHÔNG dùng Trade Copier."
      ],
      rulesChecklistEn: [
        "Which phase am I in? If Days 3–5 harvesting ≥$150 days, have I dropped size to 1–2 Micros (≤$75 risk)?",
        "Verified each qualifying day is ≥ $150 NET AFTER COMMISSIONS and the overall cycle is net-positive.",
        "Never withdraw if remaining cushion (Balance - Gross Payout - $50,100) drops below $1,000!",
        "Submitting payout before Fri 2:00 PM CT • Flattening by 3:40 PM CT • Zero Trade Copiers."
      ]
    },

    e2t100k_live: {
      id: "e2t100k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "💰 LIVE / LiveSim® — Earn2Trade 100K TCP (Ăn Trọn 80/20 & Scale $150K)",
      shortName: "💰 Live 100K TCP ★",
      badge: "FUNDED TCP100 · GỠ CONSISTENCY 30% · RÚT ≥$3K ĂN 80/20 · TRẦN LIVESIM $6K",
      badgeEn: "FUNDED TCP100 · NO 30% RULE · ≥$3K FOR 80/20 SPLIT · $6K LIVESIM CAP",
      balance: 100000,
      target: 4500,
      targetStep2: 0,
      dailyLimit: 2200,
      maxLoss: 3500,
      ddType: "LiveSim: EOD $3,500 (khóa $100K) • Khi lên Live thật đổi sang Intraday Trailing!",
      ddTypeEn: "LiveSim: $3,500 EOD (locks at $100K) • True Live switches to Intraday Trailing!",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 30% Consistency! Cần 5 ngày lãi ≥ $200/ngày • BẮT BUỘC rút ≥ $3,000 mới ăn 80/20",
      consistencyLabelEn: "30% Consistency REMOVED! 5 days ≥ $200/day • MUST withdraw ≥ $3,000 for 80/20 split",
      newsRule: "Được đánh tin, nhưng trên TCP100 có Hard DLL $2,200 (tránh trượt giá tin mạnh!)",
      newsRuleEn: "News allowed, but respect the $2,200 Hard DLL (avoid severe news slippage!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.35,
      personalDailyPct: 0.8,
      dailyProfitCap: 0,
      recommendedProfitCap: 1600,
      defenseTriggerLoss: -1200,
      finishTriggerProfit: 3800,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Luật bất di bất dịch TCP100: TUYỆT ĐỐI không rút dưới $3,000!", detail: "Rút dưới $3,000 trên TCP100 bị chia 50/50 (mất oan 30% tiền!). Hãy gom lên +$4,500 rồi rút đúng $3,000 để ăn trọn 80/20 ($2,400 - $139 phí kích hoạt = $2,261 net về ví) mà vẫn còn nguyên $1,500 đệm!" },
        { step: "Chu kỳ 1 — Ngày 1–2 (Xây đệm +$3,600) & Ngày 3–5 (Hạ nhỏ tích đủ 5 ngày ≥$200)", detail: "Hết luật 30% Consistency! Ngày 1–2 đi $300/lệnh (7–8 MNQ/MGC), Self-DLL -$800/ngày, săn 2 phiên đẹp lên +$3,600 (khóa sàn $100K). Ngày 3–5 hạ ngay về 3–4 Micros chốt nhẹ +$250/ngày nghỉ để cán mốc +$4,500 an toàn!" },
        { step: "Chu kỳ 2 trên LiveSim®: Lấy nốt $3,000 (trọn trần $6,000 EOD) → Scale $150K", detail: "Từ đệm $1,500 còn lại, đánh $200–$250/lệnh lặp lại chu kỳ 5 ngày ≥$200 đẩy lãi thêm +$3,000 → rút trọn $3,000 lần 2 (+$2,400 net, tổng 2 lần trên LiveSim® = $4,661 net) rồi tự động nâng bậc lên $150K!" },
        { step: "Khi chuyển sang Live thật (Intraday Trailing): Đổi sang đánh TP cứng 1.5–2R!", detail: "Live thật đổi từ EOD sang Intraday Trailing + mất phí data CME hàng tháng. Khi lên Live, hạ risk về $200–$250/lệnh, đặt TP cứng không thả gồng lãi ảo để bảo vệ sàn Trailing tuyệt đối!" }
      ],
      roadmapEn: [
        { step: "TCP100 Iron Rule: NEVER Withdraw Below $3,000!", detail: "Withdrawing below $3,000 drops your split to 50/50! Build to +$4,500, withdraw $3,000 at 80/20 ($2,400 - $139 activation = $2,261 net) while keeping $1,500 cushion!" },
        { step: "Cycle 1 — Days 1–2 (+$3,600 Cushion) & Days 3–5 (Micro-Harvest ≥$200/day)", detail: "No 30% Consistency! Days 1–2 risk $300/trade (7–8 MNQ/MGC, Self-DLL -$800) to lock the $100K floor. Days 3–5 drop to 3–4 Micros banking +$250/day to finish at +$4,500 safely." },
        { step: "Cycle 2 on LiveSim®: Claim Final $3,000 of $6,000 EOD Cap → Scale to $150K", detail: "From your $1,500 cushion, risk $200–$250/trade across 5 days ≥$200 to withdraw the remaining $3,000 ($2,400 net; total $4,661 net on LiveSim EOD) and scale to $150K!" },
        { step: "True Live Phase (Intraday Trailing): Switch to Hard 1.5R–2R Targets!", detail: "Live brokerage switches to Intraday Trailing + monthly CME data fees. Risk $200–$250/trade and bank hard TPs — never let unrealized profits round-trip!" }
      ],
      rulesChecklist: [
        "Cài Auto-Lock Self-DLL -$800/ngày (chưa tới 40% Hard DLL -$2,200) để không bao giờ bị quét rớt LiveSim/Live!",
        "Đang ở Ngày 3–5 gom đủ 5 ngày ≥$200? ĐÃ HẠ về 3–4 Micros chốt +$230–$260 (đã trừ phí) rồi khóa máy chưa?",
        "ĐÃ KIỂM TRA số tiền rút ≥ $3,000 để ăn trọn 80/20 (KHÔNG rút dưới $3K bị chia 50/50) và còn đệm ≥ $1,500?",
        "Nếu đã chuyển sang Live thật: ĐÃ BẬT Hard TP cố định chống kéo sàn Intraday Trailing & đóng phẳng trước 3:40 PM CT!"
      ],
      rulesChecklistEn: [
        "Platform Auto-Lock Self-DLL -$800/day armed (under 40% of -$2,200 Hard DLL).",
        "If on Days 3–5 harvesting ≥$200 days: dropped size to 3–4 Micros and locking +$230–$260 net after commissions.",
        "Confirmed withdrawal amount ≥ $3,000 for 80/20 split (never <$3K at 50/50) with ≥$1,500 cushion left.",
        "If on True Live: hard TP placed to protect Intraday Trailing floor & flattening by 3:40 PM CT!"
      ]
    },

    bx_mom150_live: {
      id: "bx_mom150_live",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "💰 LIVE / Master — Bulenox Momentum $150K (Rút Same-Day & Copy 5 TK)",
      shortName: "💰 Live 150K Master ★",
      badge: "MASTER $150K · CONSISTENCY 35% · SAFETY RESERVE $4,600 · COPY 5 TK",
      badgeEn: "MASTER $150K · 35% CONSISTENCY · $4,600 SAFETY RESERVE · COPY 5 ACCTS",
      balance: 150000,
      target: 7100,
      targetStep2: 0,
      dailyLimit: 3300,
      maxLoss: 4500,
      ddType: "EOD $4,500 (Opt 2) / Intraday $4,500 (Opt 1) → Khóa sàn vĩnh viễn ở $150,100 khi vượt Safety Reserve $154,600",
      ddTypeEn: "$4,500 EOD (Opt 2) / Intraday (Opt 1) → Locks permanently at $150,100 once past $154,600 Safety Reserve",
      consistency: 0.35,
      consistencyLabel: "Momentum Master: 35% Consistency (ngày lãi lớn nhất ≤ 35% tổng lãi chu kỳ) • Tối thiểu 5 ngày lãi chuẩn",
      consistencyLabelEn: "Momentum Master: 35% Consistency (best day ≤ 35% of cycle profit) • Min 5 qualifying winning days",
      newsRule: "Được đánh tin tức bình thường • ĐƯỢC phép Copy Trade tối đa 5 TK Master $150K (Rithmic)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master $150K accounts (Rithmic)",
      resetClock: "Xử lý rút Same-Day • 100% cho $10K đầu (sau đó 90/10) • Đóng phẳng trước 3:59 PM CT",
      resetClockEn: "Same-Day payout processing • 100% of first $10K (90/10 after) • Flat by 3:59 PM CT",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.15,
      stdRiskPct: 0.25,
      aggRiskPct: 0.33,
      personalDailyPct: 0.75,
      dailyProfitCap: 2485,
      recommendedProfitCap: 1800,
      defenseTriggerLoss: -1800,
      finishTriggerProfit: 4600,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Pha 1 (Xây Safety Reserve $4,600 & Khóa sàn $150,100): Rải 3 phiên × +$1,600", detail: "Momentum Master áp dụng Consistency 35% cực chặt! Không đánh 1 phiên ăn +$3,000 kẻo bị đẩy trần rút. Đi $375/lệnh (9–10 MNQ / MGC), khóa lãi cứng ở +$1,600 đến +$1,800/ngày để cán mốc $154,600 an toàn." },
        { step: "Pha 2 (Hoàn tất 5 ngày lãi chuẩn & Đạt +$7,100 để rút trọn trần $2,500)", detail: "Tối thiểu rút là $1,000, trần 3 lần rút đầu là $2,500/lần và sau rút số dư BẮT BUỘC ≥ $154,600 (Safety Reserve). Gom đủ +$7,100 qua 5 phiên đều tay → rút trọn $2,500 (100% trong $10K đầu!) mà vẫn còn nguyên đệm $4,600." },
        { step: "Pha 3 (Từ lần rút thứ 4 trở đi): GỠ TRẦN RÚT & Giữ nhịp đều 90/10", detail: "Sau 3 đợt rút đầu (3 × $2,500 = $7,500 — vẫn trong hạn mức 100% của $10K đầu!), từ lần rút thứ 4 được gỡ trần $2,500. Duy trì risk $375/lệnh và Self-DLL -$1,125/ngày." },
        { step: "Pha 4 (Nhân bản dòng tiền Copy Trade 3–5 TK Master $150K)", detail: "Bulenox cho phép Copy Trade tối đa 5 TK Master cùng lúc trên Rithmic. Chỉ cần 3 TK Master $150K chạy đồng bộ: mỗi đợt rút = 3 × $2,500 = $7,500 (xử lý Same-Day) mà không phải gồng size lớn trên 1 tài khoản!" }
      ],
      roadmapEn: [
        { step: "Phase 1 (Build $4,600 Safety Reserve & Lock $150,100 Floor): 3 Sessions × +$1,600", detail: "Momentum Master enforces a strict 35% Consistency rule! Never overshoot in one day. Risk $375/trade (9–10 MNQ/MGC) and hard-lock daily profit at +$1,600–$1,800 to cross $154,600 cleanly." },
        { step: "Phase 2 (Log 5 Qualifying Days & Reach +$7,100 for Full $2,500 Cap)", detail: "Minimum withdrawal is $1,000, first 3 payouts cap at $2,500, and $154,600 Safety Reserve must remain after payout. Reaching +$7,100 lets you withdraw the full $2,500 (100% of first $10K!) with the $4,600 buffer intact." },
        { step: "Phase 3 (Payout #4+): Caps Lifted & Steady 90/10 Cashflow", detail: "After 3 capped payouts ($7,500 total, still inside your 100% first-$10K tier!), payout #4+ lifts the $2,500 cap. Keep $375/trade risk and -$1,125 personal daily stop." },
        { step: "Phase 4 (Scale via Rithmic Copy Trading up to 5 Master $150K Accounts)", detail: "Sync 3–5 Master $150K accounts on Rithmic: 3 accounts × $2,500 = $7,500 per Same-Day payout wave without over-leveraging any single account." }
      ],
      rulesChecklist: [
        "Đã kiểm tra ngày lãi lớn nhất trong chu kỳ ≤ 35% tổng lãi (khuyên khóa cứng +$1,800/ngày để không bao giờ vỡ 35%)!",
        "Số dư sau khi rút vẫn giữ nguyên trên Safety Reserve $154,600 (tối thiểu rút $1,000; trần 3 lần đầu $2,500).",
        "Cài Personal Stop -$1,125/ngày (chưa tới 35% Soft DLL -$3,300 của Opt 2) và đóng phẳng trước 3:50 PM CT.",
        "Nếu là Master Option 1 (Intraday Trailing): BẮT BUỘC chốt TP cứng 1.5–2R cho đến khi khóa hẳn sàn $150,100!"
      ],
      rulesChecklistEn: [
        "Verified best single day ≤ 35% of cycle profit (hard-lock at +$1,800/day to stay safely compliant).",
        "Post-withdrawal balance stays ≥ $154,600 Safety Reserve ($1,000 min; $2,500 cap on first 3 payouts).",
        "Personal Daily Stop -$1,125 armed (well inside -$3,300 Opt 2 Soft DLL) and flattening before 3:50 PM CT.",
        "If on Option 1 Intraday Trailing Master: strictly take hard 1.5R–2R TPs until the $150,100 floor is locked!"
      ]
    },

    bx_mom150_eod: {
      id: "bx_mom150_eod",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "Bulenox Momentum $150K (Option 2 EOD · $0 Kích hoạt)",
      shortName: "Momentum $150K · EOD",
      badge: "BULENOX MOMENTUM $150K · OPT 2 EOD · $0 KÍCH HOẠT · SOFT DLL $3,300",
      badgeEn: "BULENOX MOMENTUM $150K · OPT 2 EOD · $0 ACTIVATION · $3,300 SOFT DLL",
      balance: 150000,
      target: 9000,
      targetStep2: 0,
      dailyLimit: 3300,
      maxLoss: 4500,
      ddType: "EOD Drawdown $4,500 (cập nhật cuối ngày • Master khóa ở $150,100)",
      ddTypeEn: "$4,500 EOD Drawdown (updates at close • Master locks at $150,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn (hạn 30 ngày lịch) • Master Payout: 35% Consistency",
      consistencyLabelEn: "Eval: None (30 calendar days) • Master Payout: 35% Consistency",
      newsRule: "Cho phép đánh tin tức bình thường • ĐƯỢC phép Copy Trade tối đa 5 TK Master (Rithmic)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master accounts (Rithmic)",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.2,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 0,
      recommendedProfitCap: 3000,
      defenseTriggerLoss: -1800,
      finishTriggerProfit: 7000,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Lợi thế gói Momentum $150K Opt 2: Đóng 1 lần ($0 kích hoạt) & 30 ngày pass gọn", detail: "Không gia hạn tháng, $0 phí kích hoạt Master khi đỗ! Target $9,000 với EOD Drawdown $4,500 (tỷ lệ 2 : 1) và Soft DLL $3,300 chỉ khóa phiên chứ không làm cháy tài khoản." },
        { step: "Giữ Risk chuẩn 0.3% ($450/lệnh = 10–11 MNQ hoặc 11 MGC)", detail: "Với EOD $4,500, risk $450/lệnh cho bạn đúng 10 viên đạn liên tiếp. Cài Personal Stop -$1,350/ngày (chỉ bằng 41% Soft DLL -$3,300) để bảo vệ tâm lý tuyệt đối." },
        { step: "Lộ trình 3–4 phiên đỗ trong 30 ngày: +$2,500 đến +$3,000/ngày", detail: "Chỉ cần 10 lệnh thắng 2R (+$900/lệnh) rải đều 3–4 phiên đẹp. Khi chạm +$7,000 (còn $2,000 cuối), hạ ngay risk về $300/lệnh để về đích không áp lực." },
        { step: "Lên Master $150K ($0 kích hoạt): Đổi ngay sang kịch bản Live 150K Master", detail: "Sau khi pass, chuyển sang tab '💰 Live 150K Master ★' để kiểm soát Consistency 35%, xây Safety Reserve $4,600 và rút trần $2,500 Same-Day!" }
      ],
      roadmapEn: [
        { step: "Momentum $150K Opt 2 Edge: One-Time Fee ($0 Activation) & 30-Day Pass Window", detail: "No recurring monthly billing and $0 Master activation! $9,000 target vs $4,500 EOD Drawdown (2:1) plus $3,300 Soft DLL that only pauses the day." },
        { step: "Standard 0.3% Risk ($450/trade = 10–11 MNQ or 11 MGC)", detail: "Gives a clean 10-SL runway inside $4,500 EOD. Personal Daily Stop -$1,350 (41% of -$3,300 Soft DLL)." },
        { step: "3–4 Session Pass Plan: +$2,500 to +$3,000/day", detail: "Ten 2R wins (+$900 each) across 3–4 clean sessions. Drop risk to $300/trade once at +$7,000." },
        { step: "Funded Master $150K ($0 Activation): Switch to Live 150K Master Playbook", detail: "Once funded, follow '💰 Live 150K Master ★' for 35% Consistency, $4,600 Safety Reserve, and $2,500 Same-Day payouts." }
      ],
      rulesChecklist: [
        "Kiểm tra hạn mức 12 Minis / 120 Micros (Option 2) — ưu tiên đánh 10–12 Micros (MNQ/MGC) để cắt lệnh mượt.",
        "Cài Personal Stop -$1,350/ngày (tránh xa Soft DLL -$3,300) và đóng phẳng mọi lệnh trước 3:50 PM CT.",
        "Theo dõi đồng hồ 30 ngày lịch của gói Momentum (không để sát ngày 28–30 mới vội vã overtrade!).",
        "Nếu tổng âm chạm -$1,800 → cắt nửa risk xuống $225/lệnh cho đến khi hồi về hòa vốn."
      ],
      rulesChecklistEn: [
        "Verified 12 Minis / 120 Micros cap (Option 2) — sticking to 10–12 Micros for smooth scaling.",
        "Personal Daily Stop -$1,350 armed (well inside -$3,300 Soft DLL) and flattening before 3:50 PM CT.",
        "Tracking the 30-calendar-day Momentum window — never rushing trades in the final 3 days.",
        "If drawdown reaches -$1,800, auto-halve risk to $225/trade until back to breakeven."
      ]
    },

    bx_mom150_opt1: {
      id: "bx_mom150_opt1",
      firm: "bulenox",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Bulenox Momentum $150K (Option 1 Intraday Trailing · $0 Kích hoạt)",
      shortName: "Momentum $150K · Opt 1",
      badge: "BULENOX MOMENTUM $150K · OPT 1 INTRADAY · 15 MINIS · KHÔNG DLL",
      badgeEn: "BULENOX MOMENTUM $150K · OPT 1 INTRADAY · 15 MINIS · NO DLL",
      balance: 150000,
      target: 9000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 4500,
      ddType: "Intraday Trailing $4,500 (kéo theo đỉnh lãi ảo real-time • Master khóa ở $150,100)",
      ddTypeEn: "$4,500 Real-Time Intraday Trailing (tracks open equity highs • Master locks at $150,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn (30 ngày lịch) • Master Payout: 35% Consistency",
      consistencyLabelEn: "Eval: None (30 calendar days) • Master Payout: 35% Consistency",
      newsRule: "Cho phép đánh tin • CẢNH BÁO: Quét râu tin kéo đỉnh lãi ảo sẽ kéo sàn Intraday Trailing lên vĩnh viễn!",
      newsRuleEn: "News allowed • WARNING: News spikes raising open profit permanently pull up your Intraday Trailing floor!",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT (03:59 sáng VN Hè / 04:59 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT (03:59 AM ICT Summer / 04:59 Winter)",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.2,
      stdRiskPct: 0.25,
      aggRiskPct: 0.33,
      personalDailyPct: 0.75,
      dailyProfitCap: 0,
      recommendedProfitCap: 2500,
      defenseTriggerLoss: -1500,
      finishTriggerProfit: 7000,
      maxMinis: 15,
      maxMicros: 150,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 14, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 6, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3, micro: "MGC" }
      ],
      roadmap: [
        { step: "Kỷ luật sinh tử Option 1 ($150K): ĐẶT HARD TP 1.5R–2R, CẤM GỒNG LÃI ẢO!", detail: "Option 1 cho tới 15 Minis / 150 Micros và KHÔNG có DLL, nhưng Intraday Trailing $4,500 kéo theo lãi ảo real-time. Nếu lệnh xanh +$1,500 rồi quay về hòa vốn, bạn mất oan $1,500 sức chịu đựng mãi mãi!" },
        { step: "Hạ Risk xuống 0.25% ($375/lệnh = 9–10 MNQ / MGC) để giữ 12 viên đạn", detail: "Chốt dứt khoát tại +$600 đến +$750/lệnh (1.6R–2R) bằng Limit TP đặt sẵn ngay khi vào lệnh. Không kéo TP xa thêm khi giá đã chạy." },
        { step: "Khóa lãi +$2,500/ngày & Self-DLL -$1,125/ngày → Pass trong 4 phiên", detail: "4 phiên × +$2,250 = +$9,000 trong hạn 30 ngày lịch. Khi đạt +$7,000, hạ về $250/lệnh để chốt $2,000 cuối an toàn." },
        { step: "Lên Master Option 1: Giữ kỷ luật Hard TP cho tới khi vượt $154,600!", detail: "Trên Master, sàn Trailing chỉ khóa tại $150,100 sau khi equity vượt $154,600. Trước mốc đó, tuyệt đối không để lệnh lãi quay đầu!" }
      ],
      roadmapEn: [
        { step: "Option 1 Iron Rule ($150K): HARD 1.5R–2R TPs ONLY — NEVER Round-Trip Open Profit!", detail: "Option 1 offers 15 Minis / 150 Micros and No DLL, but Real-Time Intraday Trailing $4,500 rises with unrealized highs. Letting a +$1,500 winner return to BE permanently burns $1,500 of cushion!" },
        { step: "Trim Risk to 0.25% ($375/trade = 9–10 MNQ/MGC) for a 12-SL Runway", detail: "Attach hard Limit TPs (+$600 to +$750) at entry. Never move TPs farther away mid-trade." },
        { step: "Lock +$2,500/day & Self-DLL -$1,125/day → Clean 4-Session Pass", detail: "4 sessions × +$2,250 = +$9,000 inside the 30-day window. Drop to $250/trade once at +$7,000." },
        { step: "Option 1 Master: Keep Hard TPs Until Past $154,600 Safety Reserve!", detail: "The trailing floor locks at $150,100 only once equity clears $154,600 — keep hard TPs strictly armed until then." }
      ],
      rulesChecklist: [
        "ĐÃ ĐẶT SẴN Hard Limit TP (1.5R–2R) ngay khi khớp lệnh để chống kéo sàn Intraday Trailing $4,500!",
        "KHÔNG giữ lệnh qua tin đỏ cực mạnh (CPI/NFP/FOMC) vì râu quét lãi ảo rồi giật ngược sẽ đốt sàn ngay lập tức.",
        "Cài Self-DLL -$1,125/ngày và đóng phẳng mọi lệnh trước 3:50 PM CT.",
        "Nếu tổng âm chạm -$1,500 → hạ ngay risk xuống $200/lệnh cho tới khi hồi về dương."
      ],
      rulesChecklistEn: [
        "Hard Limit TP (1.5R–2R) pre-attached on entry to protect the $4,500 Intraday Trailing floor!",
        "Flat during Tier-1 news spikes (CPI/NFP/FOMC) to avoid unrealized wick traps.",
        "Personal Daily Stop -$1,125 armed and flattening before 3:50 PM CT.",
        "If drawdown reaches -$1,500, auto-cut risk to $200/trade until recovered."
      ]
    },

    e2t_acc150k_live: {
      id: "e2t_acc150k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "💰 LIVE / LiveSim® — Earn2Trade 150K Access (Khóa Sàn $150,100 & Rút 90/10)",
      shortName: "💰 Live 150K Access ★",
      badge: "FUNDED ACCESS $150K · GỠ CONSISTENCY 40% · KHÔNG DLL · CHIA 90/10",
      badgeEn: "FUNDED ACCESS $150K · NO 40% RULE · NO DLL · 90/10 SPLIT",
      balance: 150000,
      target: 5500,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 4500,
      ddType: "EOD $4,500 → Khóa vĩnh viễn tại $150,100 khi đạt $154,600 hoặc khi rút lần 1",
      ddTypeEn: "$4,500 EOD → Locks permanently at $150,100 at $154,600 or upon 1st payout",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 40% Consistency! Chỉ cần 5 ngày lãi ròng ≥ $250/ngày mỗi chu kỳ rút",
      consistencyLabelEn: "40% Consistency REMOVED! Only 5 winning days ≥ $250/day per payout cycle",
      newsRule: "Được đánh tin tức • Không có Hard DLL (nhưng lỗ mở chạm sàn $145.5K / $150.1K vẫn rớt ngay!)",
      newsRuleEn: "News allowed • No Hard DLL (open loss hitting $145.5K / $150.1K floor still breaches!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.8,
      dailyProfitCap: 0,
      recommendedProfitCap: 2200,
      defenseTriggerLoss: -1600,
      finishTriggerProfit: 4600,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.35, micro: null }
      ],
      roadmap: [
        { step: "Ngày 1–2 (Xây đệm nhanh & Khóa sàn $150,100): Đẩy lãi lên +$4,600", detail: "Consistency 40% đã GỠ BỎ hoàn toàn & không có Hard DLL! Đi chuẩn $450/lệnh (10–11 MNQ / MGC), săn 2 phiên đẹp mỗi phiên +$2,000 → +$2,300 để cán mốc $154,600 và KHÓA VĨNH VIỄN sàn ở $150,100." },
        { step: "Ngày 3–5 (Hạ siêu nhỏ tích đủ 5 ngày ≥ $250): 3–4 Micros chốt +$300 nghỉ!", detail: "Khi đã khóa sàn $150,100 với đệm ~$4,500, tuyệt đối KHÔNG đánh to nữa! Hạ ngay về 3–4 Micros (risk $150–$225/lệnh), mỗi ngày ăn đúng +$280–$320 (sau phí) rồi KHÓA NỀN TẢNG để hoàn tất 5 ngày qualifying." },
        { step: "Chốt rút Lần 1 (Thứ Sáu < 2PM CT): Yêu cầu $4,000 → Nhận $1,800 Net + Còn ~$3,400 đệm!", detail: "Khi tài khoản đạt +$5,500 → gửi rút $4,000 (theo cơ chế Access: 50% thành gross $2,000 × 90% = $1,800 net về túi Thứ Tư; 50% ở lại TK) giúp bạn giữ nguyên ~$3,400 buffer trên sàn khóa $150,100!" },
        { step: "Vòng lặp dòng tiền đều mỗi 1–2 tuần (Chu kỳ 2+): Rút đều $1,800–$2,700 net", detail: "Nhờ đệm $3,400+ trên sàn khóa $150,100, bạn đánh $350–$450/lệnh cực nhẹ đầu, lặp lại chu kỳ 5 ngày ≥$250 để rút tiền đều đặn mỗi tuần mà không lo cháy sàn!" }
      ],
      roadmapEn: [
        { step: "Days 1–2 (Build Cushion & Lock $150,100 Floor): Push to +$4,600", detail: "40% Consistency is GONE and there is No Hard DLL! Risk $450/trade (10–11 MNQ/MGC), aim for 2 clean sessions (+$2,000–$2,300 each) to cross $154,600 and permanently lock the $150,100 floor." },
        { step: "Days 3–5 (Micro-Harvest Final 3 Days ≥ $250): 3–4 Micros, Lock +$300 & Stop!", detail: "With ~$4,500 cushion locked, drop to 3–4 Micros ($150–$225 risk), bank +$280–$320 net after commissions, and lock the platform until all 5 qualifying days are complete." },
        { step: "1st Withdrawal (Fri < 2PM CT): Request $4,000 → $1,800 Net + ~$3,400 Buffer Left!", detail: "At +$5,500, request $4,000 → 50% gross ($2,000 × 90% = $1,800 net paid Wednesday) while keeping ~$3,400 live cushion above $150,100!" },
        { step: "Repeatable Weekly/Bi-Weekly Cycle (Payout #2+): $1,800–$2,700 Net/Cycle", detail: "With $3,400+ cushion safely above the locked $150,100 floor, risk $350–$450/trade and repeat the 5-day cycle smoothly." }
      ],
      rulesChecklist: [
        "Đang ở Ngày 3–5 gom đủ 5 ngày ≥$250? ĐÃ HẠ về 3–4 Micros (risk ≤ $225) và tính đủ phí hoa hồng chưa?",
        "Cài Auto-Lock Self-DLL -$1,200/ngày (chống cháy sàn EOD $4,500 vì Access không có Hard DLL chặn hộ).",
        "Không rút non khi đệm sau rút (Balance - Gross rút - $150,100) còn dưới $2,500 — luôn giữ đệm ≥ $3,000!",
        "Gửi yêu cầu rút trước 2:00 PM CT Thứ Sáu • Đóng phẳng trước 3:40 PM CT • CẤM TUYỆT ĐỐI Trade Copier."
      ],
      rulesChecklistEn: [
        "If on Days 3–5 harvesting ≥$250 days: dropped to 3–4 Micros (≤$225 risk) and verified net after commissions.",
        "Platform Self-DLL -$1,200/day armed (protects $4,500 EOD since Access has no Hard DLL).",
        "Never withdraw if remaining cushion above $150,100 drops below $2,500 — keep ≥ $3,000 buffer!",
        "Submit payout before Fri 2:00 PM CT • Flatten by 3:40 PM CT • ZERO Trade Copiers."
      ]
    },

    e2t150k_live: {
      id: "e2t150k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "💰 LIVE / LiveSim® — Earn2Trade 150K (Gauntlet Mini / Scale TCP150 · 80/20)",
      shortName: "💰 Live 150K GM/TCP ★",
      badge: "FUNDED $150K GM/TCP · GỠ CONSISTENCY 30% · RÚT ≥$3K ĂN 80/20 · DLL $3,300",
      badgeEn: "FUNDED $150K GM/TCP · NO 30% RULE · ≥$3K FOR 80/20 SPLIT · $3,300 DLL",
      balance: 150000,
      target: 6500,
      targetStep2: 0,
      dailyLimit: 3300,
      maxLoss: 4500,
      ddType: "LiveSim: EOD $4,500 (khóa $150K) • Khi lên Live thật đổi sang Intraday Trailing $4,500!",
      ddTypeEn: "LiveSim: $4,500 EOD (locks at $150K) • True Live switches to $4,500 Intraday Trailing!",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 30% Consistency! Cần 5 ngày lãi ≥ $250/ngày • BẮT BUỘC rút ≥ $3,000 để ăn trọn 80/20",
      consistencyLabelEn: "30% Consistency REMOVED! 5 days ≥ $250/day • MUST withdraw ≥ $3,000 for 80/20 split",
      newsRule: "Được đánh tin, nhưng $150K GM/TCP có Hard DLL $3,300 (tránh trượt giá tin mạnh!)",
      newsRuleEn: "News allowed, but respect the $3,300 Hard DLL (avoid severe news slippage!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.15,
      stdRiskPct: 0.25,
      aggRiskPct: 0.35,
      personalDailyPct: 0.75,
      dailyProfitCap: 0,
      recommendedProfitCap: 2200,
      defenseTriggerLoss: -1600,
      finishTriggerProfit: 5000,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Luật vàng $150K GM/TCP: TUYỆT ĐỐI không rút dưới $3,000!", detail: "Rút dưới $3,000 bị chia 50/50 (mất oan 30%!). Hãy gom lên +$6,500 rồi rút $4,500 ăn trọn 80/20 ($3,600 - $139 phí kích hoạt lần đầu = $3,461 net về ví Thứ Tư) mà vẫn còn nguyên $2,000 đệm!" },
        { step: "Ngày 1–2 (Xây đệm +$4,600 khóa sàn $150K) & Ngày 3–5 (Hạ nhỏ gom 5 ngày ≥$250)", detail: "Hết luật 30% Consistency! Ngày 1–2 đi $375/lệnh (9–10 MNQ/MGC), Self-DLL -$1,125/ngày để đẩy nhanh lên +$4,600. Ngày 3–5 hạ ngay về 3–4 Micros chốt nhẹ +$300/ngày nghỉ để cán mốc +$6,500 an toàn." },
        { step: "Chủ động tách rõ LiveSim® (EOD) vs Live thật (Intraday Trailing)", detail: "Trên LiveSim® vẫn dùng EOD $4,500 cực thoáng. Nhưng ngay khi chuyển sang Live thật (brokerage live, có phí data CME hàng tháng), sàn chuyển sang Intraday Trailing $4,500!" },
        { step: "Kỷ luật trên Live thật $150K: Đặt Hard TP 1.5R–2R & CẤM gồng ngược!", detail: "Khi đã lên Live thật $150K (hoặc scale tiếp lên $200K–$400K TCP), hạ risk còn $300–$375/lệnh, đặt Limit TP cứng ngay khi vào lệnh để bảo vệ sàn Intraday Trailing tuyệt đối." }
      ],
      roadmapEn: [
        { step: "Iron Rule $150K GM/TCP: NEVER Withdraw Below $3,000!", detail: "Withdrawing under $3,000 drops your split to 50/50! Build to +$6,500, withdraw $4,500 at 80/20 ($3,600 - $139 first-time fee = $3,461 net paid Wednesday) while keeping $2,000 cushion!" },
        { step: "Days 1–2 (+$4,600 Floor Lock) & Days 3–5 (Micro-Harvest ≥$250/day)", detail: "No 30% Consistency! Days 1–2 risk $375/trade (9–10 MNQ/MGC, Self-DLL -$1,125) to lock the $150K floor. Days 3–5 drop to 3–4 Micros banking +$300/day to finish at +$6,500." },
        { step: "Respect the Shift: LiveSim® (EOD) vs True Live (Intraday Trailing)", detail: "LiveSim® uses $4,500 EOD, whereas True Live brokerage switches to $4,500 Intraday Trailing + monthly CME data fees." },
        { step: "True Live $150K Discipline: Hard 1.5R–2R TPs Only!", detail: "On True Live $150K (or scaling toward $200K–$400K TCP), risk $300–$375/trade and bank hard Limit TPs — never let open profits round-trip!" }
      ],
      rulesChecklist: [
        "Cài Auto-Lock Self-DLL -$1,125/ngày (chỉ bằng 34% Hard DLL -$3,300) để không bao giờ bị quét rớt LiveSim/Live!",
        "Đang ở Ngày 3–5 gom đủ 5 ngày ≥$250? ĐÃ HẠ về 3–4 Micros chốt +$280–$320 (sau phí) rồi khóa máy chưa?",
        "ĐÃ KIỂM TRA số tiền rút ≥ $3,000 để ăn trọn 80/20 và giữ lại đệm ≥ $2,000 trên sàn khóa $150K?",
        "Nếu đã chuyển sang Live thật: ĐÃ BẬT Hard TP cố định chống kéo sàn Intraday Trailing & đóng phẳng trước 3:40 PM CT!"
      ],
      rulesChecklistEn: [
        "Platform Auto-Lock Self-DLL -$1,125/day armed (34% of -$3,300 Hard DLL).",
        "If on Days 3–5 harvesting ≥$250 days: dropped to 3–4 Micros and locking +$280–$320 net after commissions.",
        "Confirmed withdrawal ≥ $3,000 for 80/20 split with ≥ $2,000 cushion left above $150K.",
        "If on True Live: hard TP placed to protect Intraday Trailing floor & flattening by 3:40 PM CT!"
      ]
    },

    e2t_acc150k: {
      id: "e2t_acc150k",
      firm: "earn2trade",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "Earn2Trade Access $150K (Trả 1 lần · 60 ngày · $0 Kích hoạt)",
      shortName: "E2T Access $150K",
      badge: "CME FUTURES · KHÔNG DLL · CONSISTENCY 40% VÒNG THI · $0 KÍCH HOẠT",
      badgeEn: "CME FUTURES · NO DLL · 40% EVAL CONSISTENCY · $0 ACTIVATION",
      balance: 150000,
      target: 9000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 4500,
      ddType: "EOD Trailing $4,500 (LiveSim khóa sàn ở $150,100)",
      ddTypeEn: "$4,500 EOD Trailing (LiveSim locks floor at $150,100)",
      consistency: 0.4,
      consistencyLabel: "CÓ tính 40% ở vòng thi (1 ngày ≤ $3,600 → ≥ 3 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "40% Eval only (Max day ≤ $3,600 → ≥ 3 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức bình thường • Tận dụng lợi thế KHÔNG bị Hard Daily Loss Limit!",
      newsRuleEn: "News allowed • Benefit from NO Hard Daily Loss Limit (only EOD Drawdown applies)!",
      resetClock: "Đóng phẳng lệnh trước 3:50 PM CT (03:50 sáng VN Hè / 04:50 Đông) • Tối thiểu 1 lệnh/tuần",
      resetClockEn: "Flat by 3:50 PM CT (03:50 AM ICT Summer / 04:50 Winter) • Min 1 trade/week",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.2,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 3600,
      recommendedProfitCap: 3000,
      defenseTriggerLoss: -1800,
      finishTriggerProfit: 7000,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" },
        { id: "MCL", label: "MCL — Micro Crude Oil ($100/pt • $1/tick)", ptVal: 100, defaultSl: 0.35, micro: null }
      ],
      roadmap: [
        { step: "Công thức vàng 3 ngày pass Access $150K: 3 × +$3,000 = +$9,000", detail: "Access $150K áp dụng Consistency 40% ở vòng thi (trần 1 ngày = $3,600). Cài Auto-Lock chốt lời cứng ở +$3,000/ngày (33.3% target) — chỉ cần 3 phiên thắng đẹp là đỗ gọn trong hạn 60 ngày mà không bị đẩy target!" },
        { step: "Không có Hard DLL nhưng BẮT BUỘC cài Self-DLL -$1,350/ngày", detail: "EOD Drawdown $4,500 (tỷ lệ 2.0x) và lỗ mở intraday chạm sàn $4,500 vẫn làm rớt ngay. Cài Self-DLL -$1,350/ngày giúp bạn luôn giữ được ≥3 ngày sai liên tiếp vẫn còn nguyên cơ hội." },
        { step: "Đi Micros chuẩn 0.3% ($450/lệnh = 10–11 MNQ hoặc 11 MGC)", detail: "Risk $450/lệnh cho bạn đúng 10 viên đạn trước sàn $4,500. Săn 2 lệnh thắng 3R (+$1,350/lệnh) là tiệm cận mốc khóa lãi +$3,000 nghỉ luôn!" },
        { step: "Lên Access LiveSim® $150K ($0 kích hoạt): Khóa sàn $150,100 & Rút 90/10", detail: "Đỗ xong chuyển ngay sang tab '💰 Live 150K Access ★': Consistency 40% được GỠ BỎ hoàn toàn, 5 ngày ≥$250 là rút 90/10!" }
      ],
      roadmapEn: [
        { step: "Golden 3-Day Pass Formula for Access $150K: 3 × +$3,000 = +$9,000", detail: "Access enforces 40% Consistency in Eval ($3,600 max single day). Hard-lock daily profit at +$3,000 (33.3%) — 3 clean sessions pass within 60 days without expanding the target." },
        { step: "No Hard DLL, Still Enforce Personal Self-DLL -$1,350/day", detail: "Access $150K EOD Drawdown is $4,500 (intraday open losses touching the floor still breach). A -$1,350 personal lock preserves a 3+ bad-day buffer." },
        { step: "Scale with Micros at 0.3% ($450/trade = 10–11 MNQ or 11 MGC)", detail: "Gives a clean 10-SL runway inside $4,500 EOD. Two clean 3R trades approach the +$3,000 daily lock." },
        { step: "Access LiveSim® $150K ($0 Activation): Switch to Live 150K Access Playbook", detail: "40% Consistency disappears once funded. Log 5 winning days ≥$250/day and request 90/10 payouts." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock nền tảng: Self-DLL -$1,350/ngày (bảo vệ EOD $4,500) & Khóa lãi +$3,000/ngày (dưới trần 40% = $3,600).",
        "Đã đặt tối thiểu 1 lệnh trong tuần này để tránh bị khóa tài khoản Access do Inactivity Rule.",
        "Đóng phẳng mọi lệnh trước 3:40 PM CT và KHÔNG dùng Trade Copier (Earn2Trade cấm tuyệt đối).",
        "Nhớ: Lỗ ảo (unrealized) trong phiên chạm sàn EOD $4,500 vẫn làm rớt ngay — luôn đặt Hard SL!"
      ],
      rulesChecklistEn: [
        "Platform Auto-Locks armed: Self-DLL -$1,350/day (protects $4,500 EOD) & Profit Lock +$3,000/day (under $3,600 40% cap).",
        "Placed at least 1 trade this week to satisfy the Access weekly activity rule.",
        "Flattening all positions by 3:40 PM CT and executing manually (zero Trade Copiers).",
        "Remember: Intraday unrealized drawdown touching the $4,500 EOD floor still breaches immediately!"
      ]
    },

    e2t150k: {
      id: "e2t150k",
      firm: "earn2trade",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Earn2Trade $150K Gauntlet Mini (30% Consistency · DLL $3,300)",
      shortName: "E2T $150K GM",
      badge: "CME FUTURES · GAUNTLET MINI $150K · CONSISTENCY 30% · HARD DLL $3,300",
      badgeEn: "CME FUTURES · GAUNTLET MINI $150K · 30% CONSISTENCY · $3,300 HARD DLL",
      balance: 150000,
      target: 9000,
      targetStep2: 0,
      dailyLimit: 3300,
      maxLoss: 4500,
      ddType: "EOD Trailing $4,500 (khóa sàn ở $150,000 khi lên LiveSim)",
      ddTypeEn: "$4,500 EOD Trailing (locks floor at $150,000 on LiveSim)",
      consistency: 0.3,
      consistencyLabel: "30% ở vòng thi (1 ngày ≤ $2,700 → tối thiểu 4 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "30% Eval only (Max day ≤ $2,700 → min 4 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức bình thường • Cẩn thận trượt giá chạm Hard DLL $3,300!",
      newsRuleEn: "News allowed • Respect the $3,300 Hard Daily Loss Limit during spikes!",
      resetClock: "Đóng phẳng lệnh & hủy lệnh chờ trước 3:50 PM CT (03:50 sáng VN Hè / 04:50 Đông)",
      resetClockEn: "Flat all positions & cancel orders by 3:50 PM CT (03:50 AM ICT Summer / 04:50 Winter)",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.2,
      stdRiskPct: 0.25,
      aggRiskPct: 0.35,
      personalDailyPct: 0.75,
      dailyProfitCap: 2700,
      recommendedProfitCap: 2250,
      defenseTriggerLoss: -1600,
      finishTriggerProfit: 7000,
      maxMinis: 12,
      maxMicros: 120,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Công thức 4 ngày chuẩn Consistency 30%: 4 × +$2,250 = +$9,000", detail: "Trần cứng 30% của $9,000 là $2,700/ngày. Hãy cài Auto-Lock chốt lời cứng ở +$2,250/ngày (25% target) để trừ hao phí & trượt giá, hoàn tất vòng thi trong đúng 4 phiên đẹp!" },
        { step: "Kiểm soát Hard DLL -$3,300 bằng Self-DLL -$1,125/ngày", detail: "Đi chuẩn 0.25% ($375/lệnh = 9–10 MNQ / MGC) giúp bạn có tới 12 viên đạn trong EOD $4,500 và dừng lỗ ngày ở -$1,125 (chưa tới 35% Hard DLL)." },
        { step: "Giai đoạn về đích (+$7,000 → +$9,000): Hạ risk về $250/lệnh", detail: "Khi đã gom được +$7,000, hạ ngay khối lượng về 6–7 Micros để chốt $2,000 cuối êm ái, tránh phạm lỗi ngày cuối." },
        { step: "Lên LiveSim® $150K ($139 trừ từ lần rút đầu): Rút ≥$3,000 ăn trọn 80/20", detail: "Chuyển sang tab '💰 Live 150K GM/TCP ★': Consistency 30% được GỠ BỎ, tích 5 ngày ≥$250 và chỉ rút từ $3,000 trở lên để ăn trọn 80/20!" }
      ],
      roadmapEn: [
        { step: "4-Day 30% Consistency Formula: 4 × +$2,250 = +$9,000", detail: "Hard 30% daily cap is $2,700. Lock daily profit at +$2,250 (25% target) to leave slippage/commission buffer and pass in 4 clean sessions." },
        { step: "Protect the -$3,300 Hard DLL with Personal Stop -$1,125/day", detail: "Risking 0.25% ($375/trade = 9–10 MNQ/MGC) gives 12 SLs of runway inside $4,500 EOD." },
        { step: "Finish Line (+$7,000 → +$9,000): Drop Risk to $250/trade", detail: "Once at +$7,000, size down to 6–7 Micros to lock the final $2,000 stress-free." },
        { step: "Funded LiveSim® $150K ($139 Deducted from 1st Payout): Withdraw ≥$3,000 for 80/20", detail: "Switch to '💰 Live 150K GM/TCP ★': 30% Consistency is removed, log 5 days ≥$250, and withdraw ≥$3,000 for full 80/20 split." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock: Self-DLL -$1,125/ngày (xa Hard DLL -$3,300) & Khóa lãi +$2,250/ngày (an toàn dưới trần 30% = $2,700).",
        "Đóng phẳng mọi lệnh trước 3:40 PM CT (03:40 sáng VN Hè / 04:40 Đông) và CẤM Trade Copier.",
        "Giới hạn cố định 12 Minis / 120 Micros — ưu tiên đánh 9–10 Micros.",
        "Đã trừ phí hoa hồng (~$4.50/Mini, ~$1.30/Micro) để lãi ròng ngày luôn dưới $2,700."
      ],
      rulesChecklistEn: [
        "Auto-Locks armed: Self-DLL -$1,125/day (inside -$3,300 Hard DLL) & Profit Lock +$2,250/day (under $2,700 30% cap).",
        "Flattening by 3:40 PM CT and executing manually (zero Trade Copiers).",
        "System cap 12 Minis / 120 Micros — sticking to 9–10 Micros.",
        "Factored in commissions so net realized day stays safely under $2,700."
      ]
    },

    bx_mom100_live: {
      id: "bx_mom100_live",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "💰 LIVE / Master — Bulenox Momentum $100K (Rút Same-Day & Copy 5 TK)",
      shortName: "💰 Live 100K Master ★",
      badge: "MASTER $100K · CONSISTENCY 35% · SAFETY RESERVE $3,100 · COPY 5 TK",
      badgeEn: "MASTER $100K · 35% CONSISTENCY · $3,100 SAFETY RESERVE · COPY 5 ACCTS",
      balance: 100000,
      target: 4850,
      targetStep2: 0,
      dailyLimit: 2500,
      maxLoss: 3000,
      ddType: "EOD $3,000 (Opt 2) / Intraday $3,000 (Opt 1) → Khóa sàn vĩnh viễn ở $100,100 khi vượt $103,100",
      ddTypeEn: "$3,000 EOD (Opt 2) / Intraday (Opt 1) → Locks permanently at $100,100 once past $103,100",
      consistency: 0.35,
      consistencyLabel: "Momentum Master: 35% Consistency (ngày lãi lớn nhất ≤ 35% tổng lãi chu kỳ) • Tối thiểu 5 ngày lãi chuẩn",
      consistencyLabelEn: "Momentum Master: 35% Consistency (best day ≤ 35% of cycle profit) • Min 5 qualifying winning days",
      newsRule: "Được đánh tin tức bình thường • ĐƯỢC phép Copy Trade tối đa 5 TK Master $100K (Rithmic)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master $100K accounts (Rithmic)",
      resetClock: "Xử lý rút Same-Day • 100% cho $10K đầu (sau đó 90/10) • Đóng phẳng trước 3:59 PM CT",
      resetClockEn: "Same-Day payout processing • 100% of first $10K (90/10 after) • Flat by 3:59 PM CT",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.15,
      stdRiskPct: 0.25,
      aggRiskPct: 0.35,
      personalDailyPct: 0.75,
      dailyProfitCap: 1695,
      recommendedProfitCap: 1300,
      defenseTriggerLoss: -1200,
      finishTriggerProfit: 3100,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "ES", label: "ES — E-mini S&P 500 ($50/pt • $12.50/tick)", ptVal: 50, defaultSl: 7, micro: "MES" },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Pha 1 (Xây Safety Reserve $3,100 & Khóa sàn $100,100): Rải 3 phiên × +$1,100", detail: "Đi chuẩn 0.25% ($250/lệnh = 6–7 MNQ / MGC), khóa lãi cứng ở +$1,100 đến +$1,300/ngày để không vỡ Consistency 35% và cán mốc $103,100 an toàn." },
        { step: "Pha 2 (Đủ 5 ngày lãi & Đạt +$4,850 để rút trọn trần $1,750)", detail: "Trần 3 lần rút đầu của Master $100K là $1,750/lần và sau rút số dư giữ ≥ $103,100. Đẩy lên +$4,850 → rút trọn $1,750 (100% trong $10K đầu!) vẫn còn nguyên đệm $3,100." },
        { step: "Pha 3 (Từ lần rút thứ 4): GỠ TRẦN $1,750 & Lặp nhịp 90/10", detail: "Sau 3 đợt đầu ($5,250, vẫn hưởng 100%), từ lần thứ 4 gỡ trần rút! Giữ risk $250/lệnh và Self-DLL -$750/ngày." },
        { step: "Pha 4 (Copy Trade 3–5 TK Master $100K trên Rithmic)", detail: "3 TK Master $100K × $1,750 = $5,250/đợt rút (Same-Day), 5 TK = $8,750/đợt mà không cần nhồi size." }
      ],
      roadmapEn: [
        { step: "Phase 1 (Build $3,100 Safety Reserve & Lock $100,100): 3 Sessions × +$1,100", detail: "Risk 0.25% ($250/trade = 6–7 MNQ/MGC), hard-lock daily profit at +$1,100–$1,300 to stay safely under 35% Consistency." },
        { step: "Phase 2 (5 Qualifying Days & +$4,850 for Full $1,750 Cap)", detail: "First 3 payouts cap at $1,750 while keeping $103,100 Safety Reserve intact. Reach +$4,850 to claim full $1,750 (100% of first $10K!)." },
        { step: "Phase 3 (Payout #4+): Caps Lifted & Steady 90/10 Cashflow", detail: "Payout #4+ removes the $1,750 cap. Maintain $250/trade risk and -$750 personal daily stop." },
        { step: "Phase 4 (Copy Trade 3–5 Master $100K Accounts on Rithmic)", detail: "3 accounts × $1,750 = $5,250/wave (Same-Day) without over-leveraging one account." }
      ],
      rulesChecklist: [
        "Kiểm tra ngày lãi lớn nhất ≤ 35% tổng lãi chu kỳ (khóa cứng +$1,300/ngày).",
        "Số dư sau rút vẫn ≥ $103,100 Safety Reserve (trần 3 lần đầu $1,750; từ lần 4 gỡ trần).",
        "Cài Self-DLL -$750/ngày (chưa tới 30% Soft DLL -$2,500) và đóng phẳng trước 3:50 PM CT.",
        "Nếu là Master Option 1 (Intraday Trailing): chốt TP cứng 1.5–2R cho đến khi vượt $103,100!"
      ],
      rulesChecklistEn: [
        "Best single day ≤ 35% of cycle profit (hard-lock +$1,300/day).",
        "Post-withdrawal balance stays ≥ $103,100 Safety Reserve ($1,750 cap on first 3 payouts).",
        "Personal Daily Stop -$750 armed (inside -$2,500 Soft DLL) and flattening before 3:50 PM CT.",
        "If Option 1 Master: strictly take hard 1.5R–2R TPs until past $103,100!"
      ]
    },

    bx_mom50_live: {
      id: "bx_mom50_live",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "💰 LIVE / Master — Bulenox Momentum $50K (100% $10K Đầu · Copy 5 TK)",
      shortName: "💰 Live 50K Master ★",
      badge: "MASTER $50K · CONSISTENCY 35% · SAFETY RESERVE $2,600 · COPY 5 TK",
      badgeEn: "MASTER $50K · 35% CONSISTENCY · $2,600 SAFETY RESERVE · COPY 5 ACCTS",
      balance: 50000,
      target: 4100,
      targetStep2: 0,
      dailyLimit: 1200,
      maxLoss: 2000,
      ddType: "EOD $2,000 (Opt 2) / Intraday $2,000 (Opt 1) → Khóa sàn vĩnh viễn ở $50,100 khi vượt $52,600",
      ddTypeEn: "$2,000 EOD (Opt 2) / Intraday (Opt 1) → Locks permanently at $50,100 once past $52,600",
      consistency: 0.35,
      consistencyLabel: "Momentum Master: 35% Consistency (ngày lãi lớn nhất ≤ 35% tổng lãi chu kỳ) • Đạt $53K mở cổng rút",
      consistencyLabelEn: "Momentum Master: 35% Consistency (best day ≤ 35% of cycle profit) • $53K opens payout gate",
      newsRule: "Được đánh tin tức bình thường • ĐƯỢC phép Copy Trade tối đa 5 TK Master $50K (Rithmic)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master $50K accounts (Rithmic)",
      resetClock: "Xử lý rút Same-Day • 100% cho $10K đầu (sau đó 90/10) • Đóng phẳng trước 3:59 PM CT",
      resetClockEn: "Same-Day payout processing • 100% of first $10K (90/10 after) • Flat by 3:59 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 1435,
      recommendedProfitCap: 1100,
      defenseTriggerLoss: -800,
      finishTriggerProfit: 3000,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 10, micro: "MNQ" }
      ],
      roadmap: [
        { step: "Pha 1 (Vượt $52,600 khóa sàn $50,100 & Chạm $53,000 mở cổng rút): 3 phiên × +$1,000", detail: "Đi chuẩn 0.3% ($150/lệnh = 4–5 MNQ / MGC), khóa lãi +$1,000 đến +$1,100/ngày để không vỡ Consistency 35%." },
        { step: "Pha 2 (Đẩy đệm lên +$3,500 đến +$4,100 trước khi rút Đợt 1 $1,500)", detail: "Rút Đợt 1 tối đa $1,500 (100% về túi!). Giữ lại ít nhất $1,900–$2,600 buffer trên sàn khóa $50,100 để đánh cực nhẹ đầu ở Đợt 2." },
        { step: "Pha 3 (Lộ trình trần rút tăng dần): Đợt 1 $1.5K → Đợt 2 $2K → Đợt 3 $2.5K → Đợt 4+ $3K+", detail: "Cả 3–4 đợt đầu đều nằm gọn trong hạn mức 100% cho $10K đầu tiên, xử lý rút Same-Day cực nhanh!" },
        { step: "Pha 4 (Copy Trade 3–5 TK Master $50K trên Rithmic)", detail: "5 TK Master $50K chạy đồng bộ: Đợt 1 = $7,500, Đợt 2 = $10,000, Đợt 3 = $12,500 — dùng Simulator bên dưới để tính chính xác từng đợt!" }
      ],
      roadmapEn: [
        { step: "Phase 1 (Clear $52,600 Floor Lock & $53,000 Payout Gate): 3 Sessions × +$1,000", detail: "Risk 0.3% ($150/trade = 4–5 MNQ/MGC), lock daily profit at +$1,000–$1,100 under 35% Consistency." },
        { step: "Phase 2 (Build to +$3,500–$4,100 Before 1st $1,500 Payout)", detail: "1st payout caps at $1,500 (100% yours!) while preserving $1,900–$2,600 cushion above $50,100." },
        { step: "Phase 3 (Scaling Caps): Wave 1 $1.5K → Wave 2 $2K → Wave 3 $2.5K → Wave 4+ $3K+", detail: "Early waves sit inside your 100% first-$10K tier with Same-Day processing!" },
        { step: "Phase 4 (Copy Trade 3–5 Master $50K Accounts on Rithmic)", detail: "5 synced Master $50K accounts = $7,500–$12,500 per wave — test exact numbers in the Simulator below!" }
      ],
      rulesChecklist: [
        "Ngày lãi lớn nhất ≤ 35% tổng lãi chu kỳ (khóa cứng +$1,100/ngày).",
        "Đạt tối thiểu $53,000 (+$3,000) mới mở cổng rút và giữ đệm ≥ $1,800 sau rút trên sàn $50,100.",
        "Cài Self-DLL -$450/ngày (chưa tới 40% Soft DLL -$1,200) và đóng phẳng trước 3:50 PM CT.",
        "Nếu là Master Option 1 (Intraday): chốt Hard TP 1.5–2R cho tới khi vượt $52,600!"
      ],
      rulesChecklistEn: [
        "Best day ≤ 35% of cycle profit (hard-lock +$1,100/day).",
        "Crossed $53,000 payout gate and keeping ≥ $1,800 post-payout buffer above $50,100.",
        "Personal Daily Stop -$450 armed (inside -$1,200 Soft DLL) and flattening before 3:50 PM CT.",
        "If Option 1 Master: take hard 1.5R–2R TPs until past $52,600!"
      ]
    },

    bx_mom25_live: {
      id: "bx_mom25_live",
      firm: "bulenox",
      market: "futures",
      accent: "#38D5E7",
      tagClass: "tag-cyan",
      name: "💰 LIVE / Master — Bulenox Momentum $25K (Luyện Tay & Copy 5 TK)",
      shortName: "💰 Live 25K Master",
      badge: "MASTER $25K · CONSISTENCY 35% · SAFETY RESERVE $1,600 · COPY 5 TK",
      badgeEn: "MASTER $25K · 35% CONSISTENCY · $1,600 SAFETY RESERVE · COPY 5 ACCTS",
      balance: 25000,
      target: 2600,
      targetStep2: 0,
      dailyLimit: 600,
      maxLoss: 1000,
      ddType: "EOD $1,000 (Opt 2) → Khóa sàn vĩnh viễn ở $25,100 khi vượt Safety Reserve $26,600",
      ddTypeEn: "$1,000 EOD (Opt 2) → Locks permanently at $25,100 once past $26,600 Safety Reserve",
      consistency: 0.35,
      consistencyLabel: "Momentum Master: 35% Consistency (ngày lãi lớn nhất ≤ 35% tổng lãi) • Tối thiểu rút $1,000",
      consistencyLabelEn: "Momentum Master: 35% Consistency (best day ≤ 35% total profit) • $1,000 min payout",
      newsRule: "Được đánh tin tức • ĐƯỢC phép Copy Trade tối đa 5 TK Master $25K (Rithmic)",
      newsRuleEn: "News allowed • Copy Trading ALLOWED across up to 5 Master $25K accounts (Rithmic)",
      resetClock: "Xử lý rút Same-Day • 100% cho $10K đầu • Đóng phẳng trước 3:59 PM CT",
      resetClockEn: "Same-Day payout • 100% of first $10K • Flat by 3:59 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.2,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 910,
      recommendedProfitCap: 700,
      defenseTriggerLoss: -400,
      finishTriggerProfit: 1600,
      maxMinis: 2,
      maxMicros: 20,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 15, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 8, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3, micro: null }
      ],
      roadmap: [
        { step: "Xây Safety Reserve $1,600 khóa sàn $25,100: 3 phiên × +$550", detail: "Đi 2–3 Micros ($75/lệnh = 0.3%), Self-DLL -$225/ngày (chưa tới 40% Soft DLL -$600). Tuyệt đối không đánh Mini trên TK $25K." },
        { step: "Đạt +$2,600 để rút gọn $1,000 (100% về túi!) vẫn còn nguyên $1,600 đệm", detail: "Trần 3 đợt rút đầu của $25K là $1,000/lần; từ đợt 4 gỡ trần. Rút 5 TK Copy = $5,000/đợt với vốn mua siêu rẻ!" }
      ],
      roadmapEn: [
        { step: "Build $1,600 Safety Reserve to Lock $25,100: 3 Sessions × +$550", detail: "Trade 2–3 Micros ($75/trade = 0.3%), Personal Stop -$225/day. Never touch Minis on a $25K account." },
        { step: "Reach +$2,600 to Withdraw $1,000 (100% Split) with Full $1,600 Buffer", detail: "First 3 payouts cap at $1,000; uncapped from payout #4. 5 copied accounts = $5,000/wave!" }
      ],
      rulesChecklist: [
        "Chỉ đánh 2–3 Micros (MNQ/MES/MGC), tuyệt đối KHÔNG đi Mini trên $25K.",
        "Giữ ngày lãi lớn nhất ≤ 35% (khóa cứng +$700/ngày) và Self-DLL -$225/ngày.",
        "Giữ số dư sau rút ≥ $26,600 (Safety Reserve) và đóng phẳng trước 3:50 PM CT."
      ],
      rulesChecklistEn: [
        "Strictly 2–3 Micros only — never trade Minis on $25K.",
        "Best day ≤ 35% (lock +$700/day) and Personal Stop -$225/day.",
        "Keep post-payout balance ≥ $26,600 Safety Reserve and flatten by 3:50 PM CT."
      ]
    },

    bx_mom100_opt1: {
      id: "bx_mom100_opt1",
      firm: "bulenox",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Bulenox Momentum $100K (Option 1 Intraday Trailing · $0 Kích hoạt)",
      shortName: "Momentum $100K · Opt 1",
      badge: "BULENOX MOMENTUM $100K · OPT 1 INTRADAY · 11 MINIS · KHÔNG DLL",
      badgeEn: "BULENOX MOMENTUM $100K · OPT 1 INTRADAY · 11 MINIS · NO DLL",
      balance: 100000,
      target: 6000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 3000,
      ddType: "Intraday Trailing $3,000 (kéo theo lãi ảo real-time • Master khóa ở $100,100)",
      ddTypeEn: "$3,000 Real-Time Intraday Trailing (tracks open equity highs • Master locks at $100,100)",
      consistency: 0,
      consistencyLabel: "Vòng thi: Không giới hạn (30 ngày lịch) • Master Payout: 35% Consistency",
      consistencyLabelEn: "Eval: None (30 calendar days) • Master Payout: 35% Consistency",
      newsRule: "Cho phép đánh tin • CẢNH BÁO: Quét râu tin kéo lãi ảo sẽ kéo sàn Intraday Trailing lên vĩnh viễn!",
      newsRuleEn: "News allowed • WARNING: News spikes raising open profit permanently pull up your Intraday Trailing floor!",
      resetClock: "Đóng toàn bộ lệnh & hủy lệnh chờ trước 3:59 PM CT",
      resetClockEn: "Flat all positions & cancel orders by 3:59 PM CT",
      defaultRiskPct: 0.25,
      safeRiskPct: 0.2,
      stdRiskPct: 0.25,
      aggRiskPct: 0.35,
      personalDailyPct: 0.75,
      dailyProfitCap: 0,
      recommendedProfitCap: 1800,
      defenseTriggerLoss: -1000,
      finishTriggerProfit: 4500,
      maxMinis: 11,
      maxMicros: 110,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 14, micro: "MNQ" },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null }
      ],
      roadmap: [
        { step: "Kỷ luật sinh tử Option 1 ($100K): Hard TP 1.5R–2R, CẤM gồng lãi ảo quay đầu!", detail: "Intraday Trailing $3,000 kéo theo đỉnh lãi ảo real-time. Đi 0.25% ($250/lệnh = 6–7 MNQ/MGC), đặt sẵn Limit TP +$400 đến +$500 ngay khi khớp lệnh." },
        { step: "4 phiên × +$1,500 = +$6,000 pass gọn trong 30 ngày ($0 kích hoạt Master)", detail: "Cài Self-DLL -$750/ngày, khóa lãi +$1,800/ngày. Đỗ xong chuyển sang tab '💰 Live 100K Master ★'!" }
      ],
      roadmapEn: [
        { step: "Option 1 Iron Rule ($100K): Hard 1.5R–2R TPs Only — Never Round-Trip Open Profit!", detail: "Real-Time Intraday Trailing $3,000 rises with unrealized highs. Risk $250/trade with pre-attached Limit TPs (+$400–$500)." },
        { step: "4 Sessions × +$1,500 = +$6,000 Pass ($0 Activation)", detail: "Self-DLL -$750/day, lock +$1,800/day. Once funded, switch to '💰 Live 100K Master ★'." }
      ],
      rulesChecklist: [
        "ĐÃ ĐẶT SẴN Hard Limit TP (1.5R–2R) ngay khi khớp lệnh để bảo vệ sàn Intraday Trailing $3,000!",
        "KHÔNG giữ lệnh qua tin đỏ mạnh (CPI/NFP/FOMC) để tránh bẫy quét râu lãi ảo.",
        "Cài Self-DLL -$750/ngày và đóng phẳng trước 3:50 PM CT."
      ],
      rulesChecklistEn: [
        "Hard Limit TP (1.5R–2R) pre-attached on entry to protect $3,000 Intraday Trailing!",
        "Flat during Tier-1 news spikes to avoid unrealized wick traps.",
        "Personal Stop -$750/day armed and flattening by 3:50 PM CT."
      ]
    },

    e2t_acc100k_live: {
      id: "e2t_acc100k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "💰 LIVE / LiveSim® — Earn2Trade 100K Access (Khóa Sàn $100,100 & Rút 90/10)",
      shortName: "💰 Live 100K Access ★",
      badge: "FUNDED ACCESS $100K · GỠ CONSISTENCY 40% · KHÔNG DLL · CHIA 90/10",
      badgeEn: "FUNDED ACCESS $100K · NO 40% RULE · NO DLL · 90/10 SPLIT",
      balance: 100000,
      target: 4000,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 3000,
      ddType: "EOD $3,000 → Khóa vĩnh viễn tại $100,100 khi đạt $103,100 hoặc khi rút lần 1",
      ddTypeEn: "$3,000 EOD → Locks permanently at $100,100 at $103,100 or upon 1st payout",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 40% Consistency! Chỉ cần 5 ngày lãi ròng ≥ $200/ngày mỗi chu kỳ rút",
      consistencyLabelEn: "40% Consistency REMOVED! Only 5 winning days ≥ $200/day per payout cycle",
      newsRule: "Được đánh tin tức • Không có Hard DLL (nhưng lỗ mở chạm sàn $97K / $100.1K vẫn rớt ngay!)",
      newsRuleEn: "News allowed • No Hard DLL (open loss hitting $97K / $100.1K floor still breaches!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.8,
      dailyProfitCap: 0,
      recommendedProfitCap: 1500,
      defenseTriggerLoss: -1100,
      finishTriggerProfit: 3100,
      maxMinis: 8,
      maxMicros: 80,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 20, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 10, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 4, micro: null },
        { id: "NQ", label: "NQ — E-mini Nasdaq-100 ($20/pt • $5/tick)", ptVal: 20, defaultSl: 15, micro: "MNQ" },
        { id: "GC", label: "GC — Gold Futures ($100/pt • $10/tick)", ptVal: 100, defaultSl: 3.5, micro: "MGC" }
      ],
      roadmap: [
        { step: "Ngày 1–2 (Xây đệm nhanh & Khóa sàn $100,100): Đẩy lãi lên +$3,100", detail: "Hết luật 40% Consistency & không có Hard DLL! Đi chuẩn $300/lệnh (7–8 MNQ/MGC), săn 2 phiên đẹp lên +$3,100 để KHÓA VĨNH VIỄN sàn ở $100,100." },
        { step: "Ngày 3–5 (Hạ nhỏ tích đủ 5 ngày ≥ $200): 2–3 Micros chốt +$240 nghỉ!", detail: "Khi đã khóa sàn $100,100 với đệm $3,000, hạ ngay về 2–3 Micros (risk $100–$150/lệnh), mỗi ngày ăn đúng +$230–$260 (sau phí) rồi KHÓA NỀN TẢNG." },
        { step: "Chốt rút Lần 1 (Thứ Sáu < 2PM CT): Yêu cầu $3,000 → Nhận $1,350 Net + Còn ~$2,400 đệm!", detail: "Tại +$4,000 → gửi rút $3,000 (50% thành gross $1,500 × 90% = $1,350 net về ví Thứ Tư; 50% ở lại TK) giữ nguyên ~$2,400 buffer trên sàn khóa $100,100!" }
      ],
      roadmapEn: [
        { step: "Days 1–2 (Build Cushion & Lock $100,100 Floor): Push to +$3,100", detail: "40% Consistency is GONE & No Hard DLL! Risk $300/trade across 2 clean sessions to cross $103,100 and lock the $100,100 floor." },
        { step: "Days 3–5 (Micro-Harvest Final 3 Days ≥ $200): 2–3 Micros, Lock +$240 & Stop!", detail: "Drop to 2–3 Micros ($100–$150 risk), bank +$230–$260 net after commissions, and lock the platform." },
        { step: "1st Withdrawal (Fri < 2PM CT): Request $3,000 → $1,350 Net + ~$2,400 Buffer Left!", detail: "At +$4,000, request $3,000 → $1,500 gross × 90% = $1,350 net paid Wednesday while keeping ~$2,400 cushion above $100,100!" }
      ],
      rulesChecklist: [
        "Đang ở Ngày 3–5 gom đủ 5 ngày ≥$200? ĐÃ HẠ về 2–3 Micros và trừ đủ phí hoa hồng chưa?",
        "Cài Auto-Lock Self-DLL -$800/ngày (bảo vệ sàn EOD $3,000).",
        "Không rút non khi đệm sau rút còn dưới $1,800 — luôn giữ đệm ≥ $2,000 trên sàn $100,100!",
        "Gửi rút trước 2:00 PM CT Thứ Sáu • Đóng phẳng trước 3:40 PM CT • CẤM Trade Copier."
      ],
      rulesChecklistEn: [
        "If on Days 3–5 harvesting ≥$200 days: dropped to 2–3 Micros and verified net after commissions.",
        "Platform Self-DLL -$800/day armed to protect $3,000 EOD.",
        "Never withdraw if remaining buffer above $100,100 drops below $1,800!",
        "Submit payout before Fri 2:00 PM CT • Flatten by 3:40 PM CT • ZERO Trade Copiers."
      ]
    },

    e2t_acc25k_live: {
      id: "e2t_acc25k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#34D399",
      tagClass: "tag-green",
      name: "💰 LIVE / LiveSim® — Earn2Trade 25K Access (Khóa Sàn $25,100 & Rút 90/10)",
      shortName: "💰 Live 25K Access",
      badge: "FUNDED ACCESS $25K · GỠ CONSISTENCY 40% · KHÔNG DLL · CHIA 90/10",
      badgeEn: "FUNDED ACCESS $25K · NO 40% RULE · NO DLL · 90/10 SPLIT",
      balance: 25000,
      target: 1400,
      targetStep2: 0,
      dailyLimit: 0,
      maxLoss: 1000,
      ddType: "EOD $1,000 → Khóa vĩnh viễn tại $25,100 khi đạt $26,100 hoặc khi rút lần 1",
      ddTypeEn: "$1,000 EOD → Locks permanently at $25,100 at $26,100 or upon 1st payout",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 40% Consistency! Chỉ cần 5 ngày lãi ròng ≥ $100/ngày mỗi chu kỳ rút",
      consistencyLabelEn: "40% Consistency REMOVED! Only 5 winning days ≥ $100/day per payout cycle",
      newsRule: "Được đánh tin tức • Không có Hard DLL (lỗ mở chạm sàn $24K/$25.1K vẫn rớt ngay!)",
      newsRuleEn: "News allowed • No Hard DLL (open loss hitting $24K/$25.1K floor still breaches!)",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.2,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.9,
      dailyProfitCap: 0,
      recommendedProfitCap: 500,
      defenseTriggerLoss: -400,
      finishTriggerProfit: 1100,
      maxMinis: 2,
      maxMicros: 20,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 15, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 8, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3, micro: null }
      ],
      roadmap: [
        { step: "Ngày 1–2 (Khóa sàn $25,100): Đẩy lãi lên +$1,100 bằng 2–3 Micros", detail: "Đi $75/lệnh (2–3 MNQ/MGC), Self-DLL -$225/ngày để vượt $26,100 khóa sàn $25,100." },
        { step: "Ngày 3–5 (Hạ về 1–2 Micros gom đủ 5 ngày ≥ $100) → Rút đợt 1 $1,000 ($450 Net + $800 đệm)", detail: "Mỗi ngày chốt nhẹ +$120 (sau phí) rồi nghỉ. Đạt +$1,400 → gửi rút $1,000 ($500 gross × 90% = $450 net về ví Thứ Tư, giữ $800 đệm trên $25,100)!" }
      ],
      roadmapEn: [
        { step: "Days 1–2 (Lock $25,100 Floor): Push to +$1,100 with 2–3 Micros", detail: "Risk $75/trade, Personal Stop -$225/day to cross $26,100 and lock $25,100." },
        { step: "Days 3–5 (1–2 Micros for 5 Days ≥ $100) → 1st Payout $1,000 ($450 Net + $800 Buffer)", detail: "Bank +$120 net/day and lock platform. At +$1,400, request $1,000 ($450 net paid Wednesday) leaving $800 cushion!" }
      ],
      rulesChecklist: [
        "Chỉ đánh 1–3 Micros, cài Self-DLL -$225/ngày.",
        "Đủ 5 ngày lãi ròng ≥ $100/ngày (sau phí) và gửi rút trước 2:00 PM CT Thứ Sáu.",
        "Đóng phẳng trước 3:40 PM CT • CẤM Trade Copier."
      ],
      rulesChecklistEn: [
        "Strictly 1–3 Micros, Personal Stop -$225/day.",
        "5 net winning days ≥ $100/day after commissions; request before Fri 2:00 PM CT.",
        "Flatten by 3:40 PM CT • ZERO Trade Copiers."
      ]
    },

    e2t50k_live: {
      id: "e2t50k_live",
      firm: "earn2trade",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "💰 LIVE / LiveSim® — Earn2Trade 50K TCP / GM (Ăn 80/20 & Scale $100K)",
      shortName: "💰 Live 50K TCP/GM ★",
      badge: "FUNDED TCP50/GM50 · GỠ CONSISTENCY 30% · DLL $1,100 · CHIA 80/20",
      badgeEn: "FUNDED TCP50/GM50 · NO 30% RULE · $1,100 DLL · 80/20 SPLIT",
      balance: 50000,
      target: 3000,
      targetStep2: 0,
      dailyLimit: 1100,
      maxLoss: 2000,
      ddType: "LiveSim: EOD $2,000 (khóa $50K) • Khi lên Live thật đổi sang Intraday Trailing!",
      ddTypeEn: "LiveSim: $2,000 EOD (locks at $50K) • True Live switches to Intraday Trailing!",
      consistency: 0,
      consistencyLabel: "GỠ BỎ 30% Consistency! Cần 5 ngày lãi ≥ $150/ngày • Rút tối ưu ≥ $1,500–$2,000",
      consistencyLabelEn: "30% Consistency REMOVED! 5 days ≥ $150/day • Optimal payout ≥ $1,500–$2,000",
      newsRule: "Được đánh tin, nhưng TCP50/GM50 có Hard DLL $1,100 (tránh trượt giá tin mạnh!)",
      newsRuleEn: "News allowed, but respect the $1,100 Hard DLL!",
      resetClock: "Gửi rút trước 2:00 PM CT Thứ Sáu → Tiền về Thứ Tư • Đóng phẳng trước 3:50 PM CT",
      resetClockEn: "Request by Fri 2:00 PM CT → Paid Wednesday • Flat by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.15,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.8,
      dailyProfitCap: 0,
      recommendedProfitCap: 900,
      defenseTriggerLoss: -700,
      finishTriggerProfit: 2100,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null }
      ],
      roadmap: [
        { step: "Ngày 1–2 (Khóa sàn $50K): Đẩy lãi lên +$2,100 bằng 4–5 Micros ($150/lệnh)", detail: "Cài Self-DLL -$400/ngày (chưa tới 40% Hard DLL -$1,100). Hết luật 30% Consistency nên đẩy đệm rất nhanh." },
        { step: "Ngày 3–5 (Hạ về 2 Micros gom đủ 5 ngày ≥ $150) → Rút đợt 1 giữ ≥$1,200 đệm & Scale TCP100", detail: "Khi đạt +$3,000, rút $1,800 (80/20 trừ $139 phí kích hoạt lần đầu = $1,301 net) vẫn giữ nguyên $1,200 đệm để chạy tiếp lên mốc Scale $100K!" }
      ],
      roadmapEn: [
        { step: "Days 1–2 (Lock $50K Floor): Push to +$2,100 with 4–5 Micros ($150/trade)", detail: "Self-DLL -$400/day (under 40% of -$1,100 Hard DLL). No 30% Consistency!" },
        { step: "Days 3–5 (2 Micros for 5 Days ≥ $150) → Withdraw Keeping ≥$1,200 Buffer & Scale to $100K", detail: "At +$3,000, withdraw $1,800 (80/20 minus $139 first-time fee = $1,301 net) keeping $1,200 cushion!" }
      ],
      rulesChecklist: [
        "Cài Auto-Lock Self-DLL -$400/ngày (tránh xa Hard DLL -$1,100).",
        "Đủ 5 ngày lãi ròng ≥ $150/ngày (sau phí) trước khi gửi rút Thứ Sáu < 2:00 PM CT.",
        "Nếu đã chuyển sang Live thật: ĐẶT HARD TP chống kéo sàn Intraday Trailing & đóng phẳng trước 3:40 PM CT!"
      ],
      rulesChecklistEn: [
        "Self-DLL -$400/day armed (well inside -$1,100 Hard DLL).",
        "5 net winning days ≥ $150/day after commissions before Fri 2:00 PM CT.",
        "If on True Live: use Hard TP to protect Intraday Trailing & flatten by 3:40 PM CT!"
      ]
    },

    e2t50k: {
      id: "e2t50k",
      firm: "earn2trade",
      market: "futures",
      accent: "#F3BE62",
      tagClass: "tag-gold",
      name: "Earn2Trade $50K TCP / Gauntlet Mini (30% Consistency · DLL $1,100)",
      shortName: "E2T $50K TCP/GM",
      badge: "CME FUTURES · TCP50 / GM50 · CONSISTENCY 30% · HARD DLL $1,100",
      badgeEn: "CME FUTURES · TCP50 / GM50 · 30% CONSISTENCY · $1,100 HARD DLL",
      balance: 50000,
      target: 3000,
      targetStep2: 0,
      dailyLimit: 1100,
      maxLoss: 2000,
      ddType: "EOD Trailing $2,000 (khóa sàn ở $50,000 khi lên LiveSim)",
      ddTypeEn: "$2,000 EOD Trailing (locks floor at $50,000 on LiveSim)",
      consistency: 0.3,
      consistencyLabel: "30% ở vòng thi (1 ngày ≤ $900 → tối thiểu 4 ngày) • GỠ BỎ khi Funded",
      consistencyLabelEn: "30% Eval only (Max day ≤ $900 → min 4 days) • REMOVED when Funded",
      newsRule: "Cho phép đánh tin tức bình thường • Tôn trọng Hard DLL $1,100!",
      newsRuleEn: "News allowed • Respect the $1,100 Hard Daily Loss Limit!",
      resetClock: "Đóng phẳng lệnh & hủy lệnh chờ trước 3:50 PM CT",
      resetClockEn: "Flat all positions & cancel orders by 3:50 PM CT",
      defaultRiskPct: 0.3,
      safeRiskPct: 0.2,
      stdRiskPct: 0.3,
      aggRiskPct: 0.4,
      personalDailyPct: 0.8,
      dailyProfitCap: 900,
      recommendedProfitCap: 750,
      defenseTriggerLoss: -700,
      finishTriggerProfit: 2300,
      maxMinis: 4,
      maxMicros: 40,
      instruments: [
        { id: "MNQ", label: "MNQ — Micro Nasdaq-100 ($2/pt • $0.50/tick)", ptVal: 2, defaultSl: 18, micro: null },
        { id: "MES", label: "MES — Micro S&P 500 ($5/pt • $1.25/tick)", ptVal: 5, defaultSl: 9, micro: null },
        { id: "MGC", label: "MGC — Micro Gold ($10/pt • $1/tick)", ptVal: 10, defaultSl: 3.5, micro: null }
      ],
      roadmap: [
        { step: "Công thức 4 ngày chuẩn Consistency 30%: 4 × +$750 = +$3,000", detail: "Trần cứng 30% của $3,000 là $900/ngày. Cài Auto-Lock chốt lời cứng ở +$750/ngày (25% target) để trừ hao phí & trượt giá!" },
        { step: "Đi Micros chuẩn 0.3% ($150/lệnh = 4–5 MNQ/MGC) & Self-DLL -$400/ngày", detail: "Cho tới 13 viên đạn trong EOD $2,000 và tránh xa Hard DLL -$1,100. Đỗ xong chuyển ngay sang tab '💰 Live 50K TCP/GM ★'!" }
      ],
      roadmapEn: [
        { step: "4-Day 30% Consistency Formula: 4 × +$750 = +$3,000", detail: "Hard 30% daily cap is $900. Lock daily profit at +$750 (25% target) to leave slippage/commission buffer." },
        { step: "0.3% Risk ($150/trade = 4–5 MNQ/MGC) & Self-DLL -$400/day", detail: "Gives 13 SLs of runway inside $2,000 EOD. Once funded, switch to '💰 Live 50K TCP/GM ★'." }
      ],
      rulesChecklist: [
        "Đã cài Auto-Lock: Self-DLL -$400/ngày (xa Hard DLL -$1,100) & Khóa lãi +$750/ngày (dưới trần 30% = $900).",
        "Đóng phẳng mọi lệnh trước 3:40 PM CT và CẤM Trade Copier.",
        "Đã trừ phí hoa hồng để lãi ròng ngày luôn dưới $900."
      ],
      rulesChecklistEn: [
        "Auto-Locks armed: Self-DLL -$400/day & Profit Lock +$750/day (under $900 30% cap).",
        "Flattening by 3:40 PM CT and executing manually (zero Trade Copiers).",
        "Factored in commissions so net realized day stays under $900."
      ]
    }
  };

  const FIRM_GROUPS = {
    ftmo: ["ftmo10k", "ftmo25k", "ftmo50k", "ftmo100k", "ftmo200k"],
    the5ers: ["the5ers100k"],
    earn2trade: [
      "e2t_acc50k_live", "e2t_acc100k_live", "e2t_acc150k_live", "e2t_acc25k_live",
      "e2t50k_live", "e2t100k_live", "e2t150k_live",
      "e2t_acc150k", "e2t_acc100k", "e2t_acc50k", "e2t_acc25k",
      "e2t150k", "e2t100k", "e2t50k"
    ],
    bulenox: [
      "bx_mom150_live", "bx_mom100_live", "bx_mom50_live", "bx_mom25_live",
      "bx_mom150_eod", "bx_mom100_eod", "bx_mom50_eod", "bx_mom25_eod",
      "bx_mom150_opt1", "bx_mom100_opt1", "bx_mom50_opt1"
    ]
  };

  let activeFirm = "ftmo";
  let activeId = "ftmo10k";
  const checkedMap = {};
  Object.keys(ACCOUNTS).forEach((k) => { checkedMap[k] = {}; });

  /* ---------- Theme & Mobile Menu Sync ---------- */
  const htmlEl = document.documentElement;
  try {
    const saved = localStorage.getItem("kz-theme");
    if (saved === "light" || saved === "dark") htmlEl.setAttribute("data-theme", saved);
  } catch (_) {}
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", next);
      try { localStorage.setItem("kz-theme", next); } catch (_) {}
    });
  }
  const menuBtn = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(mainNav.classList.toggle("open"))));
  }

  /* ---------- DOM References ---------- */
  const el = (id) => document.getElementById(id);
  const accTabs = document.querySelectorAll("[data-strat-acc]");

  function fmtUsd(n) {
    const sign = n < 0 ? "-" : "";
    return sign + "$" + Math.abs(Math.round(n)).toLocaleString();
  }

  function populateAccountInputs(acc) {
    el("stRiskPct").value = acc.defaultRiskPct;
    el("stRr").value = 2;
    el("stCurPnl").value = 0;
    el("stTodayPnl").value = 0;

    const instSel = el("stInstrument");
    instSel.innerHTML = acc.instruments
      .map((i) => `<option value="${i.id}">${i.label}</option>`)
      .join("");
    el("stSl").value = acc.instruments[0].defaultSl;

    // Preset pills
    el("presetSafe").textContent = (isEn() ? "Safe " : "An toàn ") + acc.safeRiskPct + "%";
    el("presetStd").textContent = (isEn() ? "Optimal " : "Chuẩn ") + acc.stdRiskPct + "%";
    el("presetAgg").textContent = (isEn() ? "Max " : "Tối đa ") + acc.aggRiskPct + "%";
    el("presetSafe").dataset.val = acc.safeRiskPct;
    el("presetStd").dataset.val = acc.stdRiskPct;
    el("presetAgg").dataset.val = acc.aggRiskPct;
  }

  function renderAccountStatic(acc) {
    const en = isEn();
    el("stAccBadge").className = "tag " + acc.tagClass;
    el("stAccBadge").textContent = en ? acc.badgeEn : acc.badge;
    el("stAccTitle").textContent = acc.name;
    el("stRuleTarget").textContent = acc.targetStep2
      ? `${fmtUsd(acc.target)} (S1) / ${fmtUsd(acc.targetStep2)} (S2)`
      : fmtUsd(acc.target);
    el("stRuleDaily").textContent = acc.dailyLimit > 0
      ? fmtUsd(acc.dailyLimit)
      : (en ? "NO DAILY LOSS LIMIT" : "KHÔNG CÓ DLL");
    el("stRuleDaily").style.color = acc.dailyLimit > 0 ? "var(--kz-rose)" : "var(--kz-green)";
    el("stRuleMax").textContent = fmtUsd(acc.maxLoss) + " · " + (en ? acc.ddTypeEn : acc.ddType);
    el("stRuleCons").textContent = en ? acc.consistencyLabelEn : acc.consistencyLabel;
    el("stRuleNews").textContent = en ? acc.newsRuleEn : acc.newsRule;
    el("stRuleClock").textContent = en ? acc.resetClockEn : acc.resetClock;

    // Roadmap
    const steps = en ? acc.roadmapEn : acc.roadmap;
    el("stRoadmap").innerHTML = steps
      .map(
        (s, idx) => `
      <div class="meta-tile" style="padding:15px 16px;border-left:3px solid ${acc.accent}">
        <div class="mono" style="font-size:11px;font-weight:700;color:${acc.accent};margin-bottom:4px">STEP 0${idx + 1}</div>
        <div style="font-size:14.5px;font-weight:800;color:var(--kz-strong);margin-bottom:5px">${s.step}</div>
        <div style="font-size:13px;color:var(--kz-text2)">${s.detail}</div>
      </div>`
      )
      .join("");

    // Checklist
    const items = en ? acc.rulesChecklistEn : acc.rulesChecklist;
    el("stChecklist").innerHTML = items
      .map((txt, idx) => {
        const checked = !!checkedMap[acc.id][idx];
        return `
        <label class="st-check-item ${checked ? "is-checked" : ""}">
          <input type="checkbox" data-chk-idx="${idx}" ${checked ? "checked" : ""} />
          <span>${txt}</span>
        </label>`;
      })
      .join("");

    el("stChecklist").querySelectorAll("input[type=checkbox]").forEach((cb) => {
      cb.addEventListener("change", () => {
        checkedMap[acc.id][cb.dataset.chkIdx] = cb.checked;
        cb.closest(".st-check-item").classList.toggle("is-checked", cb.checked);
        updateChecklistBadge(acc);
      });
    });
    updateChecklistBadge(acc);
  }

  function updateChecklistBadge(acc) {
    const en = isEn();
    const total = acc.rulesChecklist.length;
    const done = Object.values(checkedMap[acc.id]).filter(Boolean).length;
    const badge = el("stReadyBadge");
    if (done === total) {
      badge.className = "tag tag-green";
      badge.textContent = en ? `✓ READY TO EXECUTE (${done}/${total})` : `✓ ĐỦ ĐIỀU KIỆN BẤM LỆNH (${done}/${total})`;
    } else {
      badge.className = "tag tag-gold";
      badge.textContent = en ? `⏳ CHECKLIST ${done}/${total}` : `⏳ ĐÃ KIỂM TRA ${done}/${total}`;
    }
  }

  function recalc() {
    const acc = ACCOUNTS[activeId];
    const en = isEn();
    const rawRiskPct = Math.max(0.05, Number(el("stRiskPct").value) || acc.defaultRiskPct);
    const rr = Math.max(0.5, Number(el("stRr").value) || 2);
    const curPnl = Number(el("stCurPnl").value) || 0;
    const todayPnl = Number(el("stTodayPnl").value) || 0;
    const slDist = Math.max(0.01, Number(el("stSl").value) || 1);
    const inst = acc.instruments.find((i) => i.id === el("stInstrument").value) || acc.instruments[0];

    el("stSlLabel").textContent = (en ? "Stop Loss (" : "Khoảng Stop Loss (") + (inst.unitLabel || "Points") + ")";

    // Mode detection: Defense / Finish Line / Normal
    let modeTag = en ? "🟢 NORMAL MODE" : "🟢 CHẾ ĐỘ TIÊU CHUẨN";
    let modeClass = "tag-green";
    let modeAdvice = en
      ? "Account is healthy. Execute your standard risk plan consistently."
      : "Tài khoản đang ở vùng an toàn. Đi đều khối lượng chuẩn theo kế hoạch.";
    let effRiskPct = rawRiskPct;

    if (curPnl <= acc.defenseTriggerLoss) {
      modeTag = en ? "🛡️ DEFENSE MODE (-50% RISK)" : "🛡️ CHẾ ĐỘ PHÒNG THỦ (HẠ 50% RISK)";
      modeClass = "tag-rose";
      effRiskPct = Number((rawRiskPct * 0.5).toFixed(2));
      modeAdvice = en
        ? `Total P&L (${fmtUsd(curPnl)}) crossed defense threshold (${fmtUsd(acc.defenseTriggerLoss)}). Auto-halving risk to ${effRiskPct}% until recovery!`
        : `Tổng lỗ (${fmtUsd(curPnl)}) đã chạm ngưỡng phòng thủ (${fmtUsd(acc.defenseTriggerLoss)}). Tự động CẮT ĐÔI risk xuống ${effRiskPct}% cho đến khi hồi vốn!`;
    } else if (curPnl >= acc.finishTriggerProfit && curPnl < acc.target) {
      modeTag = en ? "🏁 FINISH-LINE MODE (-40% RISK)" : "🏁 CHẾ ĐỘ VỀ ĐÍCH (HẠ 40% RISK)";
      modeClass = "tag-gold";
      effRiskPct = Number((rawRiskPct * 0.6).toFixed(2));
      modeAdvice = en
        ? `Only ${fmtUsd(acc.target - curPnl)} away from target! Reduce risk to ${effRiskPct}% to lock in your pass cleanly.`
        : `Chỉ còn thiếu ${fmtUsd(acc.target - curPnl)} là đỗ! Hạ risk xuống ${effRiskPct}% để về đích êm, tránh trượt chân phút cuối.`;
    }

    const riskUsd = acc.balance * (effRiskPct / 100);
    const rewardUsd = riskUsd * rr;

    // Position Size Calculation
    let sizeDisplay = "";
    let sizeSub = "";
    if (acc.market === "cfd") {
      const lots = riskUsd / (slDist * inst.valPerUnitPerLot);
      const safeLots = Math.max(0.01, Math.floor(lots * 100) / 100);
      sizeDisplay = `${safeLots.toFixed(2)} Lots`;
      sizeSub = `${inst.id} • SL ${slDist} ${inst.unitLabel} • Risk ≈ ${fmtUsd(safeLots * slDist * inst.valPerUnitPerLot)}`;
    } else {
      const riskPerCt = slDist * inst.ptVal;
      const qty = Math.floor(riskUsd / riskPerCt);
      if (qty < 1) {
        sizeDisplay = `0 ${inst.id}`;
        sizeSub = en
          ? `1 ${inst.id} risks ${fmtUsd(riskPerCt)} (> ${fmtUsd(riskUsd)}). Switch to ${inst.micro || "tighter SL"}!`
          : `1 HĐ ${inst.id} đã lỗ ${fmtUsd(riskPerCt)} (> ${fmtUsd(riskUsd)}). Hãy chuyển sang ${inst.micro || "thu gọn SL"}!`;
      } else {
        const capped = Math.min(qty, inst.micro ? acc.maxMinis : acc.maxMicros);
        sizeDisplay = `${capped} ${inst.id}`;
        sizeSub = `${en ? "Actual Risk" : "Rủi ro thực"}: ${fmtUsd(capped * riskPerCt)} (${fmtUsd(riskPerCt)}/HĐ • SL ${slDist} pts)`;
      }
    }

    // Daily Guardrails
    const personalDailyStop = acc.balance * (acc.personalDailyPct / 100);
    const remPersonalDaily = Math.max(0, personalDailyStop + todayPnl);
    const hasHardDll = acc.dailyLimit > 0;
    const remHardDaily = hasHardDll ? Math.max(0, acc.dailyLimit + todayPnl) : 0;
    const remMaxLoss = Math.max(0, acc.maxLoss + Math.min(0, curPnl));
    const ruinRunway = riskUsd > 0 ? Math.floor(remMaxLoss / riskUsd) : 0;

    // Consistency / Profit Cap Guardrail
    let capHtml = "";
    if (acc.consistency > 0) {
      const hardCap = acc.dailyProfitCap;
      const recCap = acc.recommendedProfitCap;
      const remToRecCap = recCap - todayPnl;
      const warnOver = todayPnl >= hardCap;
      capHtml = warnOver
        ? `<span style="color:var(--kz-rose);font-weight:800">${en ? "⚠ EXCEEDED" : "⚠ ĐÃ VƯỢT TRẦN"} ${fmtUsd(hardCap)}!</span> ${en ? "Stop trading today — target will expand." : "Dừng giao dịch ngay hôm nay — Target sẽ bị đẩy tăng lên!"}`
        : remToRecCap <= 0
          ? `<span style="color:var(--kz-gold);font-weight:800">${en ? "✓ HIT SAFE DAILY CAP" : "✓ ĐẠT TRẦN LÃI NGÀY AN TOÀN"} (${fmtUsd(recCap)})</span> — ${en ? "Lock profits & stop for today!" : "Khóa lãi & nghỉ phiên để bảo vệ luật " + (acc.consistency * 100) + "%!"}`
          : `${en ? "Safe Daily Profit Lock:" : "Khóa lãi ngày khuyên dùng:"} <strong class="mono" style="color:var(--kz-green)">+${fmtUsd(recCap)}</strong> (${en ? "Hard cap:" : "Trần cứng:"} ${fmtUsd(hardCap)} • ${en ? "Room left today:" : "Còn dư hôm nay:"} <strong class="mono">+${fmtUsd(remToRecCap)}</strong>)`;
    } else {
      capHtml = `${en ? "No strict daily cap, but recommended lock:" : "Không giới hạn Consistency, khuyên khóa ngày ở:"} <strong class="mono" style="color:var(--kz-green)">+${fmtUsd(acc.recommendedProfitCap)}</strong> ${en ? "to avoid overtrading." : "để chống overtrade."}`;
    }

    const remTarget = Math.max(0, acc.target - curPnl);
    const winsNeeded = rewardUsd > 0 ? Math.ceil(remTarget / rewardUsd) : 0;
    const stopToday = todayPnl <= -personalDailyStop;

    el("stModeBadge").className = "tag " + modeClass;
    el("stModeBadge").textContent = modeTag;
    el("stModeAdvice").textContent = modeAdvice;

    el("stOutSize").textContent = sizeDisplay;
    el("stOutSizeSub").textContent = sizeSub;
    el("stOutRisk").textContent = `${fmtUsd(riskUsd)} (${effRiskPct}%)`;
    el("stOutReward").textContent = `+${fmtUsd(rewardUsd)} (${rr}R)`;
    el("stOutRunway").textContent = `${ruinRunway} ${en ? "SLs in a row" : "lệnh SL liên tiếp"}`;
    el("stOutWins").textContent = remTarget === 0
      ? (en ? "TARGET HIT! 🎉" : "ĐẠT TARGET! 🎉")
      : `${winsNeeded} ${en ? "net wins" : "lệnh thắng ròng"} (${fmtUsd(remTarget)})`;

    const secondGuard = hasHardDll
      ? `${en ? "Hard DLL left:" : "Cách Hard DLL:"} <strong class="mono" style="color:var(--kz-cyan)">${fmtUsd(remHardDaily)}</strong>`
      : `${en ? "No Hard DLL • EOD Floor left:" : "Không Hard DLL • Cách sàn EOD:"} <strong class="mono" style="color:var(--kz-green)">${fmtUsd(remMaxLoss)}</strong>`;

    el("stGuardDaily").innerHTML = stopToday
      ? `<span style="color:var(--kz-rose);font-weight:800">🛑 ${en ? "HIT PERSONAL DAILY STOP!" : "CHẠM CHẶN LỖ NGÀY CÁ NHÂN!"}</span> ${en ? "Close platform immediately." : "Đóng máy ngay!"} ${secondGuard}`
      : `${en ? "Personal Daily Stop:" : "Chặn lỗ ngày cá nhân:"} <strong class="mono" style="color:var(--kz-gold)">-${fmtUsd(personalDailyStop)}</strong> (${en ? "left:" : "còn:"} <strong class="mono">${fmtUsd(remPersonalDaily)}</strong>) • ${secondGuard}`;
    el("stGuardCap").innerHTML = capHtml;
  }

  const firmTabs = document.querySelectorAll("[data-strat-firm]");
  const subTabsWrap = el("stSubTabs");

  function renderSubTabs(firmKey) {
    if (!subTabsWrap) return;
    const ids = FIRM_GROUPS[firmKey] || [];
    subTabsWrap.innerHTML = ids
      .map((id) => {
        const a = ACCOUNTS[id];
        return `<button type="button" class="mode-pill ${id === activeId ? "active" : ""}" data-strat-acc="${id}">${a.shortName}</button>`;
      })
      .join("");
    subTabsWrap.querySelectorAll("[data-strat-acc]").forEach((btn) => {
      btn.addEventListener("click", () => selectAccount(btn.dataset.stratAcc));
    });
  }

  function selectFirm(firmKey) {
    if (!FIRM_GROUPS[firmKey]) return;
    activeFirm = firmKey;
    firmTabs.forEach((b) => b.classList.toggle("active", b.dataset.stratFirm === firmKey));
    const ids = FIRM_GROUPS[firmKey];
    if (!ids.includes(activeId)) activeId = ids[0];
    renderSubTabs(firmKey);
    selectAccount(activeId);
  }

  function selectAccount(id) {
    if (!ACCOUNTS[id]) return;
    activeId = id;
    const acc = ACCOUNTS[id];
    if (acc.firm && acc.firm !== activeFirm) {
      activeFirm = acc.firm;
      firmTabs.forEach((b) => b.classList.toggle("active", b.dataset.stratFirm === activeFirm));
      renderSubTabs(activeFirm);
    } else if (subTabsWrap) {
      subTabsWrap.querySelectorAll("[data-strat-acc]").forEach((b) => b.classList.toggle("active", b.dataset.stratAcc === id));
    }
    populateAccountInputs(acc);
    renderAccountStatic(acc);
    recalc();
  }

  firmTabs.forEach((btn) => btn.addEventListener("click", () => selectFirm(btn.dataset.stratFirm)));
  ["stRiskPct", "stRr", "stCurPnl", "stTodayPnl", "stSl"].forEach((id) => {
    const node = el(id);
    if (node) node.addEventListener("input", recalc);
  });
  if (el("stInstrument")) {
    el("stInstrument").addEventListener("change", () => {
      const acc = ACCOUNTS[activeId];
      const inst = acc.instruments.find((i) => i.id === el("stInstrument").value);
      if (inst) el("stSl").value = inst.defaultSl;
      recalc();
    });
  }
  ["presetSafe", "presetStd", "presetAgg"].forEach((id) => {
    const btn = el(id);
    if (btn) btn.addEventListener("click", () => { el("stRiskPct").value = btn.dataset.val; recalc(); });
  });

  window.addEventListener("kz:lang-change", () => {
    const acc = ACCOUNTS[activeId];
    renderAccountStatic(acc);
    el("presetSafe").textContent = (isEn() ? "Safe " : "An toàn ") + acc.safeRiskPct + "%";
    el("presetStd").textContent = (isEn() ? "Optimal " : "Chuẩn ") + acc.stdRiskPct + "%";
    el("presetAgg").textContent = (isEn() ? "Max " : "Tối đa ") + acc.aggRiskPct + "%";
    recalc();
  });

  selectFirm("ftmo");

  /* ---------- Interactive Live 50K Access Payout Simulator ---------- */
  const acc50In = el("acc50ProfitIn");
  const acc50Wave = el("acc50WaveSel");
  if (acc50In && acc50Wave) {
    function updateAcc50Sim() {
      const profit = Math.max(0, Number(acc50In.value) || 0);
      const cap = Number(acc50Wave.value) || 2000;
      const req = profit >= 500 ? Math.min(profit, cap) : 0;
      const gross = req * 0.5;
      const net = gross * 0.9;
      const remBalance = 50000 + profit - gross;
      const lockedFloor = 50100;
      const bufferLeft = Math.max(0, remBalance - lockedFloor);

      el("acc50OutReq").textContent = fmtUsd(req);
      el("acc50OutNet").textContent = "+" + fmtUsd(net);
      el("acc50OutBuf").textContent = fmtUsd(bufferLeft);
      el("acc50OutBal").textContent = fmtUsd(remBalance);

      const vEl = el("acc50OutVerdict");
      if (profit < 500) {
        vEl.innerHTML = `<span style="color:var(--kz-rose);font-weight:800">⛔ Chưa đủ ngưỡng rút tối thiểu $500</span> — cần tối thiểu 5 ngày lãi ≥$150 (≥$750) mới mở cổng rút.`;
      } else if (bufferLeft < 800) {
        vEl.innerHTML = `<span style="color:var(--kz-rose);font-weight:800">🔴 CẢNH BÁO RÚT NON DỄ CHÁY!</span> Sau khi rút ${fmtUsd(gross)} gross (${fmtUsd(net)} net), sàn lập tức khóa cứng ở <strong>$50,100</strong> → đệm sống sót chỉ còn <strong>${fmtUsd(bufferLeft)}</strong> (~${Math.floor(bufferLeft / 150)} lệnh SL là cháy TK!). Khuyên cày lên <strong>$2,500</strong> rồi hãy rút!`;
      } else if (profit > cap + 1500) {
        const extraWaves = Math.ceil((profit - gross - 1400) / 1250);
        vEl.innerHTML = `<span style="color:var(--kz-gold);font-weight:800">🔥 KỊCH BẢN ĂN ĐẬM (+${fmtUsd(profit)})!</span> Đợt này rút kịch trần <strong>${fmtUsd(net)} net</strong>, tài khoản vẫn còn đệm siêu khủng <strong>${fmtUsd(bufferLeft)}</strong> trên sàn $50,100! Bạn KHÔNG rút 1 cục 100% được — thay vào đó chỉ cần đánh nhẹ <strong>5 ngày ≥$150/ngày</strong> trong <strong>~${Math.max(1, extraWaves)} đợt tiếp theo</strong> để xả dần $900–$1,125 net mỗi tuần siêu an toàn!`;
      } else {
        vEl.innerHTML = `<span style="color:var(--kz-green);font-weight:800">🟢 ĐIỂM VÀNG TỐI ƯU!</span> Rút kịch trần <strong>${fmtUsd(net)} net</strong> về ví Thứ Tư mà vẫn giữ nguyên lớp đệm <strong>${fmtUsd(bufferLeft)}</strong> trên sàn khóa $50,100 (~${Math.floor(bufferLeft / 150)} lệnh SL liên tiếp). Chu kỳ sau chỉ cần cày thêm ${fmtUsd(gross)} là rút tiếp kịch trần!`;
      }
    }

    acc50In.addEventListener("input", updateAcc50Sim);
    acc50Wave.addEventListener("change", updateAcc50Sim);
    document.querySelectorAll("[data-acc50-p]").forEach((btn) => {
      btn.addEventListener("click", () => {
        acc50In.value = btn.dataset.acc50P;
        updateAcc50Sim();
      });
    });
    updateAcc50Sim();
  }

  /* ---------- Interactive Bulenox Momentum ($25K–$150K) Payout & Copy-Trade Simulator ---------- */
  const bxmSize = el("bxMomSizeSel");
  const bxmIn = el("bxMomProfitIn");
  const bxmWave = el("bxMomWaveSel");
  const bxmAccs = el("bxMomAccsSel");
  const bxmSplit = el("bxMomSplitSel");
  if (bxmIn && bxmWave && bxmAccs && bxmSplit) {
    const BXM_SPECS = {
      25000:  { label: "$25K",  gate: 2600, reserve: 1600, caps: { 1: 1000, 2: 1000, 3: 1000, 4: 0 }, safeBuf: 1200, defProfit: 2600 },
      50000:  { label: "$50K",  gate: 3000, reserve: 2600, caps: { 1: 1500, 2: 2000, 3: 2500, 4: 3000 }, safeBuf: 1500, defProfit: 3500 },
      100000: { label: "$100K", gate: 4100, reserve: 3100, caps: { 1: 1750, 2: 1750, 3: 1750, 4: 0 }, safeBuf: 2500, defProfit: 4850 },
      150000: { label: "$150K", gate: 5600, reserve: 4600, caps: { 1: 2500, 2: 2500, 3: 2500, 4: 0 }, safeBuf: 3500, defProfit: 7100 }
    };
    function updateBxMomSim() {
      const sz = Number(bxmSize ? bxmSize.value : 50000) || 50000;
      const sp = BXM_SPECS[sz] || BXM_SPECS[50000];
      const waveIdx = Number(bxmWave.value) || 1;
      const cap = sp.caps[waveIdx] || 0;
      const profit = Math.max(0, Number(bxmIn.value) || 0);
      const accs = Number(bxmAccs.value) || 1;
      const split = Number(bxmSplit.value) || 1;
      const floor = sz + 100;
      const eligible = profit >= sp.gate;
      const availAboveReserve = Math.max(0, profit - (sz === 50000 ? 100 : sp.reserve));
      const maxDraw = eligible ? (cap > 0 ? Math.min(cap, availAboveReserve) : availAboveReserve) : 0;
      const netOne = maxDraw * split;
      const netTotal = netOne * accs;
      const remBal = sz + profit - maxDraw;
      const bufLeft = Math.max(0, remBal - floor);
      const maxDay35 = Math.floor(profit * 0.35);

      const bufLbl = el("bxmBufLbl");
      if (bufLbl) bufLbl.textContent = `Đệm còn lại / 1 TK (trên ${fmtUsd(floor)})`;
      el("bxmOutOne").textContent = fmtUsd(maxDraw);
      el("bxmOutTotal").textContent = "+" + fmtUsd(netTotal);
      el("bxmOutBuf").textContent = fmtUsd(bufLeft);
      el("bxmOutCons").textContent = "≤ " + fmtUsd(maxDay35) + "/ngày";

      const vEl = el("bxmOutVerdict");
      if (!eligible) {
        vEl.innerHTML = `<span style="color:var(--kz-rose);font-weight:800">⛔ Chưa đạt ngưỡng ${fmtUsd(sz + sp.gate)}!</span> Momentum ${sp.label} yêu cầu số dư đạt tối thiểu <strong>${fmtUsd(sz + sp.gate)} (+${fmtUsd(sp.gate)} lãi, gồm Safety Reserve ${fmtUsd(sp.reserve)})</strong> mới mở cổng rút (thiếu <strong>${fmtUsd(sp.gate - profit)}</strong>).`;
      } else if (bufLeft < sp.safeBuf) {
        vEl.innerHTML = `<span style="color:var(--kz-gold);font-weight:800">🟡 ĐỆM SAU RÚT HƠI MỎNG (${fmtUsd(bufLeft)}/TK)!</span> Bạn rút được ${fmtUsd(netTotal)} (${accs} TK), nhưng nên đẩy lãi lên <strong>+${fmtUsd(sp.defProfit)}</strong> trước khi rút để giữ ≥ ${fmtUsd(sp.safeBuf)} đệm trên sàn khóa ${fmtUsd(floor)}!`;
      } else {
        const capTxt = cap > 0 ? `trần đợt ${waveIdx}: ${fmtUsd(cap)}/TK` : `Đợt 4+ GỠ TRẦN RÚT!`;
        vEl.innerHTML = `<span style="color:var(--kz-green);font-weight:800">🟢 KỊCH BẢN ${sp.label} CỰC ĐẸP (${accs} TK COPY TRADE · ${capTxt})!</span> Thu về <strong>+${fmtUsd(netTotal)} net</strong> (${split === 1 ? "giữ 100% trong $10K đầu!" : "chia 90/10"}) và còn nguyên <strong>${fmtUsd(bufLeft)} đệm/TK</strong> trên sàn ${fmtUsd(floor)}. Giữ ngày lãi cao nhất <strong>≤ ${fmtUsd(maxDay35)}</strong> (35% Consistency)!`;
      }
    }

    if (bxmSize) {
      bxmSize.addEventListener("change", () => {
        const sp = BXM_SPECS[Number(bxmSize.value)] || BXM_SPECS[50000];
        bxmIn.value = sp.defProfit;
        updateBxMomSim();
      });
    }
    [bxmIn, bxmWave, bxmAccs, bxmSplit].forEach((n) => n.addEventListener("input", updateBxMomSim));
    [bxmWave, bxmAccs, bxmSplit].forEach((n) => n.addEventListener("change", updateBxMomSim));
    document.querySelectorAll("[data-bxm-p]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bxmIn.value = btn.dataset.bxmP;
        updateBxMomSim();
      });
    });
    updateBxMomSim();
  }
})();
