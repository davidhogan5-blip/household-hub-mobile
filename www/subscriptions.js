/**
 * subscriptions.js — RevenueCat integration for Household Hub
 *
 * Replace placeholder API keys before submitting to the App Store / Google Play.
 *
 * Dependencies:
 *   purchases-capacitor  (npm install purchases-capacitor)
 *   @capacitor/core
 *
 * Usage:
 *   window.HHSubscriptions.init()           — call once on app start
 *   window.HHSubscriptions.checkStatus()    — returns { active, entitlement }
 *   window.HHSubscriptions.startFreeTrial() — triggers purchase flow
 *   window.HHSubscriptions.getOfferings()   — returns { monthly, annual }
 *   window.HHSubscriptions.restore()        — restore previous purchases
 */

"use strict";

(function (global) {

  // ─── CONFIG ────────────────────────────────────────────────────────────────

  const RC_CONFIG = {
    /** RevenueCat Apple API key — replace before App Store submission */
    appleApiKey: "REVENUECAT_APPLE_KEY",

    /** RevenueCat Google API key — replace before Google Play submission */
    googleApiKey: "REVENUECAT_GOOGLE_KEY",

    /** The entitlement identifier configured in the RevenueCat dashboard */
    entitlementId: "premium",

    /** LocalStorage key for caching subscription state */
    cacheKey: "hh_subscription_status",

    /** How long to trust the local cache before re-checking (ms) */
    cacheTtlMs: 5 * 60 * 1000, // 5 minutes
  };

  // ─── STATE ─────────────────────────────────────────────────────────────────

  let _initialized = false;
  let _Purchases    = null; // Reference to the Purchases plugin

  // ─── INTERNAL HELPERS ──────────────────────────────────────────────────────

  /**
   * Lazily resolves the native Purchases plugin.
   * On web/browser it returns null (graceful degradation).
   */
  async function _getPlugin() {
    if (_Purchases) return _Purchases;

    try {
      // Dynamic import — only works after Capacitor is fully loaded
      const { Purchases } = await import("purchases-capacitor");
      _Purchases = Purchases;
      return Purchases;
    } catch (err) {
      console.warn("[HHSubscriptions] purchases-capacitor not available:", err.message);
      return null;
    }
  }

  /** Returns true when running inside a real Capacitor native shell */
  function _isNative() {
    return (
      typeof window.Capacitor !== "undefined" &&
      typeof window.Capacitor.isNativePlatform === "function" &&
      window.Capacitor.isNativePlatform()
    );
  }

  /** Detect current platform */
  function _platform() {
    if (typeof window.Capacitor !== "undefined" && window.Capacitor.getPlatform) {
      return window.Capacitor.getPlatform(); // "ios" | "android" | "web"
    }
    return "web";
  }

  /** Cache subscription status to localStorage */
  function _cacheStatus(status) {
    try {
      localStorage.setItem(RC_CONFIG.cacheKey, JSON.stringify({
        ...status,
        cachedAt: Date.now(),
      }));
    } catch (_) { /* ignore */ }
  }

  /** Read cached subscription status */
  function _readCache() {
    try {
      const raw = localStorage.getItem(RC_CONFIG.cacheKey);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      if (!cached.cachedAt) return null;
      if (Date.now() - cached.cachedAt > RC_CONFIG.cacheTtlMs) return null;
      return cached;
    } catch (_) {
      return null;
    }
  }

  /** Clear the local subscription cache (e.g. after restore) */
  function _clearCache() {
    try { localStorage.removeItem(RC_CONFIG.cacheKey); } catch (_) { /* ignore */ }
  }

  // ─── PUBLIC API ────────────────────────────────────────────────────────────

  /**
   * Initialize RevenueCat SDK.
   * Must be called once, early in the app lifecycle (before any other RC call).
   *
   * @returns {Promise<boolean>} true if SDK initialised successfully
   */
  async function init() {
    if (_initialized) return true;

    if (!_isNative()) {
      console.info("[HHSubscriptions] Running on web — RevenueCat in mock mode.");
      _initialized = true;
      return true;
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin unavailable");

      const platform = _platform();
      const apiKey   = platform === "android" ? RC_CONFIG.googleApiKey : RC_CONFIG.appleApiKey;

      await Purchases.configure({ apiKey });
      console.info("[HHSubscriptions] RevenueCat SDK initialised for platform:", platform);
      _initialized = true;
      return true;
    } catch (err) {
      console.error("[HHSubscriptions] Initialization failed:", err);
      return false;
    }
  }

  /**
   * Check whether the current user has an active "premium" subscription.
   *
   * @returns {Promise<{active: boolean, entitlement: object|null, error: string|null}>}
   */
  async function checkSubscriptionStatus() {
    // Return cached value when available and fresh
    const cached = _readCache();
    if (cached && cached.active !== undefined) {
      return { active: cached.active, entitlement: cached.entitlement || null, error: null };
    }

    // On web / non-native: default to "not subscribed" so paywall shows normally
    if (!_isNative()) {
      // In DEV mode you can override: localStorage.setItem('hh_dev_premium', '1')
      const devOverride = localStorage.getItem("hh_dev_premium") === "1";
      const result = { active: devOverride, entitlement: null, error: null };
      _cacheStatus(result);
      return result;
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      const { customerInfo } = await Purchases.getCustomerInfo();
      const entitlement       = customerInfo.entitlements.active[RC_CONFIG.entitlementId] || null;
      const active            = entitlement !== null;

      const result = { active, entitlement, error: null };
      _cacheStatus(result);
      return result;
    } catch (err) {
      console.error("[HHSubscriptions] checkSubscriptionStatus error:", err);
      // On error, assume not active (safe-fail → show paywall)
      return { active: false, entitlement: null, error: err.message || String(err) };
    }
  }

  /**
   * Fetch available subscription offerings from RevenueCat.
   *
   * @returns {Promise<{monthly: object|null, annual: object|null, current: object|null, error: string|null}>}
   */
  async function getOfferings() {
    if (!_isNative()) {
      // Return mock offerings for web testing
      return {
        monthly: { product: { price: 2.99, priceString: "$2.99", title: "Monthly" }, packageType: "MONTHLY" },
        annual:  { product: { price: 24.99, priceString: "$24.99", title: "Annual" }, packageType: "ANNUAL" },
        current: null,
        error:   null,
      };
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      const { offerings } = await Purchases.getOfferings();
      if (!offerings.current) {
        return { monthly: null, annual: null, current: null, error: "No current offering configured" };
      }

      const current = offerings.current;
      let monthly = null;
      let annual  = null;

      // Standard RevenueCat package identifiers
      current.availablePackages.forEach(pkg => {
        const t = pkg.packageType;
        if (t === "MONTHLY" || t === "$rc_monthly") monthly = pkg;
        if (t === "ANNUAL"  || t === "$rc_annual")  annual  = pkg;
      });

      // Fallback: pick by index if identifiers differ
      if (!monthly && !annual) {
        const pkgs = current.availablePackages;
        monthly = pkgs[0] || null;
        annual  = pkgs[1] || null;
      }

      return { monthly, annual, current, error: null };
    } catch (err) {
      console.error("[HHSubscriptions] getOfferings error:", err);
      return { monthly: null, annual: null, current: null, error: err.message || String(err) };
    }
  }

  /**
   * Start the 7-day free trial / purchase flow for the "premium" entitlement.
   *
   * @param {"monthly"|"annual"} planType - which plan the user selected
   * @returns {Promise<{success: boolean, customerInfo: object|null, userCancelled: boolean, error: string|null}>}
   */
  async function startFreeTrial(planType = "annual") {
    if (!_isNative()) {
      console.info("[HHSubscriptions] Web mock: simulating successful purchase");
      localStorage.setItem("hh_dev_premium", "1");
      _clearCache();
      return { success: true, customerInfo: null, userCancelled: false, error: null };
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      // Get the right package
      const offerings = await getOfferings();
      const pkg = planType === "monthly" ? offerings.monthly : offerings.annual;

      if (!pkg) {
        throw new Error(`No "${planType}" package found in current offering. Check RevenueCat dashboard.`);
      }

      const { customerInfo } = await Purchases.purchasePackage({ aPackage: pkg });
      const active            = !!(customerInfo.entitlements.active[RC_CONFIG.entitlementId]);

      _clearCache(); // Bust cache — fresh state post-purchase

      return {
        success:      active,
        customerInfo,
        userCancelled: false,
        error:        active ? null : "Purchase completed but entitlement not active yet",
      };
    } catch (err) {
      // RevenueCat surfaces user cancellations as a specific error code
      const userCancelled = (
        err.code === "1"           || // RC purchase cancelled
        err.message === "Purchase was cancelled" ||
        (err.userInfo && err.userInfo.readable_error_code === "PURCHASE_CANCELLED")
      );

      if (!userCancelled) {
        console.error("[HHSubscriptions] startFreeTrial error:", err);
      }

      return {
        success:      false,
        customerInfo: null,
        userCancelled,
        error:        userCancelled ? null : (err.message || String(err)),
      };
    }
  }

  /**
   * Restore previous purchases (required by App Store guidelines).
   *
   * @returns {Promise<{success: boolean, active: boolean, customerInfo: object|null, error: string|null}>}
   */
  async function restorePurchases() {
    if (!_isNative()) {
      console.info("[HHSubscriptions] Web mock: restore purchases");
      return { success: true, active: false, customerInfo: null, error: null };
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      const { customerInfo } = await Purchases.restorePurchases();
      const active            = !!(customerInfo.entitlements.active[RC_CONFIG.entitlementId]);

      _clearCache();
      if (active) {
        _cacheStatus({ active: true, entitlement: customerInfo.entitlements.active[RC_CONFIG.entitlementId] });
      }

      return { success: true, active, customerInfo, error: null };
    } catch (err) {
      console.error("[HHSubscriptions] restorePurchases error:", err);
      return { success: false, active: false, customerInfo: null, error: err.message || String(err) };
    }
  }

  // ─── DETAIL CACHE KEY ──────────────────────────────────────────────────────

  const DETAIL_CACHE_KEY = "hh_subscription_details";

  /** Cache detailed subscription info to localStorage */
  function _cacheDetails(details) {
    try {
      localStorage.setItem(DETAIL_CACHE_KEY, JSON.stringify({
        ...details,
        cachedAt: Date.now(),
      }));
    } catch (_) { /* ignore */ }
  }

  /** Read cached subscription details */
  function _readDetailCache() {
    try {
      const raw = localStorage.getItem(DETAIL_CACHE_KEY);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      if (!cached.cachedAt) return null;
      if (Date.now() - cached.cachedAt > RC_CONFIG.cacheTtlMs) return null;
      return cached;
    } catch (_) {
      return null;
    }
  }

  /** Clear the detail cache */
  function _clearDetailCache() {
    try { localStorage.removeItem(DETAIL_CACHE_KEY); } catch (_) { /* ignore */ }
  }

  /**
   * Format a Date object to a readable string like "May 25, 2026"
   */
  function _formatDate(date) {
    if (!date) return null;
    return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(date);
  }

  /**
   * Calculate days remaining from now until a given ISO date string.
   * Returns 0 if already expired, null if date is null.
   */
  function _daysUntil(isoDateStr) {
    if (!isoDateStr) return null;
    const target = new Date(isoDateStr);
    const diffMs = target.getTime() - Date.now();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

  /**
   * getSubscriptionDetails()
   * Returns a rich object describing the current subscription state.
   *
   * @returns {Promise<{
   *   status: 'trial'|'monthly'|'annual'|'free',
   *   daysRemaining: number|null,
   *   renewalDate: string|null,
   *   trialEndDate: string|null,
   *   trialTotalDays: number,
   *   trialDaysUsed: number|null
   * }>}
   */
  async function getSubscriptionDetails() {
    // Return cached value when fresh
    const cached = _readDetailCache();
    if (cached && cached.status) {
      // Strip cachedAt before returning
      const { cachedAt, ...rest } = cached;
      return rest;
    }

    // ── Web / non-native fallback using localStorage dev flags ──
    if (!_isNative()) {
      const isPremium  = localStorage.getItem("hh_dev_premium") === "1";
      const trialStart = localStorage.getItem("hh_trial_start"); // ISO date string
      const devPlan    = localStorage.getItem("hh_dev_plan") || "annual"; // 'monthly'|'annual'
      const TRIAL_DAYS = 7;

      if (trialStart && !isPremium) {
        const startDate   = new Date(trialStart);
        const trialEnd    = new Date(startDate.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
        const daysUsed    = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24));
        const daysLeft    = _daysUntil(trialEnd.toISOString());

        if (daysLeft > 0) {
          const details = {
            status:         "trial",
            daysRemaining:  daysLeft,
            renewalDate:    null,
            trialEndDate:   _formatDate(trialEnd),
            trialTotalDays: TRIAL_DAYS,
            trialDaysUsed:  Math.min(daysUsed, TRIAL_DAYS),
          };
          _cacheDetails(details);
          return details;
        }
      }

      if (isPremium) {
        // Simulate a renewal date 30 days (monthly) or 365 days (annual) from now
        const renewalOffset = devPlan === "monthly" ? 30 : 365;
        const renewalDate   = new Date(Date.now() + renewalOffset * 24 * 60 * 60 * 1000);
        const details = {
          status:         devPlan === "monthly" ? "monthly" : "annual",
          daysRemaining:  renewalOffset,
          renewalDate:    _formatDate(renewalDate),
          trialEndDate:   null,
          trialTotalDays: 7,
          trialDaysUsed:  null,
        };
        _cacheDetails(details);
        return details;
      }

      // Free / no subscription
      const details = {
        status:         "free",
        daysRemaining:  null,
        renewalDate:    null,
        trialEndDate:   null,
        trialTotalDays: 7,
        trialDaysUsed:  null,
      };
      _cacheDetails(details);
      return details;
    }

    // ── Native: pull from RevenueCat CustomerInfo ──
    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      const { customerInfo } = await Purchases.getCustomerInfo();
      const entitlements     = customerInfo.entitlements.active;
      const premiumEnt       = entitlements[RC_CONFIG.entitlementId] || null;
      const TRIAL_DAYS       = 7;

      if (!premiumEnt) {
        // Check if there's an expired trial
        const details = {
          status:         "free",
          daysRemaining:  null,
          renewalDate:    null,
          trialEndDate:   null,
          trialTotalDays: TRIAL_DAYS,
          trialDaysUsed:  null,
        };
        _cacheDetails(details);
        return details;
      }

      // Determine plan type from product identifier or period type
      const productId    = premiumEnt.productIdentifier || "";
      const periodType   = premiumEnt.periodType || ""; // "TRIAL", "INTRO", "NORMAL"
      const expiresDate  = premiumEnt.expirationDate ? new Date(premiumEnt.expirationDate) : null;

      if (periodType === "TRIAL") {
        const purchaseDate = premiumEnt.latestPurchaseDate ? new Date(premiumEnt.latestPurchaseDate) : null;
        const daysUsed     = purchaseDate
          ? Math.floor((Date.now() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24))
          : null;
        const daysLeft     = expiresDate ? _daysUntil(expiresDate.toISOString()) : null;

        const details = {
          status:         "trial",
          daysRemaining:  daysLeft,
          renewalDate:    null,
          trialEndDate:   expiresDate ? _formatDate(expiresDate) : null,
          trialTotalDays: TRIAL_DAYS,
          trialDaysUsed:  daysUsed !== null ? Math.min(daysUsed, TRIAL_DAYS) : null,
        };
        _cacheDetails(details);
        return details;
      }

      // Active paid subscription — detect monthly vs annual by product ID
      const isAnnual =
        productId.includes("annual") ||
        productId.includes("yearly") ||
        productId.includes("year");

      const details = {
        status:         isAnnual ? "annual" : "monthly",
        daysRemaining:  expiresDate ? _daysUntil(expiresDate.toISOString()) : null,
        renewalDate:    expiresDate ? _formatDate(expiresDate) : null,
        trialEndDate:   null,
        trialTotalDays: TRIAL_DAYS,
        trialDaysUsed:  null,
      };
      _cacheDetails(details);
      return details;

    } catch (err) {
      console.error("[HHSubscriptions] getSubscriptionDetails error:", err);
      return {
        status:         "free",
        daysRemaining:  null,
        renewalDate:    null,
        trialEndDate:   null,
        trialTotalDays: 7,
        trialDaysUsed:  null,
      };
    }
  }

  /**
   * openManageSubscriptions()
   * Opens the native OS subscription management screen via RevenueCat.
   * Falls back to App Store / Play Store URL on older SDK versions.
   */
  async function openManageSubscriptions() {
    if (!_isNative()) {
      console.info("[HHSubscriptions] Web: cannot open native manage subscriptions screen.");
      // On web, just open Apple subscriptions page as a fallback
      window.open("https://apps.apple.com/account/subscriptions", "_blank");
      return;
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      // RevenueCat Capacitor SDK: showManageSubscriptions (v7+)
      if (typeof Purchases.showManageSubscriptions === "function") {
        await Purchases.showManageSubscriptions();
        return;
      }

      // Fallback: open platform-specific subscription management URL
      const platform = _platform();
      if (platform === "android") {
        // Google Play subscriptions
        window.open("https://play.google.com/store/account/subscriptions", "_system");
      } else {
        // iOS App Store subscriptions
        window.open("https://apps.apple.com/account/subscriptions", "_system");
      }
    } catch (err) {
      console.error("[HHSubscriptions] openManageSubscriptions error:", err);
      // Last resort fallback
      const platform = _platform();
      const url = platform === "android"
        ? "https://play.google.com/store/account/subscriptions"
        : "https://apps.apple.com/account/subscriptions";
      window.open(url, "_system");
    }
  }

  // ─── UPDATED checkSubscriptionStatus (caches detailed info too) ────────────

  /**
   * Check whether the current user has an active "premium" subscription.
   * Also caches detailed info alongside the boolean active state.
   *
   * @returns {Promise<{active: boolean, entitlement: object|null, error: string|null}>}
   */
  async function checkSubscriptionStatus() {
    // Return cached value when available and fresh
    const cached = _readCache();
    if (cached && cached.active !== undefined) {
      return { active: cached.active, entitlement: cached.entitlement || null, error: null };
    }

    // On web / non-native: check dev overrides
    if (!_isNative()) {
      const devOverride = localStorage.getItem("hh_dev_premium") === "1";
      const trialStart  = localStorage.getItem("hh_trial_start");
      // Trial counts as active for gate purposes
      const trialActive = !!trialStart && !devOverride && (() => {
        const start   = new Date(trialStart);
        const trialEnd = new Date(start.getTime() + 7 * 24 * 60 * 60 * 1000);
        return trialEnd > new Date();
      })();

      const active = devOverride || trialActive;
      const result = { active, entitlement: null, error: null };
      _cacheStatus(result);
      return result;
    }

    try {
      const Purchases = await _getPlugin();
      if (!Purchases) throw new Error("Plugin not available");

      const { customerInfo } = await Purchases.getCustomerInfo();
      const entitlement       = customerInfo.entitlements.active[RC_CONFIG.entitlementId] || null;
      const active            = entitlement !== null;

      const result = { active, entitlement, error: null };
      _cacheStatus(result);

      // Also bust the details cache so it refreshes with live data
      _clearDetailCache();

      return result;
    } catch (err) {
      console.error("[HHSubscriptions] checkSubscriptionStatus error:", err);
      return { active: false, entitlement: null, error: err.message || String(err) };
    }
  }

  // ─── EXPORT ────────────────────────────────────────────────────────────────

  global.HHSubscriptions = {
    init,
    checkSubscriptionStatus,
    getSubscriptionDetails,
    openManageSubscriptions,
    getOfferings,
    startFreeTrial,
    restorePurchases,

    // Expose internals for debugging
    _config: RC_CONFIG,
    _clearCache,
    _clearDetailCache,
  };

})(window);
