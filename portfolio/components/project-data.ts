// File: components/project-data.ts
export type ProjectCategory = "ic-digital" | "ic-analog" | "mixed-signal" | "embedded" | "ios";

export type Project = {
  id: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  description: string;
  contribution: string;
  image: string;
  previewImg: string | null;
  previewImg2: string | null;
  technologies: string[];
  github: string | null;
  appStore: string | null;
  videoDemo: string | null;
  layoutType?: "digital" | "analog" | "mixed-signal";
  processNode?: string;
  dieSize?: string;
};

export const projects: Project[] = [
  /* ================= IC DIGITAL ================= */
  {
    id: "riscv-core",
    category: "ic-digital",
    layoutType: "digital",
    processNode: "180 nm",
    dieSize: "1.2 mm × 1.2 mm",
    title: "8-bit RISC-V Core",
    subtitle: "Digital IC Design · RTL to GDSII",
    description:
      "A fully synthesizable 8-bit RISC-V processor core implemented in Verilog, taken through the complete digital ASIC flow — RTL design, synthesis, floorplanning, place & route, clock tree synthesis, and signoff (DRC/LVS clean) — producing a tapeout-ready GDSII layout.",
    contribution:
      "Designed the RTL pipeline (fetch, decode, execute, write-back) and integrated the RV32I base integer instruction set. Performed logic synthesis with Cadence Genus, physical implementation with Cadence Innovus, and signoff verification (DRC/LVS) in Cadence Virtuoso. Delivered a clean GDSII layout at 180 nm with timing closure at 100 MHz.",
    image: "/assets/IC-RISC-V-Core.png",
    previewImg: "/assets/preview/IC-RISC-V-Core-1.png",
    previewImg2: "/assets/preview/IC-RISC-V-Core-2.png",
    technologies: [
      "Verilog HDL",
      "Cadence Genus",
      "Cadence Innovus",
      "Cadence Virtuoso",
      "DRC / LVS Signoff",
      "STA (PrimeTime)",
      "GDSII",
      "180 nm",
    ],
    github: "https://github.com/Lunardy2509/RISC-V-Core",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "sram-6t",
    category: "ic-digital",
    layoutType: "digital",
    processNode: "180 nm",
    dieSize: "0.8 mm × 0.8 mm",
    title: "6T SRAM Bitcell Array",
    subtitle: "Digital Memory Layout · Custom Layout",
    description:
      "Custom digital layout of a 6-transistor SRAM bitcell and 32×32 array including row/column decoders, sense amplifiers, and write drivers. Layout verified DRC/LVS clean with matched devices for stability and noise margin.",
    contribution:
      "Handled the custom physical layout of the 6T bitcell with symmetry-aware device placement, drew the array, decoders, and sense amp in Cadence Virtuoso, and ran DRC/LVS signoff. Optimized for area and matching while meeting design rules.",
    image: "/assets/IC-SRAM-Array.png",
    previewImg: "/assets/preview/IC-SRAM-Array-1.png",
    previewImg2: "/assets/preview/IC-SRAM-Array-2.png",
    technologies: [
      "Cadence Virtuoso",
      "Custom Digital Layout",
      "DRC / LVS",
      "Device Matching",
      "180 nm",
      "Calibre",
    ],
    github: "https://github.com/Lunardy2509/SRAM-6T-Array",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "fifo",
    category: "ic-digital",
    layoutType: "digital",
    processNode: "180 nm",
    dieSize: "0.6 mm × 0.6 mm",
    title: "Async FIFO with Gray Coding",
    subtitle: "Digital CDC · Clock Domain Crossing",
    description:
      "An asynchronous FIFO implementing safe clock-domain crossing using Gray-coded pointers, synchronizer flops, and metastability-hardened full/empty flag generation. Verified with functional simulation and STA across both clock domains.",
    contribution:
      "Authored the Verilog RTL for the dual-clock FIFO, implemented Gray pointer synchronization, and performed CDC verification. Ran synthesis, place & route, and static timing analysis to confirm no setup/hold violations across domains.",
    image: "/assets/IC-FIFO.png",
    previewImg: "/assets/preview/IC-FIFO-1.png",
    previewImg2: "/assets/preview/IC-FIFO-2.png",
    technologies: [
      "Verilog HDL",
      "CDC / Gray Coding",
      "Cadence Genus",
      "Cadence Innovus",
      "STA",
      "180 nm",
    ],
    github: "https://github.com/Lunardy2509/Async-FIFO",
    appStore: null,
    videoDemo: null,
  },

  /* ================= IC ANALOG ================= */
  {
    id: "opamp",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "180 nm",
    dieSize: "0.9 mm × 0.9 mm",
    title: "Two-Stage CMOS Op-Amp",
    subtitle: "Analog IC Design · Cadence Virtuoso",
    description:
      "A two-stage CMOS operational amplifier with Miller compensation, designed and laid out in Cadence Virtuoso at 180 nm. Characterized in Spectre for gain, phase margin, unity-gain bandwidth, slew rate, CMRR, and PSRR with layout parasitics extracted (PEX).",
    contribution:
      "Designed the differential input pair, gain stage, and output stage with compensation capacitor. Drew the full custom analog layout with matched transistors, common-centroid layout, and guard rings. Ran Spectre simulations and post-layout PEX verification to confirm a 62° phase margin and 80 dB DC gain.",
    image: "/assets/IC-OpAmp.png",
    previewImg: "/assets/preview/IC-OpAmp-1.png",
    previewImg2: "/assets/preview/IC-OpAmp-2.png",
    technologies: [
      "Cadence Virtuoso",
      "Spectre",
      "Custom Analog Layout",
      "PEX / Parasitic Extraction",
      "Common-Centroid Layout",
      "180 nm",
      "Analog Design",
    ],
    github: "https://github.com/Lunardy2509/CMOS-OpAmp",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "bandgap",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "180 nm",
    dieSize: "0.7 mm × 0.7 mm",
    title: "CMOS Bandgap Reference",
    subtitle: "Analog Voltage Reference · PTAT & CTAT",
    description:
      "A curvature-corrected CMOS bandgap voltage reference generating a stable 1.2 V reference over temperature. Combines PTAT and CTAT currents, trimmed for low temperature coefficient, with full custom analog layout and Monte Carlo mismatch analysis.",
    contribution:
      "Designed the PTAT/CTAT core and startup circuit, performed transistor sizing for low TC, and executed Monte Carlo and corner simulations in Spectre. Created the matched device layout (common-centroid resistors and transistors) and verified DRC/LVS clean.",
    image: "/assets/IC-Bandgap.png",
    previewImg: "/assets/preview/IC-Bandgap-1.png",
    previewImg2: "/assets/preview/IC-Bandgap-2.png",
    technologies: [
      "Cadence Virtuoso",
      "Spectre",
      "Monte Carlo Analysis",
      "Corner Simulation",
      "Custom Analog Layout",
      "180 nm",
      "Voltage Reference",
    ],
    github: "https://github.com/Lunardy2509/Bandgap-Reference",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "ldo",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "180 nm",
    dieSize: "0.85 mm × 0.85 mm",
    title: "Low-Dropout Regulator (LDO)",
    subtitle: "Analog Power Management · PMOS Pass Element",
    description:
      "A CMOS low-dropout regulator with a PMOS pass transistor, error amplifier, and internal compensation. Stable across load and line transients with over-current protection, laid out and verified at 180 nm.",
    contribution:
      "Sized the PMOS pass element and error amplifier, designed internal compensation for stability across load range, and added over-current protection. Completed custom layout, DRC/LVS signoff, and load/line transient simulation in Spectre.",
    image: "/assets/IC-LDO.png",
    previewImg: "/assets/preview/IC-LDO-1.png",
    previewImg2: "/assets/preview/IC-LDO-2.png",
    technologies: [
      "Cadence Virtuoso",
      "Spectre",
      "LDO Design",
      "Custom Analog Layout",
      "Stability Analysis",
      "180 nm",
      "Power Management",
    ],
    github: "https://github.com/Lunardy2509/CMOS-LDO",
    appStore: null,
    videoDemo: null,
  },

  /* ================= MIXED-SIGNAL ================= */
  {
    id: "pll",
    category: "mixed-signal",
    layoutType: "mixed-signal",
    processNode: "180 nm",
    dieSize: "1.4 mm × 1.4 mm",
    title: "CMOS PLL Frequency Synthesizer",
    subtitle: "Mixed-Signal IC · Clock Generation",
    description:
      "A phase-locked loop frequency synthesizer with PFD, charge pump, loop filter, VCO, and frequency divider. Designed for clock generation with simulated phase noise and lock time, verified through mixed-signal simulation and layout signoff.",
    contribution:
      "Architected the PLL blocks, sized the charge pump and VCO for target phase noise, simulated loop dynamics and lock behavior, and produced the mixed-signal custom layout with digital/analog partitioning and DRC/LVS signoff.",
    image: "/assets/IC-PLL.png",
    previewImg: "/assets/preview/IC-PLL-1.png",
    previewImg2: "/assets/preview/IC-PLL-2.png",
    technologies: [
      "Cadence Virtuoso",
      "SpectreRF",
      "PLL Design",
      "VCO / Charge Pump",
      "Mixed-Signal Layout",
      "180 nm",
      "Clock Generation",
    ],
    github: "https://github.com/Lunardy2509/CMOS-PLL",
    appStore: null,
    videoDemo: null,
  },

  /* ================= EMBEDDED / HARDWARE ================= */
  {
    id: "iot-container",
    category: "embedded",
    title: "IoT Container Tracking System",
    subtitle: "Embedded Hardware · Thesis Project",
    description:
      "An IoT-powered smart container tracking system for real-time monitoring of cargo conditions (location, temperature, vibration) during transit, built around an ESP32 microcontroller with GPS, DHT, and MPU6050 sensors.",
    contribution:
      "Led development of the IoT tracking system: ESP32 firmware integrating TinyGPS++ (GPS), DHT (temperature), and MPU6050 (vibration), transmitting data via GSM (TinyGsmClient) and MQTT (PubSubClient) to a remote dashboard.",
    image: "/assets/IoT-Container-Tracking.png",
    previewImg: "/assets/preview/IoT-Container-Tracking-1.png",
    previewImg2: "/assets/preview/IoT-Container-Tracking-2.png",
    technologies: [
      "ESP32",
      "TinyGPS++",
      "DHT",
      "MPU6050",
      "TinyGsmClient",
      "PubSubClient (MQTT)",
      "GSM",
      "Embedded C++",
    ],
    github: "https://github.com/Lunardy2509/IoT-Container-Tracking",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "scara-arm",
    category: "embedded",
    title: "SCARA 5 DOF Robot Arm",
    subtitle: "Mechatronics · Arduino-Based Robotic Arm",
    description:
      "An Arduino-based SCARA (Selective Compliance Assembly Robot Arm) with 5 Degrees of Freedom, designed for educational robotics, kinematics, and automation prototyping.",
    contribution:
      "Worked on mechanical assembly and hardware configuration in the Mechanical & Installation Division. Set up servo and stepper motor control with AccelStepper and refined control logic for smooth arm articulation.",
    image: "/assets/SCARA-5-DOF-Robot-Arm.png",
    previewImg: "/assets/preview/SCARA-5-DOF-1.jpeg",
    previewImg2: "/assets/preview/SCARA-5-DOF-2.jpeg",
    technologies: ["Arduino", "Servo", "AccelStepper", "SoftwareSerial", "Kinematics"],
    github: "https://github.com/Lunardy2509/SCARA_5_DOF_Robot",
    appStore: null,
    videoDemo: null,
  },
  {
    id: "iot-power-meter",
    category: "embedded",
    title: "IoT Power Meter",
    subtitle: "Distributed Sensing · 60+ ESP8266 Nodes",
    description:
      "An IoT-enabled power and temperature monitoring system using 60+ ESP8266 nodes deployed across classrooms in Depok, West Java, measuring real-time energy usage and sending data to a central dashboard.",
    contribution:
      "Assisted in developing the scalable monitoring system, integrating DHT and ACS712 sensors, configuring MQTT communication (PubSubClient), and ensuring accurate data transmission to the central dashboard.",
    image: "/assets/IoT-Power-Meter.png",
    previewImg: "/assets/preview/IoT-Power-Meter-1.jpg",
    previewImg2: "/assets/preview/IoT-Power-Meter-2.jpg",
    technologies: ["ESP8266", "DHT", "ACS712", "PubSubClient", "MQTT"],
    github: "https://github.com/Lunardy2509/IoT-Power-Meter",
    appStore: null,
    videoDemo: "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/IoT-Power-Meter-Demo.mp4",
  },
  {
    id: "arduino-multimeter",
    category: "embedded",
    title: "Arduino Multimeter",
    subtitle: "Solar PV Measurement · Open-Source Hardware",
    description:
      "An open-source Arduino multimeter measuring DC/AC current (up to 5A), voltage, and power for solar PV education, built with ACS712 and LiquidCrystal display for classroom use.",
    contribution:
      "Technical lead for hardware/software integration of the multimeter, enabling real-time voltage, current, and power measurements to support solar energy education.",
    image: "/assets/Arduino-Multimeter.png",
    previewImg: "/assets/preview/arduino-multimeter-1.jpg",
    previewImg2: "/assets/preview/arduino-multimeter-2.jpg",
    technologies: ["Arduino", "ACS712", "LiquidCrystal", "Wire", "Solar PV"],
    github: "https://github.com/Lunardy2509/arduino_multimeter",
    appStore: null,
    videoDemo: "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/arduino-multimeter-Demo.mp4",
  },
  {
    id: "arduino-robot-arm",
    category: "embedded",
    title: "Arduino Robot Arm (3-DoF)",
    subtitle: "Record & Playback · Joystick Control",
    description:
      "A 3-degree-of-freedom robotic arm controlled manually via joystick with a record-and-playback feature using potentiometers, demonstrating automation and mechatronics principles.",
    contribution:
      "Led development of the 3-DoF robot arm including joystick-based manual control and the record-and-playback sequence feature, handling both mechanical and software implementation.",
    image: "/assets/Arduino-Robot-Arm.png",
    previewImg: "/assets/preview/arduino-robot-arm-1.jpg",
    previewImg2: "/assets/preview/arduino-robot-arm-2.jpg",
    technologies: ["Arduino", "Servo", "Joystick", "Potentiometer"],
    github: "https://github.com/Lunardy2509/arduino_robot_arm",
    appStore: null,
    videoDemo: "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/arduino-robot-arm-Demo.mp4",
  },

  /* ================= iOS PROJECTS ================= */
  {
    id: "bsdgo",
    category: "ios",
    title: "BSDGo",
    subtitle: "iOS App · BSD Link Commuter App",
    description:
      "A modern iOS application enhancing the daily commuting experience for BSD Link users, featuring an interactive MapKit map, WidgetKit nearby-stop widget, and Live Activity + Notification alerts for upcoming buses.",
    contribution:
      "Junior iOS Developer contributing MapKit/CoreLocation map, WidgetKit widget, and Live Activity + Notification features using SwiftUI and UIKit.",
    image: "/assets/BSDGo-App-Icon.png",
    previewImg: "/assets/preview/BSDGo-1.png",
    previewImg2: "/assets/preview/BSDGo-2.png",
    technologies: ["SwiftUI", "UIKit", "Firebase", "MVVM", "CoreLocation", "MapKit", "WidgetKit", "ActivityKit"],
    github: "https://github.com/Lunardy2509/BSDGo",
    appStore: "https://apps.apple.com/id/app/bsdgo/id6747796706",
    videoDemo: null,
  },
  {
    id: "ripely",
    category: "ios",
    title: "Ripely",
    subtitle: "iOS App · On-Device ML Fruit Classification",
    description:
      "A smart iOS app that identifies apple ripeness in real-time using on-device machine learning image classification (CoreML + Vision) with a camera interface (AVFoundation + PhotosUI).",
    contribution:
      "Technical Lead and iOS Developer implementing CoreML/Vision on-device classification, camera interface with AVFoundation/PhotosUI, and SwiftUI/UIKit user experience.",
    image: "/assets/Ripely-App-Icon.png",
    previewImg: "/assets/preview/Ripely-1.png",
    previewImg2: "/assets/preview/Ripely-2.png",
    technologies: ["SwiftUI", "UIKit", "MVVM", "CoreML", "Vision", "PhotosUI", "AVFoundation"],
    github: "https://github.com/Lunardy2509/Ripely",
    appStore: "https://apps.apple.com/id/app/ripely/id6747743774",
    videoDemo: null,
  },
  {
    id: "logic-lab",
    category: "ios",
    title: "Logic Lab Circuit",
    subtitle: "iOS App · Digital Logic Simulator",
    description:
      "An interactive iOS app helping computer engineering learners visualize digital logic — real-time simulation of AND/OR/NOT/XOR gates, Full Adder and Full Subtractor circuits, now on the App Store.",
    contribution:
      "Solo developer building the sandbox logic simulator in SwiftUI (TCA Architecture), managing the full lifecycle from concept and UX to App Store launch.",
    image: "/assets/LLC-App-Icon.png",
    previewImg: "/assets/preview/LLC-1.jpeg",
    previewImg2: "/assets/preview/LLC-2.jpeg",
    technologies: ["SwiftUI", "TCA Architecture", "Combine", "Foundation"],
    github: "https://github.com/Lunardy2509/Logic-Lab-Circuit",
    appStore: "https://apps.apple.com/id/app/logiclabcircuit/id6749439491",
    videoDemo: null,
  },
  {
    id: "kimo",
    category: "ios",
    title: "Kimo",
    subtitle: "iPadOS App · Parent-Child Emotional Learning",
    description:
      "An interactive iPadOS storytelling app helping parents and children explore feelings together using the Yale RULER Framework, with immersive story modules, breathing exercises, and trilingual localization.",
    contribution:
      "Product Manager Tech engineering the Breathing Module and Entry Page with reusable UI components, Rive/Lottie animations, AVFoundation, and localization (EN/ID/ZH).",
    image: "/assets/Kimo-App-Icon.png",
    previewImg: "/assets/preview/Kimo-1.png",
    previewImg2: "/assets/preview/Kimo-2.png",
    technologies: ["SwiftUI", "UIKit", "MVVM", "Combine", "AVFoundation", "CoreGraphics", "RiveRuntime", "Lottie-iOS", "Localization"],
    github: "https://github.com/Lunardy2509/feelwithkimo-ios",
    appStore: "https://apps.apple.com/id/app/kimo/id6755032245",
    videoDemo: null,
  },
  {
    id: "cocollemon",
    category: "ios",
    title: "CocoLemon",
    subtitle: "iOS App · Group Trip Planning Prototype",
    description:
      "A proof-of-concept iOS app simplifying group trip planning with collaborative forms and customizable activity packages, built in a three-week sprint using UIKit and CoreData.",
    contribution:
      "IC Tech Lead guiding architecture, SwiftLint standards, Jira backlog, and mentoring on debugging/Git. Integrated SwiftUI with UIKit via UIHostingController and introduced unit testing.",
    image: "/assets/CocoLemon-App-Icon.png",
    previewImg: "/assets/preview/CocoLemon-1.jpeg",
    previewImg2: "/assets/preview/CocoLemon-2.jpeg",
    technologies: ["UIKit", "SwiftUI", "Objective-C", "CoreData", "CloudKit", "UIHostingController", "MVC", "Swift Testing", "Jira"],
    github: "https://github.com/Lunardy2509/C8S2-ISC-CocoLemon",
    appStore: null,
    videoDemo: "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/CocoLemon-Video-Demo.MP4",
  },
];

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "ic-digital": "IC Digital",
  "ic-analog": "IC Analog",
  "mixed-signal": "Mixed-Signal",
  embedded: "Embedded",
  ios: "iOS",
};

export const CATEGORY_COLORS: Record<ProjectCategory, string> = {
  "ic-digital": "text-primary border-primary/20 bg-primary/5",
  "ic-analog": "text-accent border-accent/20 bg-accent/5",
  "mixed-signal": "text-pink-500 border-pink-500/20 bg-pink-500/5",
  embedded: "text-indigo-500 border-indigo-500/20 bg-indigo-500/5",
  ios: "text-blue-500 border-blue-500/20 bg-blue-500/5",
};

export const HARDWARE_PROJECTS = projects.filter((p) => p.category === "embedded");

export const IOS_PROJECTS = projects.filter((p) => p.category === "ios");

export const IC_DESIGN_PROJECTS = projects.filter(
  (p) =>
    p.category === "ic-digital" ||
    p.category === "ic-analog" ||
    p.category === "mixed-signal"
);

