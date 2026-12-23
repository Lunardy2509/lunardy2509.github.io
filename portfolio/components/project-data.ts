// File: components/project-data.ts
import type { Locale } from "../lib/i18n";

export type ProjectCategory =
  | "ic-digital"
  | "ic-analog"
  | "mixed-signal"
  | "embedded"
  | "ios";

export type LayoutType = "digital" | "analog" | "mixed-signal";

export type ProjectTranslation = {
  title: string;
  subtitle: string;
  description: string;
  contribution: string;
  metrics?: string;
};

export type Project = {
  id: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  description: string;
  contribution: string;
  zh: ProjectTranslation;
  image: string;
  previewImg: string | null;
  previewImg2: string | null;
  previewLabel1?: string;
  previewLabel2?: string;
  technologies: string[];
  github: string | null;
  appStore: string | null;
  videoDemo: string | null;
  layoutType?: LayoutType;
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
    zh: {
      title: "16 位元多週期 RISC 中央處理器",
      subtitle: "FPGA 系統設計實務 · 臺科大期末專題",
      metrics: "663 Slice LUTs · 264 正反器 · 50 MHz 時序誤差 0",
      description:
        "以 Verilog HDL 與電路圖輸入在 Xilinx Spartan-6 FPGA（XC6SLX25T）上實作的 16 位元多週期 RISC 計算機。系統包含 6 狀態摩爾控制器（IF、ID、EXE、MEM、WB、HALT）、8×16 暫存器檔案、具 NZVC 旗標的 16 位元 ALU、256×16 分散式指令與資料記憶體，以及 25 條載入/儲存架構指令集。",
      contribution:
        "於 Xilinx ISE 14.7 將整顆處理器由期中電路圖設計改寫為結構化與行為層級 Verilog HDL，使 Slice LUT 使用量由 1,370 降至 663（佔用 277 個 Slice），並在 50 MHz 下達成時序評分 0。完成 16 個模組測試平台與 5 支完整組合語言程式（包含 1,964 週期完成之 16 字組插入排序）的行為層級與繞線後模擬驗證。",
    },
    image: "/assets/RISC-V-16b-Complete-Computer.png",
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
    id: "fpga-ai-accelerator",
    category: "ic-digital",
    layoutType: "digital",
    processNode: "Arty A7 FPGA · 16-nm FinFET",
    metrics: "3.64× Total Speedup · 5.5–6.8× Recognition · 2.95 mW @ 100 MHz",
    imageBg: "light",
    title: "INT8 CNN AI Accelerator SoC",
    subtitle: "Low Power SoC Design · Digilent Arty A7 FPGA",
    description:
      "A hardware/software co-designed INT8 CNN AI accelerator integrated into a LiteX VexRiscv SMP Linux SoC on the Digilent Arty A7 FPGA for real-time facial recognition, built to benchmark custom hardware acceleration directly against single- and dual-core CPU execution.",
    contribution:
      "Designed and verified the Verilog RTL Accelerator Core featuring an 8-lane parallel INT8 MAC PE array with power-of-two requantization, 8 ReLU/bypass units, dedicated CONV/POOL/FC FSM controllers, result packer, and dual-port 64-bit BRAM interface over AXI4-Lite and AXI4-Stream DMA. Benchmarked on the Digilent Arty A7 against VexRiscv CPU execution (729.8 ms single-core / 615.2 ms dual-core software vs. 226.1 ms / 200.2 ms with hardware acceleration), achieving 3.64× overall speedup (1.3 to 3.2 FPS) and 5.5–6.8× recognition speedup (~20 ms core compute), plus 16-nm FinFET (N16ADFP) DC synthesis at 100 MHz (763,934 µm², 2.95 mW SAIF power with clock gating).",
    zh: {
      title: "INT8 卷積神經網路 AI 加速器晶片系統",
      subtitle: "低功率系統晶片設計 · Digilent Arty A7 FPGA",
      metrics: "整體加速 3.64× · 辨識加速 5.5–6.8× · 100 MHz 功耗 2.95 mW",
      description:
        "整合於 Digilent Arty A7 FPGA 上 LiteX VexRiscv SMP Linux 系統晶片之軟硬體協同 INT8 CNN AI 加速器，應用於即時人臉辨識系統，並與單核心及雙核心純 CPU 軟體執行進行實機效能對比。",
      contribution:
        "以 Verilog RTL 設計並驗證 Accelerator Core，包含 8 通道平行 INT8 MAC 處理單元陣列（支援位移再量化與飽和處理）、8 組 ReLU／旁路單元、專用 CONV／POOL／FC 狀態機控制器、資料打包器，並透過 AXI4-Lite 控制暫存器與 AXI4-Stream DMA 銜接雙埠 64 位元 BRAM。於 Arty A7 實測相較純 CPU 執行（單核 729.8 ms／雙核 615.2 ms），搭配硬體加速器降至 226.1 ms／200.2 ms，達成 3.64× 整體加速（1.3 至 3.2 FPS）與 5.5–6.8× 辨識加速（硬體運算約 20 ms）；另完成 N16ADFP 16-nm FinFET 100 MHz DC 合成，總面積 763,934 µm²、時脈閘控後 SAIF 功耗僅 2.95 mW。",
    },
    image: "/assets/FPGA-AI-Accelerator-Arch.png",
    previewImg: "/assets/preview/FPGA-AI-Accelerator-Core.png",
    previewImg2: "/assets/preview/FPGA-AI-Accelerator-Benchmark.jpg",
    previewLabel1: "Accelerator Core Internal Datapath & Controllers",
    previewLabel2: "Digilent Arty A7 Dual-Core Hardware Acceleration Benchmark",
    technologies: [
      "Verilog HDL",
      "Digilent Arty A7",
      "LiteX / VexRiscv",
      "AXI4-Lite & DMA",
      "INT8 CNN Accelerator",
      "Synopsys DC (16-nm)",
      "Clock Gating",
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
    title: "40-nW Two-Stage Miller Op-Amp",
    subtitle: "Analog IC Design · Subthreshold CMOS Amplifier",
    description:
      "Subthreshold two-stage Miller-compensated operational amplifier and 3-µA PMOS current source designed in 0.18-µm CMOS (cic018.l) at VDD = 1 V with a 1-pF capacitive load. Also includes an optional positive-feedback telescopic cascode amplifier reaching 110.26 dB gain at 69.83 nW.",
    contribution:
      "Sized the weak-inversion differential pair (~10 nA per branch), beta-multiplier bias (R = 2.2 MΩ), and Miller compensation network (RC = 4.19 MΩ, CC = 1.10 pF) in Cadence Virtuoso and simulated TT, FF, and SS corners in Synopsys HSPICE. Achieved 79.14 to 80.70 dB DC gain, 17.86 to 20.10 kHz GBW, 61.45° to 64.52° phase margin, and 38.66 to 41.50 nW power.",
    zh: {
      title: "40-nW 兩級密勒補償運算放大器",
      subtitle: "類比積體電路設計 · 次臨界區 CMOS 放大器",
      metrics: "增益 79.1–80.7 dB · 相位裕度 61.5°–64.5° · 功耗 40 nW",
      description:
        "採用 0.18-µm CMOS 製程模型（cic018.l）設計之次臨界區兩級密勒補償運算放大器與 3-µA PMOS 電流源，操作於 VDD = 1 V 並驅動 1-pF 電容負載；另包含選做之正回授折疊/望遠鏡串疊放大器，在 69.83 nW 功耗下達到 110.26 dB 直流增益。",
      contribution:
        "於 Cadence Virtuoso 設計弱反轉區差動輸入對（每支路約 10 nA）、Beta 倍增器偏壓電路（R = 2.2 MΩ）與密勒補償網路（RC = 4.19 MΩ、CC = 1.10 pF），並以 Synopsys HSPICE 驗證 TT、FF、SS 三種製程角落。實測模擬結果達成 79.14 至 80.70 dB 直流增益、17.86 至 20.10 kHz 單位增益頻寬、61.45° 至 64.52° 相位裕度及 38.66 至 41.50 nW 總功耗。",
    },
    image: "/assets/lab2_2_two_stage_opamp.png",
    previewImg: "/assets/preview/Analog-Lab2-Bode.png",
    previewImg2: "/assets/lab2_3_telescopic_cascode_opamp.png",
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
    title: "44-nW Subthreshold Voltage Reference",
    subtitle: "Analog IC Design · Self-Biased CMOS Reference",
    description:
      "Self-biased subthreshold voltage reference in 0.18-µm CMOS at VDD = 1 V generating a 159.6-mV output from the VGS difference between thick-oxide (N_33) and thin-oxide (N_18) NMOS devices, equalized by the Lab 2 two-stage op-amp.",
    contribution:
      "Built the closed-loop reference in Cadence Virtuoso and verified temperature sweeps (-20 °C to 120 °C) and AC PSRR across TT, FF, and SS corners in Synopsys HSPICE. Achieved 44.38 nW at 25 °C TT (39.19 to 72.32 nW worst case), 55.09 to 72.68 dB PSRR at 100 Hz, and temperature coefficients of 62.22 ppm/°C (TT) and 86.34 ppm/°C (FF).",
    zh: {
      title: "44-nW 次臨界區參考電壓源",
      subtitle: "類比積體電路設計 · 自偏壓 CMOS 參考電壓源",
      metrics: "功耗 44.4 nW · 溫度係數 62.2 ppm/°C（TT）· PSRR 65.2 dB",
      description:
        "於 0.18-µm CMOS 製程與 VDD = 1 V 條件下設計之自偏壓次臨界參考電壓源，利用厚氧化層（N_33）與薄氧化層（N_18）NMOS 之 VGS 壓差產生約 159.6 mV 穩定輸出，並整合 Lab 2 兩級運算放大器進行雙支路回授平衡。",
      contribution:
        "在 Cadence Virtuoso 完成閉迴路電路建構，並於 Synopsys HSPICE 進行 -20 °C 至 120 °C 溫度掃描與 TT、FF、SS 角落之交流電源拒斥比（PSRR）模擬。於 25 °C TT 下功耗僅 44.38 nW（全條件最差 72.32 nW），100 Hz 下 PSRR 達 55.09 至 72.68 dB，TT 與 FF 角落溫度係數分別為 62.22 ppm/°C 與 86.34 ppm/°C。",
    },
    image: "/assets/lab3_1_sch_voltage_reference.png",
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
    title: "4-Bit W-2W Current-Steering DAC",
    subtitle: "Analog IC Design · 100 MS/s CMOS Data Converter",
    description:
      "4-bit binary-weighted W-2W current-steering DAC in 0.18-µm CMOS at VDD = 1.8 V with an 80-µA reference current (ILSB = 5 µA) driving 10-kΩ differential loads, validated across all 9 PVT corners (TT/FF/SS at -40, 27, and 125 °C).",
    contribution:
      "Designed the W-2W MOS current-division ladder, minimum-length complementary switch drivers, and trimmed MSB source (M0 = 1.78 µm) in Cadence Virtuoso. Characterized static and dynamic metrics in Spectre ADE Assembler, ViVA, and HSPICE: 1.443 to 1.526 V differential swing, peak |INL| <= 0.116 LSB, peak |DNL| <= 0.204 LSB, and 3.936 to 3.996-bit ENOB for a 49.902-MHz sine at 100 MS/s.",
    zh: {
      title: "4 位元 W-2W 電流導引式 DAC",
      subtitle: "類比積體電路設計 · 100 MS/s CMOS 數位類比轉換器",
      metrics: "ENOB 3.94–4.00 位元 · |INL| ≤ 0.116 LSB · 100 MS/s",
      description:
        "採用 0.18-µm CMOS 製程與 VDD = 1.8 V 設計之 4 位元二進位加權 W-2W 電流導引式數位類比轉換器，以 80-µA 參考電流（ILSB = 5 µA）驅動 10-kΩ 差動負載，並通過 9 組 PVT 角落（TT/FF/SS 搭配 -40、27、125 °C）全面驗證。",
      contribution:
        "在 Cadence Virtuoso 設計 W-2W MOS 電流分流階梯、最小通道長度互補開關驅動器及微調 MSB 電流源（M0 = 1.78 µm），並透過 Spectre ADE Assembler、ViVA 與 HSPICE 交叉驗證靜態與動態特性：差動輸出擺幅 1.443 至 1.526 V、最大 |INL| ≤ 0.116 LSB、最大 |DNL| ≤ 0.204 LSB，且在 100 MS/s 下輸入 49.902-MHz 正弦波達 3.936 至 3.996 位元 ENOB。",
    },
    image: "/assets/lab4_W2W_DAC_sch.png",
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
  {
    id: "analog-lab5-opamp",
    category: "ic-analog",
    layoutType: "analog",
    processNode: "16-nm FinFET (ADFP)",
    metrics: "74.8–75.0 dB Gain · 131.6–144.7 kHz GBW · 60.2°–60.8° PM · 73.2–78.8 nW",
    imageBg: "dark",
    title: "Sub-100-nW 16-nm FinFET Two-Stage Op-Amp",
    subtitle: "Analog IC Design · Weak-Inversion FinFET Miller Amplifier",
    description:
      "Sub-100-nW two-stage Miller-compensated operational amplifier with a nulling resistor and a 100-µA PMOS current source designed in the ADFP 16-nm FinFET virtual process (tsmcN16) at VDD = 0.8 V driving a 1-pF capacitive load across TT, FF, and SS corners.",
    contribution:
      "Designed the weak-inversion FinFET op-amp (all 11 devices at L = 240 nm) with an 18.07-nA VT-referenced beta-multiplier (R = 2.2 MΩ, K = 4) and Miller compensation (RC = 750 kΩ, CC = 300 fF) in Cadence Virtuoso, exported CDL netlists, and simulated TT, FF, and SS corners in Synopsys HSPICE and WaveView. Achieved 74.76 to 74.97 dB DC gain, 131.61 to 144.67 kHz GBW, 60.16° to 60.77° phase margin, >75 dB gain margin, and 73.24 to 78.82 nW power (cutting power by 17% in the final output-stage scaling iteration), alongside a trimmed 100.00-µA current source across all corners.",
    zh: {
      title: "次 100-nW 16-nm FinFET 兩級運算放大器",
      subtitle: "類比積體電路設計 · 弱反轉區 FinFET 密勒補償放大器",
      metrics: "增益 74.8–75.0 dB · GBW 131.6–144.7 kHz · 相位裕度 60.2°–60.8° · 功耗 73.2–78.8 nW",
      description:
        "採用 ADFP 16-nm FinFET 虛擬製程（tsmcN16）於 VDD = 0.8 V 設計之次 100-nW 兩級密勒補償運算放大器（含歸零電阻）與 100-µA PMOS 電流源，驅動 1-pF 電容負載並於 TT、FF 與 SS 製程角落全面驗證。",
      contribution:
        "在 Cadence Virtuoso 設計全弱反轉區 FinFET 運算放大器（11 顆電晶體皆採 L = 240 nm）、18.07-nA VT 參考 Beta 倍增器偏壓電路（R = 2.2 MΩ、K = 4）與密勒補償網路（RC = 750 kΩ、CC = 300 fF），匯出 CDL 網表後以 Synopsys HSPICE 與 WaveView 驗證 TT/FF/SS 角落。最終達成 74.76 至 74.97 dB 直流增益、131.61 至 144.67 kHz 單位增益頻寬、60.16° 至 60.77° 相位裕度、大於 75 dB 增益裕度與 73.24 至 78.82 nW 總功耗（最終輸出級縮放迭代使功耗降低 17%），電流源亦於三角落精準達成 100.00 µA。",
    },
    image: "/assets/lab5_2_sch.png",
    previewImg: null,
    previewImg2: null,
    technologies: [
      "Cadence Virtuoso",
      "Synopsys HSPICE",
      "WaveView",
      "16-nm FinFET (ADFP)",
      "Weak Inversion",
      "Miller Compensation",
      "Corner Analysis",
    ],
    github: null,
    appStore: null,
    videoDemo: null,
  },

  /* ================= EMBEDDED / HARDWARE ================= */
  {
    id: "iotracker",
    category: "embedded",
    processNode: "Custom 65×31 mm PCB · ESP32-S3",
    metrics: "MPU-9250 DMP IRQ · R/P/Y Shock · BQ24072 + TPS62040",
    title: "IoTracker — Low-Power Smart Cargo PCB",
    subtitle: "Semiconductor Sensors & Devices · Custom ESP32-S3 PCB",
    description:
      "A compact 65×31 mm low-power custom PCB evolution of the IoT Container Tracking System built around an ESP32-S3-WROOM-1, MPU-9250 9-axis IMU, BME280 environmental sensor, NEO-8M GPS, and SSD1306 OLED with hardware power-path management and real-time directional shock detection.",
    contribution:
      "Engineered the ESP32-S3 low-power firmware and sensor bring-up on our custom 2-layer KiCad PCB (BQ24072 USB-C Li-Ion charger, TPS62040 buck converter, software-gated SYS_EN rail, and ADC battery gauge). Configured the MPU-9250 Digital Motion Processor (DMP) at 10 Hz with active-low latched hardware interrupts (IMU_INT) and 6-axis quaternion Roll/Pitch/Yaw fusion to classify impact orientation—signaling vertical/tilted shocks with a red LED and horizontal/flat shocks with a yellow LED—while streaming telemetry over Wi-Fi/MQTT and updating the OLED display.",
    zh: {
      title: "IoTracker 低功耗智慧貨櫃追蹤自製 PCB",
      subtitle: "半導體感測器與元件期末專題 · ESP32-S3 客製電路板",
      metrics: "MPU-9250 DMP 硬體中斷 · 姿態角衝擊判別 · BQ24072 + TPS62040",
      description:
        "延續物聯網貨櫃追蹤系統全面微型化與低功耗升級之 65×31 mm 客製電路板，整合 ESP32-S3-WROOM-1、MPU-9250 九軸慣性感測器、BME280 環境感測器、NEO-8M GPS、SSD1306 OLED 螢幕與完整電池電源管理，支援即時方向性衝擊偵測。",
      contribution:
        "負責客製雙層 KiCad 電路板（整合 BQ24072 USB-C 鋰電池充電管理、TPS62040 高效率降壓穩壓器、SYS_EN 電源閘控與電池電壓量測）上的 ESP32-S3 低功耗韌體與感測器整合。設定 MPU-9250 內部 DMP（10 Hz）搭配低電位鎖存硬體中斷腳位（IMU_INT）與六軸四元數姿態解算（Roll／Pitch／Yaw），即時判別衝擊方向並以 RGB LED 顯示（紅色代表垂直／傾斜衝擊、黃色代表水平衝擊），同時透過 Wi-Fi／MQTT 上傳感測資料並顯示於 OLED。",
    },
    image: "/assets/IoTracker-Board.png",
    previewImg: "/assets/preview/IoTracker-PCB.png",
    previewImg2: "/assets/preview/IoTracker-2.png",
    previewLabel1: "Populated KiCad 3D Render of IoTracker v1.00 PCB",
    previewLabel2: "IoTracker v1.00 Bottom Silkscreen & Test Pads Render",
    technologies: [
      "ESP32-S3",
      "KiCad PCB",
      "MPU-9250 DMP",
      "Hardware Interrupts",
      "BME280",
      "NEO-8M GPS",
      "SSD1306 OLED",
      "BQ24072 / TPS62040",
      "MQTT",
    ],
    github: "https://github.com/Lunardy2509/IoTracker",
    appStore: null,
    videoDemo: "/assets/IoTracker-Demo.mp4",
  },
  {
    id: "iot-container",
    category: "embedded",
    title: "IoT Container Tracking System",
    subtitle: "Embedded Hardware · Thesis Project",
    description:
      "An IoT-powered smart container tracking system for real-time monitoring of cargo conditions (location, temperature, vibration) during transit, built around an ESP32 microcontroller with GPS, DHT, and MPU6050 sensors.",
    contribution:
      "Led development of the IoT tracking system: ESP32 firmware integrating TinyGPS++ (GPS), DHT (temperature), and MPU6050 (vibration), transmitting data via GSM (TinyGsmClient) and MQTT (PubSubClient) to a remote dashboard.",
    zh: {
      title: "物聯網智慧貨櫃追蹤系統",
      subtitle: "嵌入式硬體 · 大學畢業專題論文",
      description:
        "以 ESP32 微控制器為核心打造的物聯網智慧貨櫃監測系統，整合 GPS、DHT 溫濕度與 MPU6050 震動感測器，可在貨物運輸途中即時掌握位置、溫度與衝擊震動狀態。",
      contribution:
        "主導整套追蹤系統開發與 ESP32 韌體實作，串接 TinyGPS++（定位）、DHT（溫度）與 MPU6050（震動）感測資料，並透過 GSM（TinyGsmClient）與 MQTT（PubSubClient）回傳至遠端監控儀表板。",
    },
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
    zh: {
      title: "SCARA 五自由度機械手臂",
      subtitle: "機電整合 · Arduino 機械手臂平台",
      description:
        "基於 Arduino 開發之五自由度 SCARA（選擇順應性裝配機械手臂），應用於機器人教學、運動學實驗與自動化原型驗證。",
      contribution:
        "於機構與安裝組負責機械組裝與硬體配線整合，使用 AccelStepper 建置伺服馬達與步進馬達驅動控制，並調校運動控制邏輯使各關節作動平順精準。",
    },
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
    zh: {
      title: "物聯網分散式電力監測表",
      subtitle: "分散式感測網路 · 60+ ESP8266 節點部署",
      description:
        "於印尼西爪哇德波市多間教室實際部署超過 60 組 ESP8266 感測節點的物聯網用電與溫度監測系統，即時量測各空間耗電量並彙整至中央儀表板。",
      contribution:
        "協助開發可擴展的多節點監測架構，整合 DHT 溫度與 ACS712 電流感測器，設定 MQTT（PubSubClient）通訊協定並確保各節點資料穩定、準確回傳至中央監控平台。",
    },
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
    zh: {
      title: "Arduino 開源數位三用電表",
      subtitle: "太陽能光電量測 · 開源硬體教具",
      description:
        "專為太陽能光電教學設計的開源 Arduino 數位電表，結合 ACS712 感測模組與 LiquidCrystal 液晶螢幕，可即時量測最高 5A 之交直流電流、電壓與輸出功率。",
      contribution:
        "擔任硬體與韌體整合技術負責人，完成電壓、電流與功率即時量測與顯示功能，協助課堂進行太陽能發電效率實驗教學。",
    },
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
    zh: {
      title: "Arduino 三自由度機械手臂",
      subtitle: "動作錄製與重播 · 搖桿即時操控",
      description:
        "具備搖桿手動操控與電位計動作錄製／重播功能的三自由度機械手臂，完整示範自動化流程與機電控制原理。",
      contribution:
        "主導三自由度機械手臂的機構組裝與 Arduino 程式開發，實作搖桿即時控制及可重複執行的動作序列錄製與重播功能。",
    },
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
    zh: {
      title: "BSDGo",
      subtitle: "iOS 應用程式 · BSD Link 通勤接駁助手",
      description:
        "專為 BSD Link 接駁巴士乘客打造的原生 iOS 通勤應用，整合 MapKit 互動地圖、WidgetKit 鄰近站牌小工具，以及 Live Activity 即時動態與到站提醒通知。",
      contribution:
        "擔任 iOS 開發者，使用 SwiftUI 與 UIKit 實作 MapKit／CoreLocation 地圖定位、WidgetKit 主畫面小工具以及 Live Activity 與到站推播提醒功能。",
    },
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
    zh: {
      title: "Ripely",
      subtitle: "iOS 應用程式 · 裝置端機器學習水果熟度辨識",
      description:
        "結合 CoreML 與 Vision 裝置端影像分類模型的智慧 iOS 應用，透過 AVFoundation 與 PhotosUI 相機介面即時辨識蘋果成熟度。",
      contribution:
        "擔任技術負責人與 iOS 開發者，實作 CoreML／Vision 裝置端即時推論流程、AVFoundation／PhotosUI 拍攝與相簿匯入介面，以及 SwiftUI／UIKit 使用者體驗。",
    },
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
    zh: {
      title: "Logic Lab Circuit",
      subtitle: "iOS 應用程式 · 互動式數位邏輯模擬器",
      description:
        "協助資訊與電子工程學習者視覺化理解數位邏輯的互動式 iOS 應用，支援 AND、OR、NOT、XOR 邏輯閘以及全加器、全減器電路之即時模擬，已上架至 App Store。",
      contribution:
        "獨立開發者，以 SwiftUI 搭配 TCA（The Composable Architecture）架構打造沙盒式邏輯模擬器，完整負責產品構思、互動體驗設計至 App Store 正式上架。",
    },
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
    zh: {
      title: "Kimo",
      subtitle: "iPadOS 應用程式 · 親子情緒繪本學習",
      description:
        "依據耶魯大學 RULER 情緒素養架構設計的互動式 iPadOS 親子故事應用，結合故事模組、呼吸引導練習與三語系在地化，陪伴家長與孩子一起認識情緒。",
      contribution:
        "擔任技術產品經理，負責開發呼吸練習模組與入口頁面，建置可重複使用的 UI 元件，整合 Rive／Lottie 動畫、AVFoundation 音效與英／印／中三語系在地化。",
    },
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
    zh: {
      title: "CocoLemon",
      subtitle: "iOS 應用程式 · 團體旅遊規劃原型",
      description:
        "於三週敏捷衝刺中以 UIKit 與 CoreData 打造的概念驗證 iOS 應用，透過協作表單與客製化行程方案簡化團體旅遊規劃流程。",
      contribution:
        "擔任技術組長，主導程式架構、SwiftLint 程式碼規範與 Jira 任務管理，並協助團隊進行除錯與 Git 協作；同時透過 UIHostingController 整合 SwiftUI 與 UIKit 並導入單元測試。",
    },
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

export function getLocalizedProject(project: Project, locale: Locale) {
  if (locale === "zh-TW") {
    return {
      title: project.zh.title,
      subtitle: project.zh.subtitle,
      description: project.zh.description,
      contribution: project.zh.contribution,
      metrics: project.zh.metrics ?? project.metrics,
    };
  }
  return {
    title: project.title,
    subtitle: project.subtitle,
    description: project.description,
    contribution: project.contribution,
    metrics: project.metrics,
  };
}

export const CATEGORY_LABELS: Record<ProjectCategory, Record<Locale, string>> = {
  "ic-digital": { en: "Digital FPGA", "zh-TW": "數位 FPGA" },
  "ic-analog": { en: "Analog IC", "zh-TW": "類比 IC" },
  "mixed-signal": { en: "Mixed-Signal", "zh-TW": "混合訊號" },
  embedded: { en: "Embedded", "zh-TW": "嵌入式硬體" },
  ios: { en: "iOS", "zh-TW": "iOS" },
};

export const LAYOUT_TYPE_LABELS: Record<LayoutType, Record<Locale, string>> = {
  digital: { en: "Digital", "zh-TW": "數位電路" },
  analog: { en: "Analog", "zh-TW": "類比電路" },
  "mixed-signal": { en: "Mixed-Signal", "zh-TW": "混合訊號" },
};

export const CATEGORY_COLORS: Record<ProjectCategory, string> = {
  "ic-digital": "text-primary border-primary/30 bg-primary/10",
  "ic-analog": "text-accent border-accent/30 bg-accent/10",
  "mixed-signal":
    "text-pink-600 dark:text-pink-400 border-pink-500/30 bg-pink-500/10",
  embedded:
    "text-indigo-600 dark:text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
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
