/* =========================================================
   ভিডিও লিস্ট — নতুন ভিডিও যোগ করতে:
   1) ভিডিও (MP4, ২৫MB-এর কম) GitHub-এ video ফোল্ডারে আপলোড করুন
   2) নিচে একটা ব্লক কপি করে নাম বদলান
   group: "ai" = AI Video, "ugc" = UGC & Voiceover Ads, "motion" = Motion & Reels অংশ
   ========================================================= */
const VIDEOS = [
  /* ---------- AI Video & UGC ---------- */
  { id: "ai-white-chamcham",   group: "ai", title: "White Cham Cham", client: "Petuk Panda", tag: "AI Product Film" },
  { id: "ai-spicy-noodles",    group: "ai", title: "Spicy Noodles", client: "Petuk Panda", tag: "AI Food Ad" },
  { id: "ugc-digital-marketing", group: "ugc", title: "Digital Marketing UGC Ad", client: "UGC Creator Ad", tag: "UGC Ad" },
  { id: "ai-plusnet-family",   group: "ugc", title: "Internet for the Whole Family", client: "Plusnet Communication", tag: "AI Visuals + Voiceover" },
  { id: "ai-plusnet-billboard", group: "ai", title: "Something Big Is Coming", client: "Plusnet Communication", tag: "AI Billboard Reel" },
  { id: "ai-plusnet-giftbox",   group: "ai", title: "The Big Gift Box", client: "Plusnet Communication", tag: "AI Teaser Reel" },
  { id: "ai-plusnet-surprise", group: "ai", title: "Surprise Package Reveal", client: "Plusnet Communication", tag: "AI Launch Reel" },
  { id: "ai-plusnet-vr-movie", group: "ai", title: "Movies Without Tickets", client: "Plusnet Communication", tag: "AI Promo Reel" },
  { id: "ai-plusnet-2027",     group: "ai", title: "Happy New Year 2027", client: "Plusnet Communication", tag: "AI Festive Reel" },

  /* ---------- Motion, Reels & Video Ads ---------- */
  { id: "mo-special-biriyani",     group: "motion", title: "Special Chicken Biriyani", client: "Petuk Panda", tag: "Motion Poster" },
  { id: "mo-plusnet-wifi-tips",    group: "motion", title: "Wi-Fi Router Placement Tips", client: "Plusnet Communication", tag: "3D Motion" },
  { id: "ad-balloon-decor",        group: "motion", title: "Balloon Decor Packages", client: "Event decor client", tag: "Video Ad" },
  { id: "mo-dq-burger",            group: "motion", title: "Spicy Dynamite Burger", client: "Motion poster", tag: "Motion Poster" },
  { id: "mo-plusnet-refer",        group: "motion", title: "Refer & Earn ৳500", client: "Plusnet Communication", tag: "Motion Graphics" },
  { id: "ad-sacramento-realestate",group: "motion", title: "Sacramento Real Estate", client: "Real estate client · Russian market", tag: "Video Reel" },
  { id: "mo-plusnet-buffering",    group: "motion", title: "Tired of Buffering?", client: "Plusnet Communication", tag: "Motion Reel" },
  { id: "mo-chicken-biriyani",     group: "motion", title: "Delicious Chicken Biriyani", client: "Petuk Panda", tag: "Motion Poster" }
].map(v => ({ ...v, src: `video/${v.id}.mp4`, poster: `video/${v.id}.jpg` }));
