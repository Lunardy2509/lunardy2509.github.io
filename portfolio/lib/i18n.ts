// File: lib/i18n.ts
export type Locale = "en" | "zh-TW";

export const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Nav
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_contact: "Contact",
    // Hero
    hero_hi: "Hi, I'm",
    hero_role_1: "IC Design Engineer",
    hero_role_2: "Computer Engineer",
    hero_role_3: "Graduate Student",
    hero_cta: "Explore My Work",
    hero_scroll: "SCROLL",
    // About
    about_title: "About Me",
    about_heading: "Engineering Seamless Experiences Through",
    about_heading_span: "IC Design Engineer",
    about_p1:
      "I am a Computer Engineering graduate student and Apple Developer Academy @ BINUS Tangerang Cohort 8 alumnus. I build digital IC design, embedded systems, and iOS applications.",
    about_p2:
      "My experience spans digital IC design as well as some analog IC design, driven by a deep curiosity about integrating hardware like AI accelerators on FPGAs and in the future hopefully ASIC design.",
    about_p3:
      "Currently, I am a Master's student at the National Taiwan University of Science and Technology (臺灣科技大學), a member of the Low Power Laboratory. My research is centered on Digital IC Design, Embedded Systems, and Wearable Biomedical Device.",
    about_ios_dev: "iOS Development",
    about_apple: "Apple Ecosystem",
    about_hardware: "Hands-on Hardware",
    about_ic: "IC Design",
    // Projects
    projects_title: "Latest Creations",
    projects_subtitle:
      "Digital & analog IC layouts, embedded hardware, and iOS applications.",
    projects_ic_digital: "IC Digital",
    projects_ic_analog: "IC Analog",
    projects_mixed_signal: "Mixed-Signal",
    projects_embedded: "Embedded",
    projects_ios: "iOS Projects",
    view_more: "View More",
    code: "Code",
    store: "Store",
    demo: "Demo",
    modal_description: "Description",
    modal_contribution: "Contribution",
    modal_images: "Image Documentation",
    modal_no_images: "No image documentation yet.",
    // Contact
    contact_title: "Let's Connect",
    contact_heading: "Let's Collaborate on Exciting Projects!",
    contact_email: "ferdilunardy@gmail.com",
    contact_built_with: "Built with",
    contact_nextjs: "Next.js",
    contact_styled: "styled using",
    contact_tailwind: "Tailwind CSS",
    contact_deployed: "deployed on",
    contact_github_pages: "GitHub Pages",
    contact_footer: "© 2026 Ferdinand Lunardy",
    contact_taipei: "Taipei City GMT+8",
    // ORCID
    orcid_label: "ORCID",
    orcid_link: "https://orcid.org/0009-0002-0645-1796",
    // Wafer 3D label
    wafer_label: "Silicon Wafer · Digital & Analog Layouts",
  },
  "zh-TW": {
    // Nav
    nav_home: "首頁",
    nav_about: "關於我",
    nav_projects: "專案",
    nav_contact: "聯絡",
    // Hero
    hero_hi: "你好，我是",
    hero_role_1: "IC 設計工程師",
    hero_role_2: "計算機工程師",
    hero_role_3: "研究生",
    hero_cta: "探索我的作品",
    hero_scroll: "滾動",
    // About
    about_title: "關於我",
    about_heading: "透過 IC 設計工程，",
    about_heading_span: "打造無縫體驗",
    about_p1:
      "我是電子工程系研究生，也是 Apple Developer Academy @ BINUS Tangerang 第 8 期校友。我從事數位 IC 設計、嵌入式系統與 iOS 應用開發。",
    about_p2:
      "我的經驗橫跨數位 IC 設計與類比 IC 設計，源於對整合硬體（如 FPGA 上的 AI 加速器，未來希望涉足 ASIC 設計）的深刻好奇。",
    about_p3:
      "目前我是國立臺灣科技大學 (臺灣科技大學) 碩士生，隸屬低功耗實驗室。我的研究專注於數位 IC 設計、嵌入式系統與可穿戴生醫設備。",
    about_ios_dev: "iOS 開發",
    about_apple: "Apple 生態系統",
    about_hardware: "實作硬體",
    about_ic: "IC 設計",
    // Projects
    projects_title: "最新作品",
    projects_subtitle: "數位與類比 IC 佈局、嵌入式硬體與 iOS 應用。",
    projects_ic_digital: "IC 數位",
    projects_ic_analog: "IC 類比",
    projects_mixed_signal: "混合訊號",
    projects_embedded: "嵌入式",
    projects_ios: "iOS 專案",
    view_more: "查看更多",
    code: "Code",
    store: "App Store",
    demo: "Demo",
    modal_description: "描述",
    modal_contribution: "貢獻",
    modal_images: "圖片文件",
    modal_no_images: "目前尚無圖片文件。",
    // Contact
    contact_title: "聯絡方式",
    contact_heading: "讓我們一起合作精彩專案！",
    contact_email: "ferdilunardy@gmail.com",
    contact_built_with: "使用",
    contact_nextjs: "Next.js",
    contact_styled: "樣式使用",
    contact_tailwind: "Tailwind CSS",
    contact_deployed: "部署於",
    contact_github_pages: "GitHub Pages",
    contact_footer: "© 2026 Ferdinand Lunardy",
    contact_taipei: "臺北市 GMT+8",
    // ORCID
    orcid_label: "ORCID",
    orcid_link: "https://orcid.org/0009-0002-0645-1796",
    // Wafer 3D label
    wafer_label: "矽晶圓 · 數位與類比積體電路設計",
  },
};

export function useTranslation(locale: Locale) {
  const t = (key: string) => translations[locale][key] ?? key;
  return { t, locale };
}
