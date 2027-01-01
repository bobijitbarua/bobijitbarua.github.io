/* =========================================================
   আপনার কাজের লিস্ট — নতুন কাজ যোগ করার নিয়ম:

   ক) Behance-এ থাকা কাজ: নিচের লিস্টে এক লাইন যোগ করুন
      bh("ক্যাটাগরি", "টাইটেল", "Behance প্রজেক্ট লিংক", "কভার ছবির লিংক")

   খ) নিজের ছবি দিয়ে কাজ: ছবিগুলো GitHub-এ work/ফোল্ডার-নাম/ এ আপলোড করুন,
      তারপর Plusnet ব্লকের মতো একটা ব্লক কপি করে নাম/ছবি বদলান।

   ক্যাটাগরি: Brand Identity, Social Media, Print & Packaging,
              Logo Design, UI/UX & Web, Motion
   featured: true দিলে Home পেজে দেখাবে
   ========================================================= */

const CDN = "https://mir-s3-cdn-cf.behance.net/projects/808/";
const bh = (category, title, link, cover, extra = {}) =>
  ({ category, title, link, cover: cover.startsWith("http") ? cover : CDN + cover, ...extra });

const PROJECTS = [
  /* ---------- Top: full branding case studies (own images) ---------- */
  {
    id: "bd-wash",
    title: "BD Wash — Laundry Brand Identity",
    category: "Brand Identity",
    client: "BD Wash",
    desc: "Complete brand identity for a laundry & dry-cleaning service in Dhaka — logo, signboard and a full set of social media designs.",
    cover: "work/bdwash-logo.webp",
    featured: true,
    gallery: ["logo","signboard","logo-2","post-1","post-2","post-5","post-3","post-4","post-13","post-6","post-7","post-9","post-10","eid"].map(n => `work/bdwash-${n}.webp`)
  },
  {
    id: "exclusive-world",
    title: "Exclusive World — Attar & Perfume Brand",
    category: "Brand Identity",
    client: "Exclusive World",
    desc: "Logo, brand identity and product social media content for a luxury attar & perfume brand.",
    cover: "work/ew-2.webp",
    featured: true,
    gallery: ["logo","bottle","2","1","10","3","4","5","6","7","8","9"].map(n => `work/ew-${n}.webp`)
  },
  /* ---------- Brand Identity ---------- */
  bh("Brand Identity", "Career Vedha — EdTech Brand Identity", "https://www.behance.net/gallery/257621849/EdTech-Brand-Identity-Design", "d25bd4257621849.Y3JvcCwxNDE3LDExMDksMCww.png", { featured: true }),
  bh("Brand Identity", "Shareek — Luxury Womenswear Identity & Packaging", "https://www.behance.net/gallery/198541879/Luxury-Womenswear-Brand-Identity-Packaging-Design", "ba485f198541879.Y3JvcCwxNDE3LDExMDksMCww.png", { featured: true }),
  bh("Brand Identity", "Ayurvedic Skincare Branding & Packaging", "https://www.behance.net/gallery/246662479/Ayurvedic-Skincare-Product-Branding-Packaging-Design", "56df87246662479.Y3JvcCwxMDA3LDc4OCwxOTcsMA.jpg", { featured: true }),
  bh("Brand Identity", "Restaurant Branding", "https://www.behance.net/gallery/207119187/Restaurant-Branding", "9f3bfb207119187.Y3JvcCwxMDkxLDg1NCw1MSww.jpg", { featured: true }),
  bh("Brand Identity", "Ayurvedic Skincare Brand Identity", "https://www.behance.net/gallery/246568553/Ayurvedic-Skincare-Brand-Identity-Packaging-Design", "146966246568553.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Brand Identity", "Internet Service Provider Branding", "https://www.behance.net/gallery/227387671/Branding-I-Internet-service-provider", "177a9f227387671.Y3JvcCwxOTE3LDE1MDAsMzMsMA.jpg"),

  /* ---------- Plusnet (own images) ---------- */
  {
    id: "plusnet",
    title: "Plusnet Communication — Social Media Campaign",
    category: "Social Media",
    client: "Plusnet Communication (ISP)",
    desc: "Monthly social media campaigns for an internet service provider in Chittagong — package launches, area expansion, product features and seasonal creatives.",
    cover: "work/pn-chatgaya.webp",
    gallery: ["work/pn-chatgaya.webp", "work/pn-newspaper-100mbps.webp", "work/pn-christmas.webp", "work/pn-neighbor-wifi.webp", "work/pn-ctg-hut.webp", "work/pn-all-in-one.webp", "work/pn-mini-package.webp", "work/pn-wifi-connect.webp", "work/pn-streaming.webp", "work/pn-every-moment.webp", "work/pn-loading.webp", "work/pn-kids-tips.webp", "freelancer","packages","halishahar","oxygen","mini-package","career-200mbps","all-in-one","cloud-storage","retro-package","vice-city","speed-tips","story-100mbps"]
      .map(n => n.includes("/") ? n : `work/plusnet-${n}.webp`)
  },

  /* ---------- Social Media ---------- */
  bh("Social Media", "Perfume Brand Social Media Posts", "https://www.behance.net/gallery/245179981/Perfume-Brand-social-media-post-design", "079684245179981.Y3JvcCwxMDgwLDg0NCwwLDE4OQ.jpg"),
  bh("Social Media", "Perfume Company Social Media", "https://www.behance.net/gallery/237092425/Social-media-design-for-a-perfume-company", "0eff9a237092425.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Social Media", "Furniture Social Media Posts", "https://www.behance.net/gallery/236920769/Social-media-post-design-for-furniture", "a78748236920769.Y3JvcCwxMDgwLDg0NCwwLDUw.jpg"),
  bh("Social Media", "Modern Social Media Carousel", "https://www.behance.net/gallery/245818763/Modern-social-media-carousel-design", "5bbef5245818763.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Fitness App Ads & Stories", "https://www.behance.net/gallery/246408611/Fitness-App-Social-Media-Ads-Story-Design", "085d2b246408611.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Trading Course Ads & Stories", "https://www.behance.net/gallery/246444293/Trading-Course-Social-Media-Ad-Story-Post-Design", "6b7ddf246444293.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Transformation School — Russian Market", "https://www.behance.net/gallery/246417819/Russian-Social-Media-Design-for-Transformation-School", "a6eac6246417819.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Minimalist Illustration Carousel", "https://www.behance.net/gallery/245983785/Minimalist-Illustration-Social-Media-Carousel-Design", "b18a9e245983785.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Professional Social Media Carousel", "https://www.behance.net/gallery/245771735/Professional-Social-media-carousel-design", "8df653245771735.69b5ee98b74d0.png"),
  bh("Social Media", "Real Estate Ads & Stories", "https://www.behance.net/gallery/246411713/Real-Estate-Social-Media-Ad-Story-Post-Design", "7d2fc3246411713.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Educational Social Media Posts", "https://www.behance.net/gallery/230323079/Educational-Social-media-post-design-2026", "3f9a83230323079.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Creative Social Media Carousel", "https://www.behance.net/gallery/245696031/Creative-Social-Media-Carousel-Design", "1b44b7245696031.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Attar Brand Social Media Ads", "https://www.behance.net/gallery/245388887/Social-media-Ad-design-for-Attar-brand", "ef6e85245388887.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Social Media", "Personalized Gift Shop Posts", "https://www.behance.net/gallery/235160475/Social-media-post-design-for-Personalized-gift-shop", "35a2f5235160475.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Social Media", "Minimalist Instagram Posts", "https://www.behance.net/gallery/245176523/Minimalist-instagram-post-design", "b2fa44245176523.Y3JvcCw0NTAwLDM1MTksMCwxMDQ3.jpg"),
  bh("Social Media", "Perfume Brand Social Posts", "https://www.behance.net/gallery/188632349/Social-media-post-design-for-Perfume-brand", "2bdd9e188632349.Y3JvcCwzNTIwLDI3NTMsMCwzNzQ.jpg"),
  bh("Social Media", "Social Media Ad Design", "https://www.behance.net/gallery/236919377/Social-media-ad-design", "b9e039236919377.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Social Media", "Social Media Post Design", "https://www.behance.net/gallery/226735453/Social-media-post-design", "031903226735453.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Social Media", "Cosmetics Brand Social Posts", "https://www.behance.net/gallery/188738701/Social-media-post-design-for-a-cosmetics-brand", "786cf6188738701.Y3JvcCwzNTIwLDI3NTMsMCw0Nzk.jpg"),
  bh("Social Media", "Sparkle — Social Media Posts", "https://www.behance.net/gallery/188633091/Social-media-post-design-for-Sparkle", "67f693188633091.Y3JvcCwzNTIwLDI3NTMsMCwzNzQ.jpg"),
  bh("Social Media", "Travel Agency Social Posts", "https://www.behance.net/gallery/226865739/Social-media-post-design-for-Travel-agency", "491f30226865739.Y3JvcCwxOTk5LDE1NjQsMCwxNA.jpg"),
  bh("Social Media", "Clothing Brand Social Poster", "https://www.behance.net/gallery/190611821/Social-media-poster-for-clothing-brand", "72f799190611821.Y3JvcCwxMDgwLDg0NCwwLDQw.jpg"),
  bh("Social Media", "Eid al-Adha Social Posts", "https://www.behance.net/gallery/249417359/Eid-Al-Adah-Social-media-post-design", "ec66ef249417359.Y3JvcCwyMTYwLDE2ODksMCw1MDI.jpg"),
  bh("Social Media", "Happy New Year 2026", "https://www.behance.net/gallery/241376565/Happy-new-year-2026", "9f9c0f241376565.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Social Media", "Merry Christmas Post", "https://www.behance.net/gallery/241027587/Merry-Christmas-post-design", "5aad0f241027587.Y3JvcCwxOTk5LDE1NjQsMCwyMTc.jpg"),
  bh("Social Media", "Eid Mubarak Poster", "https://www.behance.net/gallery/201186879/Edit-Mubarak-poster", "a18428201186879.Y3JvcCwxOTk5LDE1NjQsMCwyMTc.jpg"),
  bh("Social Media", "Social Media Poster", "https://www.behance.net/gallery/187271737/Social-Media-Poster", "71f703187271737.Y3JvcCwzODM1LDMwMDAsODM1LDA.jpg"),
  bh("Social Media", "Social Media Post Series", "https://www.behance.net/gallery/202028231/Social-media-post-design", "230777202028231.Y3JvcCwxOTk5LDE1NjQsMCww.jpg"),
  bh("Social Media", "Social Media Post Collection", "https://www.behance.net/gallery/202027843/Social-media-post-design", "15a37d202027843.Y3JvcCwxOTk5LDE1NjQsMCwyOQ.jpg"),
  bh("Social Media", "YouTube Thumbnail Design", "https://www.behance.net/gallery/232441605/Youtube-Thumbnail-Design", "9e05cb232441605.Y3JvcCwxODQxLDE0NDAsMzYwLDA.jpg"),

  /* ---------- Print & Packaging ---------- */
  bh("Print & Packaging", "Mobile Gadget Shopping Bag Packaging", "https://www.behance.net/gallery/246720207/Mobile-Gadget-Brand-Shopping-Bag-Packaging-Design", "02b652246720207.Y3JvcCwzMzY2LDI2MzMsMCww.jpg"),
  bh("Print & Packaging", "Restaurant Menu Design", "https://www.behance.net/gallery/252882707/Modern-Restaurant-Menu-Design-Food-Menu-Branding", "046bdf252882707.Y3JvcCwzOTk5LDMxMjgsMCwzOQ.jpg"),
  bh("Print & Packaging", "Corporate Event Poster", "https://www.behance.net/gallery/244686039/Modern-Corporate-Event-poster-design", "cdedc9244686039.Y3JvcCwzNTA4LDI3NDMsMCwxMTEx.jpg"),
  bh("Print & Packaging", "Modern Event Poster", "https://www.behance.net/gallery/244590717/Modern-Event-Poster-Design", "89de43244590717.Y3JvcCwzNTA4LDI3NDMsMCwxMTEx.jpeg"),
  bh("Print & Packaging", "Kacchi Biriyani Ad Poster", "https://www.behance.net/gallery/251649989/Deshi-Kacchi-Biriyani-Ad-poster-design", "6e321e251649989.Y3JvcCwzMjQwLDI1MzQsMCw3NTM.jpg"),
  bh("Print & Packaging", "Business Profile Design", "https://www.behance.net/gallery/232141399/Business-Profile-Design", "848299232141399.Y3JvcCwzMTcwLDI0ODAsMTQxLDA.jpg"),
  bh("Print & Packaging", "Professional Letterhead Design", "https://www.behance.net/gallery/234542543/Professional-Letterhead-Design-Brand-Identity", "bc8a7d234542543.Y3JvcCwzOTk5LDMxMjgsMCwzOQ.jpg"),
  bh("Print & Packaging", "Minimal Business Card Design", "https://www.behance.net/gallery/234523753/Minimal-Business-Card-Design", "105d69234523753.Y3JvcCwzOTk5LDMxMjgsMCwzOQ.jpg"),
  bh("Print & Packaging", "T-shirt Design", "https://www.behance.net/gallery/234949049/T-shirt-Design", "dc308a234949049.Y3JvcCwyNTU2LDIwMDAsMjIxLDA.jpg"),
  bh("Print & Packaging", "Botanical Pattern Design", "https://www.behance.net/gallery/241162627/Botanical-Pattern-Design", "9298cb241162627.Y3JvcCw0NTAwLDM1MTksMCw0OTA.jpg"),
  bh("Print & Packaging", "Geometric Seamless Pattern", "https://www.behance.net/gallery/242336565/Geometric-Seamless-Pattern", "b22f21242336565.Y3JvcCw4MzMzLDY1MTcsMCw5MDc.jpg"),

  /* ---------- Logo Design ---------- */
  bh("Logo Design", "Beauty Encore — Combination Logo", "https://www.behance.net/gallery/207835709/Versatile-Combination-Logo-Design-for-Beauty-Encore", "aa10cb207835709.Y3JvcCw5ODUsNzcxLDcwLDA.jpeg"),
  bh("Logo Design", "Minimalist Logo Design", "https://www.behance.net/gallery/198927099/Minimalist-logo-design", "bad027198927099.Y3JvcCw1MDAwLDM5MTAsMCw1NDQ.jpg"),
  bh("Logo Design", "Metal 3D Logo", "https://www.behance.net/gallery/194569773/This-is-metal-3D-logo-design", "5ba5e8194569773.Y3JvcCw0MTY3LDMyNTksMCw0NTM.jpg"),
  bh("Logo Design", "3D Effect Logo", "https://www.behance.net/gallery/190613453/3d-effect-logo-design", "55b9f1190613453.Y3JvcCwxOTk5LDE1NjQsMCwyMTc.jpg"),
  bh("Logo Design", "3D Logo for a Medicine Shop", "https://www.behance.net/gallery/190435549/A-3d-logo-design-for-a-medicine-shop", "89a018190435549.Y3JvcCwzOTk5LDMxMjgsMCw0MzU.jpg"),
  bh("Logo Design", "Mascot Logo", "https://www.behance.net/gallery/187202729/Mascot-Logo", "c21496187202729.Y3JvcCwxMDgwLDg0NCwwLDExNw.jpg"),
  bh("Logo Design", "3D Typography Logo", "https://www.behance.net/gallery/187200307/3d-Typography-Logo", "3dec10187200307.Y3JvcCwzMTk2LDI0OTksNDAzLDA.jpg"),
  bh("Logo Design", "Eye Shop Logo", "https://www.behance.net/gallery/186975201/Eye-Shop-Logo", "c13c86186975201.Y3JvcCw0NTAwLDM1MTksMCw0OTA.jpg"),
  bh("Logo Design", "Camping Logo", "https://www.behance.net/gallery/186929719/Camping-logo", "4c22e6186929719.Y3JvcCw0NTAwLDM1MTksMCw0OTA.jpg"),
  bh("Logo Design", "Logo Design Collection", "https://www.behance.net/gallery/186926609/Logo-Design", "bdf2e2186926609.Y3JvcCw4MDgsNjMyLDAsMA.jpg"),

  /* ---------- UI/UX & Web ---------- */
  bh("UI/UX & Web", "Nike Air Max — Landing Page Concept", "https://www.behance.net/gallery/256053747/Nike-Air-Max-Landing-Page-Concept-redesign", "90199a256053747.Y3JvcCwxMzA5LDEwMjQsNjQsMA.jpg"),
  bh("UI/UX & Web", "Website UI/UX Design", "https://www.behance.net/gallery/197036131/Website-UIUX-design", "3b0e23197036131.Y3JvcCwzODM1LDMwMDAsNTc5LDA.jpg"),

  /* ---------- Motion ---------- */
  bh("Motion", "Motion Graphics & AI Animation Showreel", "https://www.behance.net/gallery/257215751/Motion-Graphics-AI-Animation-Showreel", "573d58257215751.Y3JvcCwxMDgwLDg0NCwwLDE5Mg.jpg"),
  bh("Motion", "Product Motion Video", "https://www.behance.net/gallery/241415015/Product-Motion-Video", "2542f6241415015.Y3JvcCwxMDgwLDg0NCwwLDE5NQ.jpg"),
  bh("Motion", "UGC Ad Campaign Reels", "https://www.behance.net/gallery/207654145/UGC-Ad-campaign-reels-II-Advertising-Agency-II", "7cb967207654145.Y3JvcCw1ODAsNDU0LDY2NSwyNzU.png")
];

/* videos from videos.js also show on the Work page */
if (typeof VIDEOS !== "undefined") {
  VIDEOS.forEach(v => PROJECTS.push({ title: v.title, client: v.client, category: v.group === "ai" ? "AI Video" : v.group === "ugc" ? "UGC & Voiceover Ads" : "Motion", cover: v.poster, link: v.src, video: true }));
}

const CATEGORIES = ["Brand Identity", "Social Media", "Print & Packaging", "Logo Design", "UI/UX & Web", "Motion", "AI Video", "UGC & Voiceover Ads"];
