/* ============================================================================
   KENVINZONE PROP HUB — STRATEGY & EXECUTION PLAYBOOK ENGINE
   Tối ưu chiến thuật đi lệnh cho 3 tài khoản thực chiến:
   1. FTMO $10K (2-Step CFD)
   2. The5ers $100K (Summer Plan CFD)
   3. Earn2Trade $100K TCP (TCP100 CME Futures)
   ============================================================================ */
(function () {
  const isEn = () => (window.KZ_LANG ? window.KZ_LANG.get() === "en" : false);

  const ACCOUNTS = {
    ftmo10k: {
      id: "ftmo10k",
      market: "cfd",
      accent: "#A78BFA",
      tagClass: "tag-violet",
      name: "FTMO $10K (2-Step Challenge)",
      shortName: "FTMO $10K · 2 Vòng",
      badge: "CFD / FOREX · 2 VÒNG · STATIC 10%",
      badgeEn: "CFD / FOREX · 2-STEP · 10% STATIC",
      balance: 10000,
      target: 1000,
      targetStep2: 500,
      dailyLimit: 500,
      maxLoss: 1000,
      ddType: "Static (sàn cứng $9,000)",
      ddTypeEn: "Static (fixed $9,000 floor)",
      consistency: 0,
      consistencyLabel: "Không giới hạn (min 4 ngày/vòng)",
      consistencyLabelEn: "None (min 4 trading days/step)",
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
      recommendedProfitCap: 450,
      defenseTriggerLoss: -400,
      finishTriggerProfit: 800,
      instruments: [
        { id: "XAUUSD", label: "XAUUSD (Gold — $10/pip/lot • $100/pt)", valPerUnitPerLot: 100, unitLabel: "Points ($1/oz)", defaultSl: 4 },
        { id: "EURUSD", label: "EURUSD / GBPUSD ($10/pip/lot)", valPerUnitPerLot: 10, unitLabel: "Pips", defaultSl: 15 },
        { id: "USDJPY", label: "USDJPY (~$6.7/pip/lot)", valPerUnitPerLot: 6.7, unitLabel: "Pips", defaultSl: 20 },
        { id: "NAS100", label: "US100 / NAS100 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 25 },
        { id: "US30", label: "US30 ($1/pt/lot CFD)", valPerUnitPerLot: 1, unitLabel: "Points", defaultSl: 50 }
      ],
      roadmap: [
        { step: "Giai đoạn 1: Xây đệm ($0 → +$300)", detail: "Đi chuẩn 0.5% ($50/lệnh), tìm 3 lệnh 2R (+$100/lệnh). Tuyệt đối không nâng lot sớm khi chưa có buffer." },
        { step: "Giai đoạn 2: Tăng tốc kỷ luật (+$300 → +$800)", detail: "Giữ 0.5%–0.75% ($50–$75/lệnh), tối đa 2–3 lệnh/ngày. Chặn lỗ ngày cá nhân ở -$200 (2%), cách xa Hard Daily -$500." },
        { step: "Giai đoạn 3: Về đích Step 1 (+$800 → +$1,000)", detail: "Hạ ngay risk về 0.25%–0.35% ($25–$35/lệnh) để tránh trượt chân phút chót. Đảm bảo đủ tối thiểu 4 ngày giao dịch." },
        { step: "Vòng 2 Verification (Target $500 / 5%)", detail: "Chỉ cần 5 lệnh 2R ở mức risk 0.5% ($50) rải đều ≥ 4 ngày. Không cần gấp — thời gian thi là không giới hạn!" }
      ],
      roadmapEn: [
        { step: "Phase 1: Build Cushion ($0 → +$300)", detail: "Risk 0.5% ($50/trade), aim for three 2R winners (+$100 each). Never scale up before building a cushion." },
        { step: "Phase 2: Disciplined Growth (+$300 → +$800)", detail: "Keep risk at 0.5%–0.75% ($50–$75), max 2–3 trades/day. Hard personal daily stop at -$200 (2%), well inside -$500 DLL." },
        { step: "Phase 3: Finish Line (+$800 → +$1,000)", detail: "Cut risk to 0.25%–0.35% ($25–$35) to protect gains. Verify you have at least 4 distinct trading days." },
        { step: "Step 2 Verification ($500 / 5% Target)", detail: "Just five 2R wins at 0.5% ($50) risk spread across ≥ 4 days. Unlimited time — zero reason to rush." }
      ],
      rulesChecklist: [
        "Đã kiểm tra equity hiện tại: Lỗ ngày + SL lệnh này KHÔNG vượt quá Personal Stop -$200 (cách xa Hard DLL -$500).",
        "Không ôm lệnh qua 05:00 sáng VN (00:00 CE(S)T) khi đang lỗ ảo lớn — dễ dính trượt spread + swap phá Daily Loss.",
        "Nếu đã lên Funded Standard: Kiểm tra lịch ForexFactory — KHÔNG mở/đóng/để dính SL-TP trong khung ±2 phút quanh tin đỏ.",
        "Đúng setup Aurora 1st/2nd Break hoặc vùng cấu trúc chuẩn, có SL cứng & TP 2R rõ ràng trước khi bấm lệnh."
      ],
      rulesChecklistEn: [
        "Verified equity: Today's P&L + this trade's SL stays inside Personal Daily Stop -$200 (safe buffer from -$500 DLL).",
        "Not holding large floating losses across 00:00 CE(S)T rollover where wide spreads + swaps can breach Daily Loss.",
        "If Funded Standard: Checked ForexFactory — NO opening, closing, or SL/TP fills within ±2 min of red news.",
        "Matches Aurora 1st/2nd Break or valid structure with hard SL & clear 2R target before clicking."
      ]
    },

    the5ers100k: {
      id: "the5ers100k",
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
    }
  };

  let activeId = "ftmo10k";
  const checkedMap = { ftmo10k: {}, the5ers100k: {}, e2t100k: {}, e2t_acc100k: {}, e2t_acc50k: {}, e2t_acc25k: {} };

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
    menuBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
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
      : (en ? "NO DAILY LOSS LIMIT" : "KHÔNG CÓ DLL (Chỉ EOD)");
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

  function selectAccount(id) {
    if (!ACCOUNTS[id]) return;
    activeId = id;
    accTabs.forEach((b) => b.classList.toggle("active", b.dataset.stratAcc === id));
    const acc = ACCOUNTS[id];
    populateAccountInputs(acc);
    renderAccountStatic(acc);
    recalc();
  }

  accTabs.forEach((btn) => btn.addEventListener("click", () => selectAccount(btn.dataset.stratAcc)));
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

  selectAccount("ftmo10k");
})();
