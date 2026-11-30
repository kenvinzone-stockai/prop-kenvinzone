/* KENVINZONE PROP HUB — FTMO FUTURES DATA MODULE */
(function () {
  if (!window.KZ_PROP_DATA) return;
  const D = window.KZ_PROP_DATA;
  D.site.lastUpdated = "30/11/2026";
  D.site.affiliateLinks.ftmo = "https://ftmo.com/en/futures/";
  if (!D.coupons.some((c) => c.id === "ftmo-blackfriday-2026")) {
    D.coupons.push({
      id: "ftmo-blackfriday-2026",
      firmId: "ftmo",
      firmName: "FTMO Futures",
      badge: "BLACK FRIDAY · GIẢM TỚI 30%",
      hot: true,
      active: true,
      code: "FTMO26",
      title: "Black Friday FTMO Futures: Giảm 30% ($50K) • 20% ($100K) • 10% ($150K)",
      description: "Áp dụng cho cả 2 dòng Growth ($119→$84/tháng) và Pro ($139→$98/tháng) — miễn phí kích hoạt $0 Activation Fee, chia 90/10, EOD Drawdown khóa vốn gốc.",
      appliesTo: "Growth & Pro ($50K / $100K / $150K)",
      expires: "Ưu đãi Black Friday 2026",
      expiresDate: "",
      note: "⚠️ Lưu ý khu vực: FTMO Futures dành cho trader tại Mỹ (trừ 5 bang: AR, DE, LA, MT, SC) & Quốc tế — hiện CHƯA hỗ trợ cư trú tại Việt Nam."
    });
  }
  D.firms.ftmo = {
    id: "ftmo",
    name: "FTMO Futures",
    tagline: "$0 Activation Fee • EOD Drawdown khóa vốn gốc • Chia 90/10 • Dòng Pro rút 100% lãi (US & Quốc tế)",
    accent: "#A78BFA",
    badgeText: "US / QUỐC TẾ · CHƯA HỖ TRỢ CƯ TRÚ VN",
    founded: "2015 (CH Séc — Mở rộng CME Futures)",
    platforms: ["NinjaTrader", "Tradovate", "TradingView (1 bộ login dùng chung)"],
    markets: "CME, CBOT, NYMEX, COMEX (30 mã Futures, gồm cả Micro Bitcoin MBT & Micro Ether MET)",
    closeTimeCT: "3:10 PM CT (4:10 PM ET)",
    closeTimeVN_Summer: "03:10 sáng (giờ VN, mùa Hè EDT)",
    closeTimeVN_Winter: "04:10 sáng (giờ VN, mùa Đông EST)",
    newsTrading: "Cho phép đánh tin ở mọi giai đoạn (cấm News-Event Concentration đánh bạc lệch hẳn chiến lược chung)",
    copyTrading: "Cho phép copy giữa các TK FTMO Futures của chính bạn (cấm copy tín hiệu bên thứ 3 & hedge chéo)",
    maxAccounts: "Không giới hạn TK Evaluation • Tối đa 3 TK Sim-Funded (tổng $450K) • Tối đa 3 TK Live Funded",
    resetFee: "Growth: $109 / $159 / $219 • Pro: $129 / $189 / $259",
    profitSplit: "90% Trader / 10% FTMO (min rút $20 • Live Funded rút hàng ngày không trần)",
    consistencyRule: "Eval: Growth ≤ 40% | Pro ≤ 50% • GỠ BỎ hoàn toàn khi lên Sim-Funded & Live",
    affiliateInfo: "Chương trình đối tác chính thức của FTMO. ⚠️ Lưu ý: FTMO Futures chấp nhận Mỹ (trừ AR, DE, LA, MT, SC) & Quốc tế, hiện CHƯA mở cho cư trú tại Việt Nam.",
    summaryCompare: {
      drawdown: "EOD Trailing (khóa cứng tại vốn gốc)",
      dll: "Growth: Eval Không / Sim Soft | Pro: Hard Breach",
      consistency: "Eval: 40% (Growth) / 50% (Pro) • Bỏ khi Funded",
      activationFee: "$0 (Miễn phí — tự hủy gói tháng khi đỗ)",
      profitSplit: "90/10 (Growth rút 50% lãi • Pro rút 100% lãi)",
      minDays: "Không cứng (Consistency → ≥3 ngày Growth / ≥2 ngày Pro)",
      closeTime: "3:10 PM CT (4:10 PM ET)",
      news: "Cho phép (tránh News-Event Concentration)",
      maxFunded: "3 TK Sim-Funded ($450K) • 3 Live (chưa mở cư trú VN)"
    },
    traps: [
      { title: "⚠️ Bẫy #1: Việt Nam nằm trong danh sách hạn chế cư trú!", detail: "Khác với mảng FTMO CFD, FTMO Futures hiện KHÔNG cung cấp cho khách hàng cư trú tại Việt Nam. Quỹ phù hợp cho kiều bào / trader Việt đang sinh sống hợp pháp tại Mỹ (trừ 5 bang: AR, DE, LA, MT, SC), châu Âu, Anh, Canada, Nhật, Hàn..." },
      { title: "Bẫy #2: Dòng Pro áp dụng HARD Daily Loss Limit!", detail: "Trong khi Growth không có DLL ở vòng thi và chỉ khóa ngày (Soft) ở Sim-Funded, dòng Pro áp dụng Hard DLL ($1,000 / $1,500 / $2,000) ở CẢ Evaluation lẫn Sim-Funded — chạm là CHÁY TÀI KHOẢN NGAY LẬP TỨC (tính theo equity intraday)." },
      { title: "Bẫy #3: Rút 100% trên dòng Pro dễ tự 'bóp nghẹt' buffer", detail: "Dòng Pro cho phép rút 100% lợi nhuận, nhưng vì Max Drawdown đã khóa cứng tại vốn gốc, nếu bạn rút sạch toàn bộ lãi về sát mốc vốn ban đầu mà không để lại đệm (buffer), tài khoản có thể chạm ngưỡng chấm dứt ngay lập tức." },
      { title: "Bẫy #4: Luật '50% New Profit' & Không có Level 2 (DOM) ở Sim", detail: "Mỗi yêu cầu rút tiền trên Sim-Funded bắt buộc có ít nhất 50% đến từ lãi mới phát sinh trong chu kỳ hiện tại (không rút nhỏ giọt mãi từ lãi cũ). Ngoài ra, vòng Eval & Sim-Funded chỉ có data Level 1 — không mua được Level 2 (DOM) cho tới khi lên Live Funded." }
    ],
    ftmoPricingMatrix: {
      coupons: [
        { id: "none", label: "Giá gốc (Chưa mã)", code: "", note: "Hiển thị giá thuê bao tháng gốc trên ftmo.com/en/futures/ ($0 Activation Fee)." },
        { id: "FTMO26", label: "🔥 Áp mã FTMO26 (Black Friday tới 30%)", code: "FTMO26", note: "Ưu đãi Black Friday FTMO Futures: Giảm 30% ($50K) • 20% ($100K) • 10% ($150K) cho cả Growth & Pro. Tự hủy thuê bao tháng ngay khi pass!" }
      ],
      tracks: [
        {
          id: "growth",
          label: "Growth Track (Luật mềm · Rút 4 ngày)",
          subtitle: "Phí thấp hơn • Không DLL ở vòng thi, Soft DLL ở Sim-Funded • Rút 50% lãi mỗi 4 ngày qualifying • Consistency 40% (chỉ vòng thi).",
          plans: [
            { size: "$50K Growth", price: 119, promoPrice: 84, unit: "/tháng", target: "$3,000", drawdown: "$2,000 (EOD)", dll: "Eval: Không / Sim: $1K Soft", contracts: "5 Mini (Sim: 2→5)", payoutCap: "$2,500 (50% lãi)", qualDays: "4 ngày ≥ $150", activation: "FREE ($0)", resetFee: "$109", popular: true, discounts: { "FTMO26": 30 }, dealBadge: "-30% BF" },
            { size: "$100K Growth", price: 169, promoPrice: 136, unit: "/tháng", target: "$6,000", drawdown: "$3,000 (EOD)", dll: "Eval: Không / Sim: $2K Soft", contracts: "10 Mini (Sim: 4→10)", payoutCap: "$3,000 (50% lãi)", qualDays: "4 ngày ≥ $300", activation: "FREE ($0)", resetFee: "$159", discounts: { "FTMO26": 20 }, dealBadge: "-20% BF" },
            { size: "$150K Growth", price: 229, promoPrice: 207, unit: "/tháng", target: "$9,000", drawdown: "$4,500 (EOD)", dll: "Eval: Không / Sim: $3K Soft", contracts: "15 Mini (Sim: 6→15)", payoutCap: "$4,000 (50% lãi)", qualDays: "4 ngày ≥ $450", activation: "FREE ($0)", resetFee: "$219", discounts: { "FTMO26": 10 }, dealBadge: "-10% BF" }
          ]
        },
        {
          id: "pro",
          label: "Pro Track (Rút 100% lãi · DD rộng 1:1)",
          subtitle: "Drawdown cực rộng ($3K/$4.5K/$6K) • Được rút 100% lãi với trần gấp đôi ($5K–$8K) • Consistency 50% (chỉ Eval) • Lưu ý: Hard DLL!",
          plans: [
            { size: "$50K Pro", price: 139, promoPrice: 98, unit: "/tháng", target: "$3,000", drawdown: "$3,000 (EOD · 1:1)", dll: "$1,000 (Hard Breach)", contracts: "5 Mini (Sim: 2→5)", payoutCap: "$5,000 (100% lãi)", qualDays: "5 ngày ≥ $200", activation: "FREE ($0)", resetFee: "$129", popular: true, discounts: { "FTMO26": 30 }, dealBadge: "-30% BF" },
            { size: "$100K Pro", price: 199, promoPrice: 160, unit: "/tháng", target: "$6,000", drawdown: "$4,500 (EOD)", dll: "$1,500 (Hard Breach)", contracts: "10 Mini (Sim: 4→10)", payoutCap: "$6,000 (100% lãi)", qualDays: "5 ngày ≥ $300", activation: "FREE ($0)", resetFee: "$189", discounts: { "FTMO26": 20 }, dealBadge: "-20% BF" },
            { size: "$150K Pro", price: 269, promoPrice: 243, unit: "/tháng", target: "$9,000", drawdown: "$6,000 (EOD)", dll: "$2,000 (Hard Breach)", contracts: "15 Mini (Sim: 6→15)", payoutCap: "$8,000 (100% lãi)", qualDays: "5 ngày ≥ $500", activation: "FREE ($0)", resetFee: "$259", discounts: { "FTMO26": 10 }, dealBadge: "-10% BF" }
          ]
        }
      ]
    },
    modes: [
      {
        id: "growth",
        label: "Growth Track — Luật mềm, Không DLL vòng thi, Rút mỗi 4 ngày",
        note: "Phù hợp trader ưu tiên độ an toàn (Soft DLL ở Sim-Funded không làm cháy TK) và muốn rút tiền nhanh sau mỗi 4 ngày có lãi. Chia 90/10, rút tối đa 50% lãi mỗi kỳ.",
        plans: [
          { size: "$50,000 Growth", listPrice: "$119/tháng", target: "$3,000", drawdown: "$2,000 (EOD)", dll: "Eval: Không / Sim: $1K Soft", contracts: "5 Mini (Sim: 2→5)", payoutReq: "4 ngày ≥ $150 (50% lãi)", payoutCap: "$2,500 / lần", resetPrice: "$109" },
          { size: "$100,000 Growth", listPrice: "$169/tháng", target: "$6,000", drawdown: "$3,000 (EOD)", dll: "Eval: Không / Sim: $2K Soft", contracts: "10 Mini (Sim: 4→10)", payoutReq: "4 ngày ≥ $300 (50% lãi)", payoutCap: "$3,000 / lần", resetPrice: "$159" },
          { size: "$150,000 Growth", listPrice: "$229/tháng", target: "$9,000", drawdown: "$4,500 (EOD)", dll: "Eval: Không / Sim: $3K Soft", contracts: "15 Mini (Sim: 6→15)", payoutReq: "4 ngày ≥ $450 (50% lãi)", payoutCap: "$4,000 / lần", resetPrice: "$219" }
        ]
      },
      {
        id: "pro",
        label: "Pro Track — Drawdown rộng (1:1 ở $50K), Rút 100% lãi, Trần gấp đôi",
        note: "Dành cho trader kỷ luật cao: Max Drawdown rộng tới $3,000–$6,000, Consistency Eval 50% (chỉ cần 2 ngày pass), rút 100% lãi với trần $5K–$8K. Chú ý: Hard DLL chạm là rớt ngay!",
        plans: [
          { size: "$50,000 Pro", listPrice: "$139/tháng", target: "$3,000", drawdown: "$3,000 (EOD)", dll: "$1,000 (Hard)", contracts: "5 Mini (Sim: 2→5)", payoutReq: "5 ngày ≥ $200 (100% lãi)", payoutCap: "$5,000 / lần", resetPrice: "$129" },
          { size: "$100,000 Pro", listPrice: "$199/tháng", target: "$6,000", drawdown: "$4,500 (EOD)", dll: "$1,500 (Hard)", contracts: "10 Mini (Sim: 4→10)", payoutReq: "5 ngày ≥ $300 (100% lãi)", payoutCap: "$6,000 / lần", resetPrice: "$189" },
          { size: "$150,000 Pro", listPrice: "$269/tháng", target: "$9,000", drawdown: "$6,000 (EOD)", dll: "$2,000 (Hard)", contracts: "15 Mini (Sim: 6→15)", payoutReq: "5 ngày ≥ $500 (100% lãi)", payoutCap: "$8,000 / lần", resetPrice: "$259" }
        ]
      }
    ],
    ftmoScaling: [
      { tier: "$50K Sim-Funded", levels: ["Lãi $0–$999: 2 Minis (20 Micros)", "Lãi $1,000–$1,999: 3 Minis (30 Micros)", "Lãi ≥ $2,000: 5 Minis (50 Micros)"] },
      { tier: "$100K Sim-Funded", levels: ["Lãi $0–$999: 4 Minis (40 Micros)", "Lãi $1,000–$1,999: 5 Minis (50 Micros)", "Lãi $2,000–$2,999: 8 Minis (80 Micros)", "Lãi ≥ $3,000: 10 Minis (100 Micros)"] },
      { tier: "$150K Sim-Funded", levels: ["Lãi $0–$999: 6 Minis (60 Micros)", "Lãi $1,000–$1,999: 8 Minis (80 Micros)", "Lãi $2,000–$2,999: 10 Minis (100 Micros)", "Lãi $3,000–$4,499: 12 Minis (120 Micros)", "Lãi ≥ $4,500: 15 Minis (150 Micros)"] }
    ],
    payoutDetails: [
      "Tỷ lệ chia lợi nhuận 90/10 trên cả Growth & Pro; mức rút tối thiểu cực thấp chỉ $20/lần; gỡ bỏ hoàn toàn Consistency Rule khi lên Funded.",
      "Yêu cầu ít nhất 50% số tiền rút mỗi lần phải là lãi mới kiếm được trong chu kỳ rút hiện tại (không rút nhỏ giọt từ lãi cũ).",
      "Cổng thanh toán đa dạng: Wise, Revolut / Bank Wire, Visa Direct, Mastercard Send (không dùng cho Mỹ) và Crypto (BTC, ETH, LTC, USDC, USDT tùy khu vực).",
      "Lên Live Funded Account (theo lời mời, tối đa 3 TK): Vốn khởi điểm = Max DD ($2K–$6K), bỏ DLL, sau khi vượt Safety Net 1 lần được RÚT HÀNG NGÀY (Daily Payout) 90/10 KHÔNG TRẦN!"
    ],
    platformGuide: {
      dataFeed: "Hạ tầng NinjaTrader / Tradovate tích hợp sẵn TradingView (1 bộ tài khoản dùng chung cả 3 nền tảng; không hỗ trợ Rithmic, Quantower hay ProjectX).",
      bestPick: "TradingView (nếu đã quen chart & Aurora V12.2) hoặc Tradovate / NinjaTrader Desktop. Hỗ trợ 30 mã CME gồm cả Micro Bitcoin (MBT) & Micro Ether (MET).",
      commissionEst: "Phí FTMO cực minh bạch: $0.50/chiều (Mini/Standard) • $0.20/chiều (Micro) + phí sàn Exchange & NFA tiêu chuẩn.",
      liveDataFee: "Eval & Sim-Funded: Miễn phí data Level 1 (ký CME Non-Pro Self-Attestation; không mua được Level 2 DOM). Lên Live Funded: FTMO BAO TOÀN BỘ phí data CME gồm cả Level 2 (DOM)!"
    }
  };
})();
