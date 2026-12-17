// =========================================================================
// NitishFx Rewards + Cashback · content and sample data
// Everything a non-developer may want to change lives here.
// Values marked SAMPLE are placeholders until the backend supplies real data.
// =========================================================================
window.NFX_DATA = {
  broker: "XM",                       // partner broker name shown in copy
  brokerSignupUrl: "#",               // your referral sign-up link
  usdInr: 88,                         // conversion used for ₹ ↔ $ display
  whatsapp: "https://wa.me/917011087210",
  supportEmail: "contact@nitishfx.com",

  // ---------------- Rewards: the M4 Flip Challenge ----------------
  rewards: {
    flipWords: ["REWARD POOL", "23 REWARDS", "4 GEARS"],   // split-flap board, max 12 characters each
    // Live challenge banner (separate from the reward ladder)
    liveChallenge: {
      show: true,
      name: "M4 Flip Challenge",
      line: "Flip a $500 account. Win a BMW M4 Competition.",
      detail: "Our live trading challenge is running now. Start with $500 on your NitishFx account and grow it on the live leaderboard.",
      cta: "Join the challenge",
      url: "#",                        // link to the challenge page or sign-up
    },
    demoUserLots: 0,                   // SAMPLE: lots for the signed-in member (0 = not enrolled)
    gears: [
      { id: 1, roman: "I", name: "Ignition", note: "Tools, classes and merch to get you moving" },
      { id: 2, roman: "II", name: "Momentum", note: "Reviews, boosted cashback, AirPods and Apple Watch" },
      { id: 3, roman: "III", name: "Elite", note: "Private time, Elite X, Thailand and a MacBook" },
      { id: 4, roman: "IV", name: "Summit", note: "Bali, Dubai, private mentorship and funded capital" },
    ],
    // SAMPLE tiers, low → high. icon = key in NFX.icons
    tiers: [
      // Gear I · Ignition
      { lots: 0.1, gear: 1, title: "Risk calculator", detail: "Position-size calculator with Sniper Spread VIP access", icon: "calc" },
      { lots: 1, gear: 1, title: "Sniper Spread priority", detail: "Priority market notes inside Free VIP", icon: "spark" },
      { lots: 5, gear: 1, title: "Trading journal kit", detail: "The NitishFx journal and review templates", icon: "chart" },
      { lots: 10, gear: 1, title: "Elite Basic library", detail: "The full recorded foundation classes", icon: "play" },
      { lots: 25, gear: 1, title: "NitishFx merch box", detail: "Hoodie, cap and desk notebook", icon: "gift" },
      // Gear II · Momentum
      { lots: 50, gear: 2, title: "Chart review", detail: "A personal chart review by the NitishFx team", icon: "chart" },
      { lots: 75, gear: 2, title: "Execution masterclass", detail: "Entries, confirmation and risk, recorded in full", icon: "play" },
      { lots: 100, gear: 2, title: "Double cashback", detail: "2x cashback for 7 days, up to $100", icon: "percent" },
      { lots: 150, gear: 2, title: "AirPods Pro", detail: "Apple AirPods Pro, delivered to your door", icon: "headphones" },
      { lots: 250, gear: 2, title: "Weekend doubt session", detail: "Private session plus 2x cashback for 7 days, up to $250", icon: "chat" },
      { lots: 350, gear: 2, title: "Apple Watch", detail: "Apple Watch Series, your choice of band", icon: "watch" },
      // Gear III · Elite
      { lots: 500, gear: 3, title: "Private 1-on-1 call", detail: "A dedicated call with NitishFx", icon: "call" },
      { lots: 650, gear: 3, title: "iPad Air", detail: "iPad Air for charting on the go", icon: "tablet" },
      { lots: 800, gear: 3, title: "Goa trading weekend", detail: "Two nights in Goa with the NitishFx community", icon: "palm" },
      { lots: 1000, gear: 3, title: "Elite X seat", detail: "A full Elite X live mentorship batch", icon: "users" },
      { lots: 1500, gear: 3, title: "iPhone Pro", detail: "The latest iPhone Pro", icon: "phone" },
      { lots: 2000, gear: 3, title: "Thailand trip", detail: "Five days in Phuket and Bangkok, flights and stay included", icon: "plane" },
      { lots: 2500, gear: 3, title: "MacBook Air", detail: "MacBook Air, set up for trading", icon: "laptop" },
      // Gear IV · Summit
      { lots: 3000, gear: 4, title: "Bali trip", detail: "Six days in Bali, flights and villa stay included", icon: "palm" },
      { lots: 4000, gear: 4, title: "Pro trading desk", detail: "MacBook Pro with a dual-monitor setup", icon: "monitor" },
      { lots: 5000, gear: 4, title: "Private Mentorship", detail: "A full year of private mentorship with NitishFx", icon: "users" },
      { lots: 7500, gear: 4, title: "Dubai trading retreat", detail: "A week in Dubai with NitishFx, all inclusive", icon: "plane" },
      { lots: 10000, gear: 4, title: "$10,000 funded account", detail: "Trade firm capital and keep the profit split. The top reward of the pool.", icon: "wallet", grand: true, art: "$10K" },
    ],
    rules: [
      "Lots are counted in standard lots, on any instrument.",
      "Counting starts on your enrollment date. Earlier trades are not included.",
      "Your account must be opened under NitishFx.",
      "The Reward Pool is separate from NitishFx Cashback.",
      "Rewards are subject to final verification and the full terms.",
    ],
  },

  // ---------------- Cashback ----------------
  cashback: {
    totalPaidInr: 3186450,            // SAMPLE lifetime total
    perLotUsd: 8.5,                   // SAMPLE cashback per standard lot
    sharePct: 100,                    // share of eligible commission returned
    minWithdrawUsd: 20,
    referralUsd: 10,
    // SAMPLE leaderboard rows (₹). Replace with an API call.
    leaderboard: {
      week: [["Aarav S.", 41250], ["Meera K.", 38710], ["Rohit P.", 30440], ["Ishaan V.", 22980], ["Sana R.", 19610], ["Kabir M.", 15200], ["Diya A.", 12450], ["Arjun T.", 9870]],
      month: [["Rohit P.", 168400], ["Aarav S.", 151230], ["Meera K.", 132900], ["Neil D.", 98140], ["Ishaan V.", 84320], ["Zara H.", 70210], ["Kabir M.", 61900], ["Sana R.", 55480]],
      all: [["Meera K.", 284500], ["Rohit P.", 261870], ["Aarav S.", 212330], ["Neil D.", 187400], ["Zara H.", 163250], ["Ishaan V.", 141900], ["Kabir M.", 120760], ["Diya A.", 104300]],
    },
    withdrawals: [["Ananya G.", 18400, "2h ago"], ["Vikram L.", 9250, "3h ago"], ["Pooja N.", 31780, "5h ago"], ["Harsh B.", 6120, "8h ago"], ["Rhea C.", 12990, "11h ago"], ["Dev J.", 4480, "14h ago"]],
    presets: [1, 10, 50, 100, 150, 250, 400, 500],
    // SAMPLE messages. Replace with real, consented member messages.
    proof: [
      { amount: 118924, who: "Member since 2025", text: "Cashback hit the wallet on Friday. Withdrawal was in my bank by Monday." },
      { amount: 67616, who: "Elite X batch", text: "I didn't change how I trade at all. The fees just come back now." },
      { amount: 36857, who: "Free VIP member", text: "Checked the dashboard after a month and was honestly surprised." },
    ],
    voices: [
      ["Clear dashboard, paid on time every week.", "Swing trader"],
      ["The estimator was close to what I actually got.", "Gold scalper"],
      ["Support answered on WhatsApp within the hour.", "New member"],
      ["Cashback covers my spreads on most days now.", "Index trader"],
      ["Referral reward came through after review, as promised.", "Member since 2024"],
      ["No forms, no claims. It just shows up.", "Part-time trader"],
      ["Withdrew twice already, both smooth.", "Forex trader"],
      ["Rewards ladder keeps me consistent.", "Elite X batch"],
    ],
  },
};
