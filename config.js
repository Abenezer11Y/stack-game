// Stratolume: settings you can change without touching the game.
// After you deploy the multiplayer server, put its address here, for example:
//   server: 'wss://stack-mp.onrender.com'
// (Use wss:// and your own Render address. Keep the quotes and the comma.)
window.STACK_CONFIG = {
  server: 'wss://stack-mp-server.onrender.com',

  // --- Real-money store (Google Play Billing) ---
  // demo:true  = free test purchases, no charge. Keep true for local APKs.
  // demo:false = real Google Play purchases. This only works when the exact
  //              build is installed from a Play testing/production track, the
  //              products below exist and are active, and the buyer account is
  //              a license tester or a real customer.
  //
  // Create these six products in Play Console (exact IDs). All are "one-time
  // products"; the five coin packs are consumed after each purchase so they
  // can be bought again and again. Only Remove Ads is kept permanently.
  //   sts_coins_2500   base £0.79
  //   sts_coins_8000   base £2.49
  //   sts_coins_18000  base £4.99
  //   sts_coins_40000  base £8.99
  //   sts_coins_90000  base £17.99
  //   sts_remove_ads   base £4.49
  // (Or use your own GBP base prices. Google Play converts them for every
  //  country and returns the local price string the game displays.)
  //
  // Sideloaded debug APKs cannot charge. Use a signed AAB on an internal
  // testing track and add your Google account as a license tester.
  store: {
    enabled: true,
    demo: true
  },

  // --- Ads (Google AdMob) ---
  // These are your real AdMob IDs. They are already wired in.
  //
  // testMode:true uses Google's official test ad units, so you can tap ads on
  // your own phone without breaking AdMob rules. Set testMode:false only when
  // you are ready to publish and test with the real units.
  //
  // With testMode:false the app requests your real ad units and AdMob serves
  // real, paid ads (subject to fill and account verification). Never tap your
  // own real ads — add your phone to testDevices instead while testing.
  //
  // simulate is the browser-only placeholder. Keep it true for desktop
  // previews; the Android app always uses the native AdMob plugin.
  ads: {
    enabled: true,
    simulate: true,
    simSeconds: 5,
    testMode: true,
    appId: 'ca-app-pub-6169151044363134~6167404083',
    rewardedPlayAgain: 'ca-app-pub-6169151044363134/5672580068',
    rewardedCoins: 'ca-app-pub-6169151044363134/5672580068',
    rewardCoins: 1000,
    rewardCooldownHours: 6,
    interstitial: 'ca-app-pub-6169151044363134/5853589646',
    // First gap is 3 games, then 4, then it alternates 3/4/3/4...
    interstitialEvery: 3,
    // Optional: paste your phone's test device ID here (shown in logcat) so
    // real ads are replaced with test ads on that device.
    testDevices: []
  }
};
