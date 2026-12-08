// File: components/project-data.ts
export type ProjectCategory =
  | "ic-digital"
  | "ic-analog"
  | "mixed-signal"
  | "embedded"
  | "ios";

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
  previewLabel1?: string;
  previewLabel2?: string;
  technologies: string[];
  github: string | null;
  appStore: string | null;
  videoDemo: string | null;
  layoutType?: "digital" | "analog" | "mixed-signal";
  processNode?: string;
  metrics?: string;
  imageBg?: "dark" | "light";
};

export const projects: Project[] = [
  /* ================= ACADEMIC DIGITAL & ANALOG IC ================= */
  {
    id: "risc-multicycle-cpu",
    category: "ic-digital",
    layoutType: "digital",
    processNode: "Spartan-6 FPGA",
    metrics: "663 Slice LUTs · 264 FFs · 0 Timing Score @ 50 MHz",
    imageBg: "light",
    title: "16-Bit RISC Multi-Cycle CPU",
    subtitle: "FPGA System Design · NTUST Term Project",
    description:
      "A multi-cycle 16-bit RISC computer built in Verilog HDL and schematic entry for the Xilinx Spartan-6 FPGA (XC6SLX25T). Features a 6-state Moore controller (IF, ID, EXE, MEM, WB, HALT), an 8x16 register file, a 16-bit ALU with NZVC flags, 256x16 distributed instruction and data memories, and a 25-instruction load/store ISA.",
    contribution:
      "Migrated the full processor from schematic capture to structural and behavioral Verilog HDL in Xilinx ISE 14.7, reducing Slice LUT usage from 1,370 to 663 across 277 occupied slices with timing score 0 at 50 MHz. Verified 16 module testbenches and 5 full assembly programs, including a 16-word insertion sort in 1,964 cycles, in both behavioral RTL and post-route simulation.",
    image: "/assets/RISC-CPU-Datapath.png",
    previewImg: "/assets/preview/RISC-CPU-FSM.png",
    previewImg2: "/assets/preview/RISC-CPU-Sim.png",
    previewLabel1: "Multi-Cycle Moore FSM Controller",
    previewLabel2: "Behavioral & Post-Route Insertion Sort Waveforms",
    technologies: [
      "Verilog HDL",
      "Xilinx ISE 14.7",
      "Spartan-6 FPGA",
      "Multi-Cycle FSM",
      "Datapath Design",
      "Post-Route Sim",
    ],
    github: null,
    appStore: null,
    videoDemo: null,
  },
  {
    id: "analog-lab2-opamp",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "0.18-µm CMOS",
    metrics: "79.1–80.7 dB Gain · 61.5°–64.5° PM · 40 nW",
    imageBg: "dark",
    title: "40-nW Two-Stage Miller Op-Amp (Lab 2)",
    subtitle: "Analog IC Design · Subthreshold CMOS Amplifier",
    description:
      "Subthreshold two-stage Miller-compensated operational amplifier and 3-µA PMOS current source designed in 0.18-µm CMOS (cic018.l) at VDD = 1 V with a 1-pF capacitive load. Also includes an optional positive-feedback telescopic cascode amplifier reaching 110.26 dB gain at 69.83 nW.",
    contribution:
      "Sized the weak-inversion differential pair (~10 nA per branch), beta-multiplier bias (R = 2.2 MΩ), and Miller compensation network (RC = 4.19 MΩ, CC = 1.10 pF) in Cadence Virtuoso and simulated TT, FF, and SS corners in Synopsys HSPICE. Achieved 79.14 to 80.70 dB DC gain, 17.86 to 20.10 kHz GBW, 61.45° to 64.52° phase margin, and 38.66 to 41.50 nW power.",
    image: "/assets/Analog-Lab2-OpAmp.png",
    previewImg: "/assets/preview/Analog-Lab2-Bode.png",
    previewImg2: "/assets/preview/Analog-Lab2-Cascode.png",
    previewLabel1: "Open-Loop Gain & Phase Bode Plot (TT / FF / SS)",
    previewLabel2: "Optional Positive-Feedback Telescopic Cascode Schematic",
    technologies: [
      "Cadence Virtuoso",
      "Synopsys HSPICE",
      "0.18-µm CMOS",
      "Subthreshold Bias",
      "Miller Compensation",
      "Corner Analysis",
    ],
    github: null,
    appStore: null,
    videoDemo: null,
  },
  {
    id: "analog-lab3-vref",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "0.18-µm CMOS",
    metrics: "44.4 nW · 62.2 ppm/°C (TT) · 65.2 dB PSRR",
    imageBg: "dark",
    title: "44-nW Subthreshold Voltage Reference (Lab 3)",
    subtitle: "Analog IC Design · Self-Biased CMOS Reference",
    description:
      "Self-biased subthreshold voltage reference in 0.18-µm CMOS at VDD = 1 V generating a 159.6-mV output from the VGS difference between thick-oxide (N_33) and thin-oxide (N_18) NMOS devices, equalized by the Lab 2 two-stage op-amp.",
    contribution:
      "Built the closed-loop reference in Cadence Virtuoso and verified temperature sweeps (-20 °C to 120 °C) and AC PSRR across TT, FF, and SS corners in Synopsys HSPICE. Achieved 44.38 nW at 25 °C TT (39.19 to 72.32 nW worst case), 55.09 to 72.68 dB PSRR at 100 Hz, and temperature coefficients of 62.22 ppm/°C (TT) and 86.34 ppm/°C (FF).",
    image: "/assets/Analog-Lab3-Vref.png",
    previewImg: "/assets/preview/Analog-Lab3-Temp.png",
    previewImg2: "/assets/preview/Analog-Lab3-PSRR.png",
    previewLabel1: "VOUT vs. Temperature (-20 °C to 120 °C, TT)",
    previewLabel2: "PSRR Frequency Response Across TT / FF / SS",
    technologies: [
      "Cadence Virtuoso",
      "Synopsys HSPICE",
      "0.18-µm CMOS",
      "Voltage Reference",
      "PSRR Analysis",
      "Temp Compensation",
    ],
    github: null,
    appStore: null,
    videoDemo: null,
  },
  {
    id: "analog-lab4-dac",
    category: "mixed-signal",
    layoutType: "mixed-signal",
    processNode: "0.18-µm CMOS",
    metrics: "ENOB 3.94–4.00 bits · |INL| ≤ 0.116 LSB · 100 MS/s",
    imageBg: "dark",
    title: "4-Bit W-2W Current-Steering DAC (Lab 4)",
    subtitle: "Analog IC Design · 100 MS/s CMOS Data Converter",
    description:
      "4-bit binary-weighted W-2W current-steering DAC in 0.18-µm CMOS at VDD = 1.8 V with an 80-µA reference current (ILSB = 5 µA) driving 10-kΩ differential loads, validated across all 9 PVT corners (TT/FF/SS at -40, 27, and 125 °C).",
    contribution:
      "Designed the W-2W MOS current-division ladder, minimum-length complementary switch drivers, and trimmed MSB source (M0 = 1.78 µm) in Cadence Virtuoso. Characterized static and dynamic metrics in Spectre ADE Assembler, ViVA, and HSPICE: 1.443 to 1.526 V differential swing, peak |INL| <= 0.116 LSB, peak |DNL| <= 0.204 LSB, and 3.936 to 3.996-bit ENOB for a 49.902-MHz sine at 100 MS/s.",
    image: "/assets/Analog-Lab4-DAC.png",
    previewImg: "/assets/preview/Analog-Lab4-Static.png",
    previewImg2: "/assets/preview/Analog-Lab4-Dynamic.png",
    previewLabel1: "9-Corner Static Staircase, INL & DNL (ViVA)",
    previewLabel2: "Dynamic 49.902-MHz Sine Waveforms (TT / SS / FF)",
    technologies: [
      "Cadence Virtuoso",
      "Spectre ADE",
      "ViVA",
      "HSPICE",
      "Verilog-A",
      "0.18-µm CMOS",
      "W-2W Ladder",
    ],
    github: null,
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
    technologies: [
      "Arduino",
      "Servo",
      "AccelStepper",
      "SoftwareSerial",
      "Kinematics",
    ],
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
    videoDemo:
      "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/IoT-Power-Meter-Demo.mp4",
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
    videoDemo:
      "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/arduino-multimeter-Demo.mp4",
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
    videoDemo:
      "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/arduino-robot-arm-Demo.mp4",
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
    technologies: [
      "SwiftUI",
      "UIKit",
      "Firebase",
      "MVVM",
      "CoreLocation",
      "MapKit",
      "WidgetKit",
      "ActivityKit",
    ],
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
    technologies: [
      "SwiftUI",
      "UIKit",
      "MVVM",
      "CoreML",
      "Vision",
      "PhotosUI",
      "AVFoundation",
    ],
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
      "An interactive iOS app helping computer engineering learners visualize digital logic with real-time simulation of AND/OR/NOT/XOR gates, Full Adder, and Full Subtractor circuits, published on the App Store.",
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
      "An interactive iPadOS storytelling app helping parents and children explore feelings together using the Yale RULER Framework, with story modules, breathing exercises, and trilingual localization.",
    contribution:
      "Product Manager Tech engineering the Breathing Module and Entry Page with reusable UI components, Rive/Lottie animations, AVFoundation, and localization (EN/ID/ZH).",
    image: "/assets/Kimo-App-Icon.png",
    previewImg: "/assets/preview/Kimo-1.png",
    previewImg2: "/assets/preview/Kimo-2.png",
    technologies: [
      "SwiftUI",
      "UIKit",
      "MVVM",
      "Combine",
      "AVFoundation",
      "CoreGraphics",
      "RiveRuntime",
      "Lottie-iOS",
      "Localization",
    ],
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
      "Tech Lead guiding architecture, SwiftLint standards, Jira backlog, and mentoring on debugging and Git. Integrated SwiftUI with UIKit via UIHostingController and introduced unit testing.",
    image: "/assets/CocoLemon-App-Icon.png",
    previewImg: "/assets/preview/CocoLemon-1.jpeg",
    previewImg2: "/assets/preview/CocoLemon-2.jpeg",
    technologies: [
      "UIKit",
      "SwiftUI",
      "Objective-C",
      "CoreData",
      "CloudKit",
      "UIHostingController",
      "MVC",
      "Swift Testing",
      "Jira",
    ],
    github: "https://github.com/Lunardy2509/C8S2-ISC-CocoLemon",
    appStore: null,
    videoDemo:
      "https://pub-85d0ec51a60d4cf7af7ca82e669483bf.r2.dev/CocoLemon-Video-Demo.MP4",
  },
];

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "ic-digital": "Digital FPGA",
  "ic-analog": "Analog IC",
  "mixed-signal": "Mixed-Signal",
  embedded: "Embedded",
  ios: "iOS",
};

export const CATEGORY_COLORS: Record<ProjectCategory, string> = {
  "ic-digital": "text-primary border-primary/30 bg-primary/10",
  "ic-analog": "text-accent border-accent/30 bg-accent/10",
  "mixed-signal": "text-pink-600 dark:text-pink-400 border-pink-500/30 bg-pink-500/10",
  embedded: "text-indigo-600 dark:text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
  ios: "text-sky-600 dark:text-sky-400 border-sky-500/30 bg-sky-500/10",
};

export const ACADEMIC_IC_PROJECTS = projects.filter(
  (p) =>
    p.category === "ic-digital" ||
    p.category === "ic-analog" ||
    p.category === "mixed-signal"
);

export const HARDWARE_PROJECTS = projects.filter(
  (p) => p.category === "embedded"
);

export const IOS_PROJECTS = projects.filter((p) => p.category === "ios");
