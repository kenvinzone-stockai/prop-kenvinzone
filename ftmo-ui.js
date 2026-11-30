/* KENVINZONE PROP HUB — FTMO FUTURES UI, SIMULATOR & BILINGUAL ENGINE */
(function () {
  if (!window.KZ_PROP_DATA || !window.KZ_PROP_DATA.firms.ftmo) return;
  const isEn = () => (window.KZ_LANG ? window.KZ_LANG.get() === "en" : false);
  const T = (k, vars) => (window.KZ_LANG ? window.KZ_LANG.t(k, vars) : k);

  /* Inject Strategy Desk link into header nav & footer on index.html and coupons.html */
  const mainNav = document.getElementById("mainNav");
  if (mainNav && !mainNav.querySelector('a[href="strategy.html"]')) {
    const a = document.createElement("a");
    a.href = "strategy.html";
    a.setAttribute("data-i18n", "nav.strategy");
    a.style.cssText = "color:var(--kz-cyan);font-weight:700";
    a.textContent = "🎯 Chiến thuật";
    const guideLink = mainNav.querySelector('a[href="guide.html"]');
    if (guideLink) mainNav.insertBefore(a, guideLink);
    else mainNav.appendChild(a);
  }
  const footerLinks = document.querySelector(".kz-footer .footer-grid > div:last-child");
  if (footerLinks && !footerLinks.querySelector('a[href="strategy.html"]')) {
    const fa = document.createElement("a");
    fa.href = "strategy.html";
    fa.setAttribute("data-i18n", "nav.strategy");
    fa.style.color = "var(--kz-cyan)";
    fa.textContent = "🎯 Chiến thuật";
    footerLinks.insertBefore(fa, footerLinks.firstChild);
  }

  const EXTRA_EN_UI = {
    "nav.compare": "Compare 4 Firms",
    "nav.strategy": "🎯 Playbook",
    "rail.compare": "01 · Compare 4 Firms",
    "ticker.ftmo": "<span class=\"kz-ticker-dot\" style=\"background:var(--kz-violet)\"></span><strong>FTMO FUTURES:</strong> Code <span class=\"mono\" style=\"color:var(--kz-violet)\">FTMO26</span> up to 30% OFF ($0 Activation • 90/10 Split • US & Global)",
    "hero.title": "Complete Futures Prop Firm Guide <br /><span class=\"grad-cyan\">Bulenox</span> · <span class=\"grad-gold\">Earn2Trade</span> · <span style=\"color:var(--kz-green)\">Topstep</span> · <span style=\"color:var(--kz-violet)\">FTMO Futures</span>",
    "hero.panelBadge": "Top 4 Futures Firms",
    "hero.qfFtmoSub": "Growth & Pro • $0 Activation • 90/10 Split (US & Global)",
    "hero.qfFtmoPill": "US/Global · -30%",
    "s1.title": "Quick Rule Comparison Across All 4 Firms",
    "calc.consOpt5": "FTMO Futures Growth Eval — 40% Limit",
    "calc.consOpt6": "FTMO Futures Pro Eval — 50% Limit",
    "clk.tsBadge": "TOPSTEP & FTMO FUTURES — EARLIEST",
    "clk.tsDesc": "VN Time (UTC+7): <strong>03:10 AM</strong> (US Summer) • <strong>04:10 AM</strong> (US Winter). Topstep auto-flattens at 3:08 PM CT; FTMO Futures closes at 4:10 PM ET (3:10 PM CT).",
    "au.desc": "90% of traders fail Bulenox, Earn2Trade, Topstep, or FTMO Futures not from lack of knowledge, but from <strong>emotional entries</strong> that trigger Intraday Trailing Drawdown or Hard DLL breaches.",
    "cp.title": "Live <span class=\"grad-gold\">Coupon Codes & Real Prices</span> for Top 4 Futures Firms",
    "cp.tipFtmoTitle": "$0 Activation + Use Code FTMO26 (-30%)",
    "cp.tipFtmoDesc": "$50K Growth ($84) & Pro ($98) get the deepest -30% Black Friday cut with FTMO26, $0 activation fee, and auto-cancel upon passing. Note: Not available to Vietnam residents — ideal for US & Global traders.",
    "ft.disclaimer": "Disclaimer: Prop firm rules (Bulenox, Earn2Trade, Topstep, FTMO Futures) may change anytime. Always verify live terms on the firm's official site before purchasing. Some links are Affiliate Links that help keep this hub free.",
    "ft.couponMain": "<strong style=\"color:var(--kz-strong)\">KENVINZONE COUPON HUB</strong> · Verified discount codes for Bulenox, Earn2Trade, Topstep & FTMO Futures."
  };

  function translateFtmoEn(enData) {
    if (!enData || !enData.firms || !enData.firms.ftmo || enData._ftmoEnDone) return enData;
    enData._ftmoEnDone = true;
    if (!enData.coupons.some((c) => c.id === "ftmo-blackfriday-2026")) {
      enData.coupons.push({
        id: "ftmo-blackfriday-2026",
        firmId: "ftmo",
        firmName: "FTMO Futures",
        badge: "BLACK FRIDAY · UP TO 30% OFF",
        hot: true,
        active: true,
        code: "FTMO26",
        title: "FTMO Futures Black Friday: 30% OFF ($50K) • 20% OFF ($100K) • 10% OFF ($150K)",
        description: "Applies to both Growth ($119→$84/mo) and Pro ($139→$98/mo) — $0 Activation Fee, 90/10 profit split, EOD Trailing Drawdown locking at initial capital.",
        appliesTo: "Growth & Pro ($50K / $100K / $150K)",
        expires: "Black Friday 2026 Promo",
        expiresDate: "",
        note: "⚠️ Region note: Accepts US (except AR, DE, LA, MT, SC) & Global traders — currently NOT available for Vietnam residents."
      });
    }
    const ft = enData.firms.ftmo;
    ft.tagline = "$0 Activation Fee • EOD Drawdown Locks at Initial Capital • 90/10 Split • Pro 100% Withdrawable (US & Global)";
    ft.badgeText = "US / GLOBAL · NOT AVAILABLE IN VIETNAM";
    ft.platforms = ["NinjaTrader", "Tradovate", "TradingView (single shared login)"];
    ft.closeTimeVN_Summer = "03:10 AM ICT (Summer) / 04:10 AM (Winter)";
    ft.newsTrading = "Allowed across all stages (no News-Event Concentration outside your normal strategy)";
    ft.copyTrading = "Allowed across your own FTMO Futures accounts (no third-party signals or cross-account hedging)";
    ft.maxAccounts = "Unlimited Evaluations • Max 3 Sim-Funded ($450K total) • Max 3 Live Funded Accounts";
    ft.resetFee = "Growth: $109 / $159 / $219 • Pro: $129 / $189 / $259";
    ft.profitSplit = "90% Trader / 10% FTMO ($20 min • Live Funded offers Daily Payouts with no cap)";
    ft.affiliateInfo = "Official FTMO partner program. ⚠️ Note: Accepts US (except AR, DE, LA, MT, SC) & Global — currently restricted for Vietnam residents.";
    ft.summaryCompare = {
      drawdown: "EOD Trailing (locks permanently at initial capital)",
      dll: "Growth: Eval None / Sim Soft | Pro: Hard Breach",
      consistency: "Eval: 40% (Growth) / 50% (Pro) • Removed when Funded",
      activationFee: "$0 (Free — subscription auto-cancels on pass)",
      profitSplit: "90/10 (Growth 50% withdrawable • Pro 100%)",
      minDays: "No hard min (Consistency → ≥3d Growth / ≥2d Pro)",
      closeTime: "3:10 PM CT (4:10 PM ET)",
      news: "Allowed (avoid News-Event Concentration)",
      maxFunded: "3 Sim-Funded ($450K) • 3 Live (VN restricted)"
    };
    ft.traps = [
      { title: "⚠️ Trap #1: Vietnam Is on the Restricted Residency List!", detail: "Unlike FTMO CFDs, FTMO Futures is currently NOT offered to clients residing in Vietnam. Ideal for US (except AR, DE, LA, MT, SC), EU, UK, Canada, and other eligible global residents." },
      { title: "Trap #2: Pro Track Enforces a HARD Daily Loss Limit!", detail: "While Growth has no eval DLL and only a Soft daily pause in Sim-Funded, Pro enforces a Hard DLL ($1,000 / $1,500 / $2,000) in BOTH Evaluation and Sim-Funded — touching it intraday terminates the account immediately." },
      { title: "Trap #3: 100% Withdrawal on Pro Can Drain Your Buffer", detail: "Pro lets you withdraw 100% of simulated profits, but since Max Drawdown locks at Initial Capital, withdrawing down to $0 profit leaves zero cushion and can breach the account." },
      { title: "Trap #4: '50% New Profit' Payout Rule & No Level 2 DOM in Sim", detail: "At least 50% of every Sim-Funded payout must come from new profit earned in the current cycle. Also, Eval & Sim-Funded include Level 1 data only — Level 2 (DOM) is only included once invited to Live Funded." }
    ];
    ft.ftmoPricingMatrix.coupons = [
      { id: "none", label: "Retail Price (No Code)", code: "", note: "Showing standard monthly subscription prices on ftmo.com/en/futures/ ($0 Activation Fee)." },
      { id: "FTMO26", label: "🔥 Apply FTMO26 (Black Friday up to 30%)", code: "FTMO26", note: "FTMO Futures Black Friday: 30% OFF ($50K) • 20% OFF ($100K) • 10% OFF ($150K) on Growth & Pro. Auto-cancels on pass!" }
    ];
    ft.ftmoPricingMatrix.tracks[0].label = "Growth Track (Softer Rules · 4-Day Payouts)";
    ft.ftmoPricingMatrix.tracks[0].subtitle = "Lower monthly fee • No Eval DLL, Soft DLL in Sim-Funded • Withdraw 50% of profit every 4 qualifying days • 40% Eval consistency.";
    ft.ftmoPricingMatrix.tracks[1].label = "Pro Track (100% Withdrawable · 1:1 DD on $50K)";
    ft.ftmoPricingMatrix.tracks[1].subtitle = "Wider Max Drawdown ($3K/$4.5K/$6K) • Withdraw 100% of profits with 2x caps ($5K–$8K) • 50% Eval consistency • Note: Hard DLL!";
    ft.ftmoPricingMatrix.tracks.forEach((tr) => {
      tr.plans.forEach((p) => {
        p.unit = "/mo";
        p.dll = p.dll.replace("Eval: Không / Sim:", "Eval: None / Sim:");
        p.payoutCap = p.payoutCap.replace("lãi", "profit");
        p.qualDays = p.qualDays.replace("ngày", "days");
      });
    });
    ft.modes[0].label = "Growth Track — Softer Rules, No Eval DLL, 4-Day Payout Cycle";
    ft.modes[0].note = "Best for traders wanting safety (Soft DLL in Sim-Funded never blows the account) and faster 4-day payout cycles. 90/10 split, 50% profit withdrawable.";
    ft.modes[1].label = "Pro Track — Wider Drawdown (1:1 on $50K), 100% Withdrawable, 2x Caps";
    ft.modes[1].note = "Built for disciplined traders: $3K–$6K Max Drawdown, 50% Eval consistency (pass in 2 days), 100% withdrawable up to $5K–$8K/request. Warning: Hard DLL!";
    ft.modes.forEach((m) => {
      m.plans.forEach((p) => {
        p.listPrice = p.listPrice.replace("/tháng", "/mo");
        p.dll = p.dll.replace("Eval: Không / Sim:", "Eval: None / Sim:");
        p.payoutReq = p.payoutReq.replace("ngày", "days").replace("lãi", "profit");
        p.payoutCap = p.payoutCap.replace("/ lần", "/ request");
      });
    });
    ft.ftmoScaling = [
      { tier: "$50K Sim-Funded", levels: ["Profit $0–$999: 2 Minis (20 Micros)", "Profit $1,000–$1,999: 3 Minis (30 Micros)", "Profit ≥ $2,000: 5 Minis (50 Micros)"] },
      { tier: "$100K Sim-Funded", levels: ["Profit $0–$999: 4 Minis (40 Micros)", "Profit $1,000–$1,999: 5 Minis (50 Micros)", "Profit $2,000–$2,999: 8 Minis (80 Micros)", "Profit ≥ $3,000: 10 Minis (100 Micros)"] },
      { tier: "$150K Sim-Funded", levels: ["Profit $0–$999: 6 Minis (60 Micros)", "Profit $1,000–$1,999: 8 Minis (80 Micros)", "Profit $2,000–$2,999: 10 Minis (100 Micros)", "Profit $3,000–$4,499: 12 Minis (120 Micros)", "Profit ≥ $4,500: 15 Minis (150 Micros)"] }
    ];
    ft.payoutDetails = [
      "90/10 profit split on both Growth & Pro; ultra-low $20 minimum withdrawal; Consistency Rule completely removed once funded.",
      "At least 50% of each Sim-Funded payout request must come from newly earned profit in the current payout cycle.",
      "Payout rails: Wise, Revolut / Bank Wire, Visa Direct, Mastercard Send (non-US), and Crypto (BTC, ETH, LTC, USDC, USDT by region).",
      "Live Funded Account (invitation-only, max 3): Starts with Initial Capital = Max DD ($2K–$6K), no DLL; after clearing the 1-time Safety Net, enjoy DAILY 90/10 payouts with NO CAP!"
    ];
    ft.platformGuide = {
      dataFeed: "NinjaTrader / Tradovate backend with native TradingView integration (shared login across all 3; no Rithmic, Quantower, or ProjectX).",
      bestPick: "TradingView (ideal with Aurora V12.2) or Tradovate / NinjaTrader Desktop. 30 CME instruments including Micro Bitcoin (MBT) & Micro Ether (MET).",
      commissionEst: "Transparent FTMO clearing: $0.50/side (Mini/Standard) • $0.20/side (Micro) + standard CME Exchange & NFA fees.",
      liveDataFee: "Eval & Sim-Funded: Level 1 live data included (sign CME Non-Pro Self-Attestation; no Level 2 DOM). Live Funded: FTMO covers CME data INCLUDING Level 2 (DOM)!"
    };
    return enData;
  }

  if (window.KZ_LANG) {
    const origGetData = window.KZ_LANG.getData;
    window.KZ_LANG.getData = () => {
      const d = origGetData();
      return isEn() ? translateFtmoEn(d) : d;
    };
    const origApply = window.KZ_LANG.apply;
    const viExtraCache = new Map();
    function applyExtraTranslations() {
      const en = isEn();
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const k = el.getAttribute("data-i18n");
        if (!EXTRA_EN_UI[k]) return;
        if (!viExtraCache.has(el)) viExtraCache.set(el, el.textContent);
        el.textContent = en ? EXTRA_EN_UI[k] : viExtraCache.get(el);
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const k = el.getAttribute("data-i18n-html");
        if (!EXTRA_EN_UI[k]) return;
        if (!viExtraCache.has(el)) viExtraCache.set(el, el.innerHTML);
        el.innerHTML = en ? EXTRA_EN_UI[k] : viExtraCache.get(el);
      });
      document.querySelectorAll("[data-i18n-label]").forEach((el) => {
        const k = el.getAttribute("data-i18n-label");
        if (!EXTRA_EN_UI[k]) return;
        const ak = k + "::vi";
        if (!viExtraCache.has(ak)) viExtraCache.set(ak, el.getAttribute("data-label") || "");
        el.setAttribute("data-label", en ? EXTRA_EN_UI[k] : viExtraCache.get(ak));
      });
    }
    window.KZ_LANG.apply = () => { origApply(); applyExtraTranslations(); };
    applyExtraTranslations();
  }

  function copyCode(code, e) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).catch(() => {});
    let t = document.getElementById("kzToast");
    if (!t) { t = document.createElement("div"); t.id = "kzToast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = T("copied") + code;
    t.classList.add("show");
    clearTimeout(window.__kzFtmoToast);
    window.__kzFtmoToast = setTimeout(() => t.classList.remove("show"), 2600);
    if (e) window.dispatchEvent(new CustomEvent("kz:sparkle", { detail: { x: e.clientX, y: e.clientY } }));
  }

  function patchComparisonTable() {
    const tbody = document.getElementById("compareTableBody");
    if (!tbody) return;
    const data = window.KZ_LANG ? window.KZ_LANG.getData() : window.KZ_PROP_DATA;
    const ftmo = data.firms.ftmo;
    if (!ftmo) return;
    const keys = ["drawdown", "dll", "consistency", "activationFee", "profitSplit", "minDays", "closeTime", "news", "maxFunded"];
    Array.from(tbody.querySelectorAll("tr")).forEach((tr, idx) => {
      const existing = tr.querySelector("td[data-ftmo-col]");
      const val = ftmo.summaryCompare[keys[idx]] || "";
      if (existing) existing.textContent = val;
      else if (tr.children.length === 4) {
        const td = document.createElement("td");
        td.setAttribute("data-ftmo-col", "1");
        td.textContent = val;
        tr.appendChild(td);
      }
    });
  }

  const ftmoSim = { track: "growth", coupon: "FTMO26" };
  let ftmoModeIdx = 0;

  function renderFtmoPricingShowcase() {
    const data = window.KZ_LANG ? window.KZ_LANG.getData() : window.KZ_PROP_DATA;
    const firm = data.firms.ftmo;
    const mx = firm.ftmoPricingMatrix;
    const affUrl = data.site.affiliateLinks.ftmo || "https://ftmo.com/en/futures/";
    const track = mx.tracks.find((t) => t.id === ftmoSim.track) || mx.tracks[0];
    const activeCoupon = mx.coupons.find((c) => c.id === ftmoSim.coupon) || mx.coupons[0];
    const en = isEn();

    const cardsHtml = track.plans.map((p) => {
      const pct = ftmoSim.coupon === "none" ? 0 : (p.discounts && p.discounts[ftmoSim.coupon]) || 0;
      const hasDiscount = pct > 0;
      const finalPrice = hasDiscount ? (p.promoPrice || Math.round(p.price * (1 - pct / 100))) : p.price;
      const saved = p.price - finalPrice;
      return `
        <div class="bx-plan-card ${p.popular ? "is-popular" : ""}" data-tilt-card>
          ${p.popular ? `<div class="bx-popular-ribbon">${T("simRecommend")}</div>` : ""}
          <div class="bx-plan-top">
            <div class="bx-plan-size mono">${p.size}</div>
            ${hasDiscount ? `<span class="tag tag-rose bx-disc-badge">${p.dealBadge || "-" + pct + "%"}</span>` : `<span class="tag tag-violet">${T("simRetailTag")}</span>`}
          </div>
          <div class="bx-price-stage">
            ${hasDiscount ? `<div class="bx-price-old mono">$${p.price.toFixed(2)}</div>` : `<div class="bx-price-old-spacer"></div>`}
            <div class="bx-price-now-row">
              <span class="bx-price-now mono" style="color:var(--kz-violet)" data-roll-price="${finalPrice.toFixed(2)}" data-orig-price="${p.price.toFixed(2)}">$${finalPrice.toFixed(2)}</span>
              <span class="bx-price-unit">${p.unit}</span>
            </div>
            ${hasDiscount ? `<div class="bx-save-pill">${T("simSave", { saved: saved.toFixed(2), code: activeCoupon.code })}</div>` : `<div class="bx-save-pill muted">${en ? "Toggle FTMO26 above for up to 30% Black Friday savings!" : "Bật mã FTMO26 ở trên để giảm tới 30% Black Friday!"}</div>`}
          </div>
          <ul class="bx-spec-list">
            <li><span>${T("simTarget")}</span><strong class="mono" style="color:var(--kz-green)">${p.target}</strong></li>
            <li><span>${T("simEodDrawdown")}</span><strong class="mono">${p.drawdown}</strong></li>
            <li><span>${T("simDll")}</span><strong class="mono" style="color:${p.dll.includes("Hard") ? "var(--kz-rose)" : "var(--kz-strong)"}">${p.dll}</strong></li>
            <li><span>${T("simContracts")}</span><strong>${p.contracts}</strong></li>
            <li><span>${en ? "Payout Cap" : "Trần rút / lần"}</span><strong class="mono" style="color:var(--kz-gold)">${p.payoutCap}</strong></li>
            <li><span>${T("simActivation")}</span><strong class="mono" style="color:var(--kz-green)">${p.activation}</strong></li>
          </ul>
          <div class="bx-plan-actions">
            ${hasDiscount ? `<button type="button" class="kz-cta kz-cta-gold ftmo-copy-btn" data-copy-code="${activeCoupon.code}" style="flex:1;padding:9px 10px;font-size:12.5px">${T("copyShort")}${activeCoupon.code}</button>` : ""}
            <a href="${affUrl}" target="_blank" rel="noopener noreferrer" class="kz-cta kz-cta-cyan" style="flex:1;padding:9px 10px;font-size:12.5px">${T("register")}</a>
          </div>
        </div>`;
    }).join("");

    return `
      <div class="bx-showcase" data-sim-firm="ftmo" style="border-color:rgba(167,139,250,.42)">
        <div class="bx-showcase-head">
          <div>
            <span class="tag tag-violet" style="margin-bottom:6px">${en ? "⚡ FTMO FUTURES · BLACK FRIDAY UP TO 30% OFF (CODE: FTMO26)" : "⚡ FTMO FUTURES · BLACK FRIDAY TỚI 30% (MÃ FTMO26)"}</span>
            <h4 style="margin:0;font-size:19px;font-weight:800;color:var(--kz-strong)">${en ? "Pick Growth / Pro Track & Apply Code FTMO26 ($0 Activation)" : "Chọn Growth / Pro Track & Áp Mã FTMO26 ($0 Activation Fee)"}</h4>
          </div>
          <span class="tag tag-rose" style="font-size:11px">${en ? "⚠️ US & Global (VN Restricted)" : "⚠️ Mỹ & Quốc tế (Chưa mở cư trú VN)"}</span>
        </div>
        <div class="bx-track-tabs">
          ${mx.tracks.map((t) => `<button type="button" class="mode-pill ${t.id === ftmoSim.track ? "active" : ""}" data-ftmo-action="track" data-val="${t.id}">${t.label}</button>`).join("")}
        </div>
        <p style="margin:0 0 14px;font-size:13px;color:var(--kz-muted)">💡 ${track.subtitle}</p>
        <div class="bx-coupon-bar">
          <div class="bx-coupon-bar-label">${en ? "Test Black Friday Promo Code:" : "Chọn mã giảm giá Black Friday:"}</div>
          <div class="bx-coupon-pills">
            ${mx.coupons.map((c) => `<button type="button" class="bx-coupon-pill ${c.id === ftmoSim.coupon ? "active" : ""}" data-ftmo-action="coupon" data-val="${c.id}">${c.label}</button>`).join("")}
          </div>
          <div class="bx-coupon-note">${activeCoupon.note}</div>
        </div>
        <div class="bx-cards-grid cols-3">${cardsHtml}</div>
      </div>`;
  }

  function bindFtmoShowcaseEvents(rootEl, rerenderFn) {
    rootEl.querySelectorAll("[data-ftmo-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const act = btn.getAttribute("data-ftmo-action");
        const val = btn.getAttribute("data-val");
        let sparkle = false;
        if (act === "track") ftmoSim.track = val;
        if (act === "coupon") { sparkle = val !== "none" && val !== ftmoSim.coupon; ftmoSim.coupon = val; }
        rerenderFn();
        window.dispatchEvent(new CustomEvent("kz:price-roll"));
        if (sparkle) window.dispatchEvent(new CustomEvent("kz:sparkle", { detail: { x: e.clientX, y: e.clientY } }));
      });
    });
    rootEl.querySelectorAll(".ftmo-copy-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => copyCode(btn.getAttribute("data-copy-code"), e));
    });
  }

  function renderFtmoExplorer() {
    const container = document.getElementById("firmExplorerContent");
    if (!container) return;
    const data = window.KZ_LANG ? window.KZ_LANG.getData() : window.KZ_PROP_DATA;
    const firm = data.firms.ftmo;
    const mode = firm.modes[ftmoModeIdx] || firm.modes[0];
    const affUrl = data.site.affiliateLinks.ftmo || "https://ftmo.com/en/futures/";
    const en = isEn();

    const headers = `<th>${T("tblPlan")}</th><th>${T("tblMonthly")}</th><th>${T("tblTarget")}</th><th>${T("tblEodDrawdown")}</th><th>${T("tblDll")}</th><th>${T("tblMaxContracts")}</th><th>${en ? "Payout Requirement" : "Điều kiện rút (Sim)"}</th><th>${en ? "Payout Cap" : "Trần rút / lần"}</th><th>${T("tblResetFee")}</th>`;
    const bodyRows = mode.plans.map((p) => `<tr><td class="col-label mono">${p.size}</td><td class="mono">${p.listPrice}</td><td class="mono" style="color:var(--kz-green);font-weight:700">${p.target}</td><td class="mono">${p.drawdown}</td><td class="mono" style="color:${p.dll.includes("Hard") ? "var(--kz-rose);font-weight:700" : "var(--kz-text)"}">${p.dll}</td><td>${p.contracts}</td><td>${p.payoutReq}</td><td class="mono" style="color:var(--kz-gold);font-weight:700">${p.payoutCap}</td><td class="mono">${p.resetPrice}</td></tr>`).join("");

    const scalingHtml = `<div style="margin-top:22px"><h4 style="margin:0 0 4px;font-size:15px;color:var(--kz-strong)">${en ? "📈 FTMO Futures Sim-Funded Scaling Plan (Adjusts next session by EOD profit)" : "📈 Bảng Scaling Plan trên FTMO Sim-Funded (Mở khóa theo lãi EOD ngày hôm sau)"}</h4><p style="margin:0 0 10px;font-size:12.5px;color:var(--kz-muted)">💡 ${en ? "Applies equally to Growth & Pro Sim-Funded accounts (1 Mini = 10 Micros). Live Funded accounts unlock full 5 / 10 / 15 Minis." : "Áp dụng chung cho cả Growth & Pro trên Sim-Funded (1 Mini = 10 Micros). Lên Live Funded được mở full 5 / 10 / 15 Minis."}</p><div class="scaling-grid">${firm.ftmoScaling.map((s) => `<div class="scaling-box"><h5 class="mono" style="color:var(--kz-violet)">${s.tier}</h5><ul>${s.levels.map((l) => `<li>${l}</li>`).join("")}</ul></div>`).join("")}</div></div>`;

    container.innerHTML = `<div class="card"><div class="firm-header-box"><div><span class="tag tag-violet" style="margin-bottom:8px">${firm.badgeText}</span><h3 style="margin:0;font-size:26px;font-weight:800;color:var(--kz-strong)">${firm.name}</h3><p style="margin:4px 0 0;color:var(--kz-muted);font-size:14px">${firm.tagline}</p></div><div style="display:flex;flex-wrap:wrap;gap:10px"><a href="${affUrl}" target="_blank" rel="noopener noreferrer" class="kz-cta kz-cta-cyan">${T("registerFirm", { firm: firm.name })}</a><a href="coupons.html?firm=ftmo" class="kz-cta kz-cta-gold">${T("getCouponFirm", { firm: firm.name })}</a></div></div><div class="firm-meta-grid"><div class="meta-tile"><div class="meta-tile-label">${T("closeTimeLabel")}</div><div class="meta-tile-val mono" style="color:var(--kz-gold)">${firm.closeTimeCT}</div><div style="font-size:11.5px;color:var(--kz-muted);margin-top:3px">${firm.closeTimeVN_Summer}</div></div><div class="meta-tile"><div class="meta-tile-label">${T("profitSplitLabel")}</div><div class="meta-tile-val">${firm.profitSplit}</div></div><div class="meta-tile"><div class="meta-tile-label">${T("resetFeeLabel")}</div><div class="meta-tile-val">${firm.resetFee}</div></div><div class="meta-tile"><div class="meta-tile-label">${T("maxAccLabel")}</div><div class="meta-tile-val">${firm.maxAccounts}</div></div></div>${renderFtmoPricingShowcase()}<div class="mode-pills" style="margin-top:24px">${firm.modes.map((m, idx) => `<button type="button" class="mode-pill ${idx === ftmoModeIdx ? "active" : ""}" data-ftmo-mode="${idx}">${m.label}</button>`).join("")}</div><p style="margin:0 0 14px;font-size:13.5px;color:var(--kz-text2)">💡 ${mode.note}</p><div class="table-wrap"><table class="prop-table"><thead><tr>${headers}</tr></thead><tbody>${bodyRows}</tbody></table></div>${scalingHtml}<div style="margin-top:24px"><h4 style="margin:0;font-size:16px;font-weight:800;color:var(--kz-strong)">${T("trapsHeading", { firm: firm.name })}</h4><div class="traps-grid">${firm.traps.map((t) => `<div class="trap-card"><h4>${t.title}</h4><p>${t.detail}</p></div>`).join("")}</div></div><div class="info-split-grid"><div class="meta-tile" style="padding:18px"><div class="meta-tile-label" style="color:var(--kz-green)">${T("payoutHeading")}</div><ul class="bullet-list">${firm.payoutDetails.map((d) => `<li>${d}</li>`).join("")}</ul></div><div class="meta-tile" style="padding:18px"><div class="meta-tile-label" style="color:var(--kz-cyan)">${T("techHeading")}</div><ul class="bullet-list"><li><strong>${T("lblPlatforms")}</strong> ${firm.platforms.join(", ")}</li><li><strong>${T("lblNews")}</strong> ${firm.newsTrading}</li><li><strong>${T("lblCopy")}</strong> ${firm.copyTrading}</li><li><strong>${T("lblAff")}</strong> ${firm.affiliateInfo}</li></ul></div></div><div class="meta-tile platform-guide-box" style="padding:18px;margin-top:16px"><div class="meta-tile-label" style="color:var(--kz-gold)">${T("platformGuideHeading")}</div><div class="platform-guide-grid"><div class="pg-item"><strong>${T("lblDataFeed")}</strong> <span>${firm.platformGuide.dataFeed}</span></div><div class="pg-item"><strong>${T("lblBestPick")}</strong> <span>${firm.platformGuide.bestPick}</span></div><div class="pg-item"><strong>${T("lblCommEst")}</strong> <span>${firm.platformGuide.commissionEst}</span></div><div class="pg-item"><strong>${T("lblLiveDataFee")}</strong> <span>${firm.platformGuide.liveDataFee}</span></div></div></div></div>`;

    container.querySelectorAll("[data-ftmo-mode]").forEach((btn) => {
      btn.addEventListener("click", () => { ftmoModeIdx = Number(btn.getAttribute("data-ftmo-mode")) || 0; renderFtmoExplorer(); });
    });
    bindFtmoShowcaseEvents(container, renderFtmoExplorer);
  }

  function patchConsistencyCalc() {
    const firmSel = document.getElementById("calcConsFirm");
    const bestDayIn = document.getElementById("calcBestDay");
    const totalProfitIn = document.getElementById("calcTotalProfit");
    const outBox = document.getElementById("calcConsResult");
    if (!firmSel || !bestDayIn || !totalProfitIn || !outBox) return;
    const ftmoRules = { ftmo_40: { name: "FTMO Futures Growth (40%)", limit: 0.4 }, ftmo_50: { name: "FTMO Futures Pro (50%)", limit: 0.5 } };
    function updateFtmoCons() {
      const rule = ftmoRules[firmSel.value];
      if (!rule) return;
      const best = Math.max(0, Number(bestDayIn.value) || 0);
      const total = Math.max(0, Number(totalProfitIn.value) || 0);
      if (best <= 0 || total <= 0) { outBox.innerHTML = `<div style="color:var(--kz-muted);font-size:13.5px">${T("consHint")}</div>`; return; }
      const ratio = best / total, pct = (ratio * 100).toFixed(1), requiredTotal = Math.ceil(best / rule.limit), extraNeeded = Math.max(0, requiredTotal - total), passed = ratio <= rule.limit;
      outBox.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><span style="font-size:12.5px;color:var(--kz-muted)">${T("consSub", { name: rule.name })}</span><span class="tag ${passed ? "tag-green" : "tag-rose"}">${passed ? T("consPassBadge") : T("consFailBadge")}</span></div><div class="calc-result-big mono" style="color:${passed ? "var(--kz-green)" : "var(--kz-rose)"}">${pct}% <span style="font-size:14px;color:var(--kz-muted);font-weight:600">${T("consLimitWord")}${(rule.limit * 100).toFixed(0)}%</span></div><div style="font-size:13px;color:var(--kz-text2)">${passed ? T("consPassText", { total: total.toLocaleString() }) : T("consFailText", { req: requiredTotal.toLocaleString(), extra: extraNeeded.toLocaleString() })}</div>`;
    }
    [firmSel, bestDayIn, totalProfitIn].forEach((el) => el.addEventListener("input", () => setTimeout(updateFtmoCons, 0)));
    window.addEventListener("kz:lang-change", () => setTimeout(updateFtmoCons, 0));
  }

  function styleFtmoCouponTags() {
    document.querySelectorAll(".coupon-card .coupon-top .tag:first-child").forEach((el) => {
      if (/FTMO/i.test(el.textContent || "")) { el.classList.remove("tag-green", "tag-cyan", "tag-gold"); el.classList.add("tag-violet"); }
    });
  }

  function initFtmoCouponsPage() {
    const simWrap = document.getElementById("couponLiveShowcase");
    const ftmoTab = document.querySelector('[data-coupon-sim-tab="ftmo"]');
    if (!simWrap || !ftmoTab) return;
    function renderFtmoCouponSim() {
      simWrap.innerHTML = renderFtmoPricingShowcase();
      bindFtmoShowcaseEvents(simWrap, renderFtmoCouponSim);
      document.querySelectorAll("[data-coupon-sim-tab]").forEach((t) => t.classList.toggle("active", t === ftmoTab));
    }
    ftmoTab.addEventListener("click", () => setTimeout(() => { renderFtmoCouponSim(); window.dispatchEvent(new CustomEvent("kz:price-roll")); }, 0));
    if (new URLSearchParams(window.location.search).get("firm") === "ftmo") {
      renderFtmoCouponSim();
      const filterBtn = document.querySelector('#couponFilters [data-filter="ftmo"]');
      if (filterBtn) filterBtn.click();
    }
    window.addEventListener("kz:lang-change", () => {
      if (ftmoTab.classList.contains("active")) setTimeout(renderFtmoCouponSim, 0);
      setTimeout(styleFtmoCouponTags, 10);
    });
  }

  window.addEventListener("kz:firm-rendered", (e) => { if (e.detail && e.detail.firmId === "ftmo") renderFtmoExplorer(); });
  window.addEventListener("kz:lang-change", () => { patchComparisonTable(); styleFtmoCouponTags(); });
  window.addEventListener("kz:coupons-rendered", styleFtmoCouponTags);

  patchComparisonTable();
  patchConsistencyCalc();
  styleFtmoCouponTags();
  initFtmoCouponsPage();
})();
