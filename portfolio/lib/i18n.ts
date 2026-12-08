// File: lib/i18n.ts
export type Locale = "en" | "zh-TW";

export const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Header & Nav
    header_role: "Graduate Student",
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_contact: "Contact",

    // Hero
    hero_badge: "NTUST · Low Power Laboratory",
    hero_hi: "Hi, I'm",
    hero_role_1: "a Graduate Student",
    hero_role_2: "a Computer Engineer",
    hero_cta: "Explore My Work",
    hero_scroll: "SCROLL",

    // About
    about_title: "About Me",
    about_heading: "Building Systems Across",
    about_heading_span: "Hardware, Circuits & Software",
    about_p1:
      "I am a Computer Engineering graduate and Apple Developer Academy @ BINUS Tangerang Cohort 8 alumnus. My work spans FPGA digital systems, analog CMOS coursework, embedded prototypes, and native iOS applications.",
    about_p2:
      "Through graduate coursework and lab research, I design multi-cycle processors in Verilog, simulate subthreshold analog blocks in Cadence Virtuoso and HSPICE, and connect sensors and firmware to mobile interfaces.",
    about_p3:
      "Currently, I am pursuing a Master's degree at the National Taiwan University of Science and Technology (NTUST) as a member of the Low Power Laboratory, focusing on digital IC design, embedded systems, and wearable biomedical devices.",
    about_ic: "Digital & Analog IC Design",
    about_fpga: "FPGA & Verilog",
    about_hardware: "Embedded Hardware",
    about_ios_dev: "iOS Development",
    about_apple: "Apple Ecosystem",

    // Projects
    projects_badge: "Coursework & Portfolio",
    projects_heading_prefix: "Academic",
    projects_heading_accent: "Projects",
    projects_subtitle:
      "Graduate coursework in FPGA digital systems and 0.18-µm CMOS analog circuits, alongside embedded hardware and iOS applications.",
    section_ic_badge: "NTUST Coursework",
    section_ic_title: "Digital & Analog IC Projects",
    section_embedded_badge: "Hardware",
    section_embedded_title: "Embedded & IoT Systems",
    section_ios_badge: "Apple Ecosystem",
    section_ios_title: "iOS Applications",

    view_more: "View Details",
    code: "Code",
    store: "App Store",
    demo: "Demo",
    modal_description: "Overview",
    modal_contribution: "Implementation & Results",
    modal_platform: "Platform / Process",
    modal_metrics: "Key Results",
    modal_technologies: "Tools & Technologies",
    modal_images: "Schematics & Results",
    modal_no_images: "No documentation images available yet.",
    modal_open_full: "Open full resolution",

    // Contact
    contact_title: "Let's Connect",
    contact_heading: "Let's Collaborate on Engineering Projects",
    contact_email: "ferdilunardy@gmail.com",
    contact_built_with: "Built with",
    contact_nextjs: "Next.js",
    contact_styled: "styled using",
    contact_tailwind: "Tailwind CSS",
    contact_deployed: "and deployed on",
    contact_github_pages: "GitHub Pages",
    contact_footer: "© 2026 Ferdinand Lunardy",
    contact_taipei: "Taipei City GMT+8",

    // Misc
    orcid_label: "ORCID",
    orcid_link: "https://orcid.org/0009-0002-0645-1796",
  },
  "zh-TW": {
    // Header & Nav
    header_role: "研究生",
    nav_home: "首頁",
    nav_about: "關於我",
    nav_projects: "專案",
    nav_contact: "聯絡",

    // Hero
    hero_badge: "國立臺灣科技大學 · 低功耗實驗室",
    hero_hi: "你好，我是",
    hero_role_1: "研究生",
    hero_role_2: "計算機工程師",
    hero_role_3: "硬體與 iOS 開發者",
    hero_cta: "探索我的作品",
    hero_scroll: "向下滾動",

    // About
    about_title: "關於我",
    about_heading: "橫跨硬體、電路與軟體，",
    about_heading_span: "打造完整系統",
    about_p1:
      "我畢業於計算機工程學系，同時也是 Apple Developer Academy @ BINUS Tangerang 第 8 期校友。作品涵蓋 FPGA 數位系統、類比 CMOS 課程實作、嵌入式原型與原生 iOS 應用。",
    about_p2:
      "在研究所課程與實驗室研究中，我使用 Verilog 實作多週期處理器，透過 Cadence Virtuoso 與 HSPICE 模擬次臨界類比電路，並將感測器與韌體整合至行動裝置介面。",
    about_p3:
      "目前就讀國立臺灣科技大學電子工程系碩士班，隸屬低功耗實驗室，研究方向聚焦於數位積體電路設計、嵌入式系統與穿戴式生醫裝置。",
    about_ic: "數位與類比 IC",
    about_fpga: "FPGA 與 Verilog",
    about_hardware: "嵌入式硬體",
    about_ios_dev: "iOS 開發",
    about_apple: "Apple 生態系",

    // Projects
    projects_badge: "課程與作品集",
    projects_heading_prefix: "學術",
    projects_heading_accent: "專案",
    projects_subtitle:
      "研究所階段的 FPGA 數位系統與 0.18-µm CMOS 類比電路課程專案，以及嵌入式硬體與 iOS 應用程式。",
    section_ic_badge: "台科大研究所課程",
    section_ic_title: "數位與類比 IC 專案",
    section_embedded_badge: "硬體系統",
    section_embedded_title: "嵌入式與物聯網系統",
    section_ios_badge: "Apple 生態系",
    section_ios_title: "iOS 應用程式",

    view_more: "查看詳情",
    code: "程式碼",
    store: "App Store",
    demo: "影片展示",
    modal_description: "專案簡介",
    modal_contribution: "實作與驗證結果",
    modal_platform: "製程 / 平台",
    modal_metrics: "關鍵結果",
    modal_technologies: "使用工具與技術",
    modal_images: "電路圖與模擬波形",
    modal_no_images: "目前尚無圖片文件。",
    modal_open_full: "檢視原始大圖",

    // Contact
    contact_title: "聯絡方式",
    contact_heading: "歡迎交流與合作工程專案",
    contact_email: "ferdilunardy@gmail.com",
    contact_built_with: "使用",
    contact_nextjs: "Next.js",
    contact_styled: "樣式採用",
    contact_tailwind: "Tailwind CSS",
    contact_deployed: "並部署於",
    contact_github_pages: "GitHub Pages",
    contact_footer: "© 2026 Ferdinand Lunardy",
    contact_taipei: "臺北市 GMT+8",

    // Misc
    orcid_label: "ORCID",
    orcid_link: "https://orcid.org/0009-0002-0645-1796",
  },
};

export function useTranslation(locale: Locale) {
  const t = (key: string) => translations[locale][key] ?? key;
  return { t, locale };
}
