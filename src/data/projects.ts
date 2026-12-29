import gazeboFarmEnvironment from "@/assets/ros2-gazebo-topdown-environment.webp";
import scoutingRoute from "@/assets/ros2-autonomous-scouting-route.webp";
import interventionLocations from "@/assets/ros2-intervention-locations.webp";
import batteryScoreDrift from "@/assets/battery-score-drift.webp";
import batteryCleanFpr from "@/assets/battery-clean-fpr.webp";
import solarInstalledSystem from "@/assets/solar-installed-system.webp";
import solarControllerBoard from "@/assets/solar-controller-board.webp";

export type Project = { slug: string; title: string; caseStudyTitle?: string; field: string; year: string; summary: string; challenge: string; contribution: string; outcome: string; resultsSource?: string; limitations: string; stack: string[]; repo: string; image?: string; imageAlt?: string; navigationImage?: string; navigationAlt?: string; secondaryImage?: string; secondaryAlt?: string };

export const projects: Project[] = [
  {
    slug: "agricultural-field-scout", title: "ROS 2 Agricultural Robot: Control and Fail-Safe Evaluation", field: "Robotics / Autonomous Systems", year: "2026",
    caseStudyTitle: "Experimental Evaluation of Traded Control and Command-Loss Fail-Safe Behaviour in a ROS 2 Agricultural Robot",
    summary: "ROS 2 traded control between an operator and Nav2, with a stop on command loss, evaluated in a simulated maize field.",
    challenge: "A field robot must navigate crop rows while allowing an operator to intervene without competing motion commands. It must also stop when the autonomous command stream is lost.",
    contribution: "Built the ROS 2 arbitration node that decides whether the operator or Nav2 controls a simulated TurtleBot3 Waffle, and the scripts that ran and analysed the trials. Set up Nav2, AMCL localisation, scripted operator takeovers and command-loss tests in a maize field in Gazebo Harmonic.",
    outcome: "The evaluation has 60 accepted simulation trials, 20 per condition: undisturbed, two operator takeovers, and loss of autonomous commands. Mission time was 388.73\u00a0±\u00a01.49\u00a0s undisturbed and 431.57\u00a0±\u00a03.08\u00a0s with two takeovers (+11.0%). All 40 takeovers finished with no recorded rock contact. After command loss, the robot was at rest in 0.553\u00a0±\u00a00.018\u00a0s and travelled 0.177\u00a0±\u00a00.020\u00a0m. Values are mean ± sample standard deviation.",
    resultsSource: "https://github.com/AdejireA/ros2-field-robot-traded-control/blob/main/results/final/trial_summary.csv",
    limitations: "This is a simulation study, with no field trials or safety certification. A program took the operator's place so that every takeover followed the same procedure, so human operators were not tested. Nav2 planned on a saved map and did not avoid obstacles missing from it.",
    stack: ["ROS 2 Jazzy", "Nav2", "AMCL", "Gazebo Harmonic", "Python"],
    repo: "https://github.com/AdejireA/ros2-field-robot-traded-control",
    // Unlabelled Gazebo screenshot (Figure 3.4) extracted from Adejire_Final_FYP_Report.pdf,
    // embedded image object X196 (624 x 672).
    image: gazeboFarmEnvironment,
    imageAlt: "Top-down Gazebo simulation view of the agricultural field showing five crop rows, two rock obstacles, and the robot at the lower-left headland",
    navigationImage: scoutingRoute,
    navigationAlt: "Waypoint diagram of the autonomous scouting route through the simulated agricultural field",
    secondaryImage: interventionLocations,
    secondaryAlt: "Manual intervention locations in the simulated field"
  },
  {
    slug: "battery-anomaly-edge", title: "Battery Anomaly Detection at the Edge", field: "Machine Learning / Edge Intelligence", year: "2026",
    summary: "An unsupervised battery-health anomaly pipeline designed for constrained hardware and evaluated across ageing datasets.",
    challenge: "Battery measurements drift as cells age, making static anomaly thresholds unreliable, especially without labelled real-world faults.",
    contribution: "Reworked an initial absolute-feature Isolation Forest approach into a history-relative scoring pipeline, evaluated on NASA and CALCE datasets and replayed on Raspberry Pi 3B+ hardware.",
    outcome: "The project documents the original false-positive problem, the redesigned representation, test-set results, and physical-device inference measurements.",
    limitations: "Synthetic anomaly injection is not equivalent to detecting confirmed field faults; results do not establish deployment readiness.",
    stack: ["Python", "Isolation Forest", "NASA Ames", "CALCE", "Raspberry Pi"],
    repo: "https://github.com/AdejireA/battery-anomaly-edge",
    image: batteryScoreDrift,
    imageAlt: "Comparison of absolute and history-relative anomaly score drift",
    secondaryImage: batteryCleanFpr,
    secondaryAlt: "Clean false-positive rate across history windows"
  },
  {
    slug: "solar-monitoring", title: "Solar Energy Monitoring System", field: "Embedded Systems / Energy", year: "2026",
    summary: "An ESP32 telemetry system for observing solar generation, battery conditions, load current, and temperature.",
    challenge: "Off-grid installations need independent visibility into energy flow and operating conditions without relying entirely on inverter reporting.",
    contribution: "Integrated INA226 current and voltage monitoring, SCT-013 AC sensing, DS18B20 temperature readings, and MQTT telemetry on an ESP32.",
    outcome: "The repository documents an installed prototype, its sensing circuitry, and a continuous-operation test of approximately 25 hours.",
    limitations: "Observational prototype, not a certified energy meter or battery-management system. The prototype's TLS configuration should not be represented as production-grade security.",
    stack: ["ESP32", "INA226", "DS18B20", "MQTT", "Embedded C"],
    repo: "https://github.com/AdejireA/solar-energy-monitoring-system",
    image: solarInstalledSystem,
    imageAlt: "Installed solar energy monitoring hardware",
    secondaryImage: solarControllerBoard,
    secondaryAlt: "Solar monitoring controller board"
  }
];
