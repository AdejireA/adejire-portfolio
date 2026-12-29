import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import HeadingText from "@/components/HeadingText";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { projects as featuredProjects } from "@/data/projects";
import { useSeo } from "@/hooks/useSeo";

const archiveProjects = [
  {
    id: "solar-monitoring",
    title: "Solar Energy Monitoring System",
    category: "Embedded systems / Energy",
    status: "Built and tested",
    summary: "ESP32-based telemetry for an off-grid solar installation, monitoring solar generation, battery conditions, inverter load and panel temperature.",
    problem: "Off-grid installations often lack an independent way to observe energy flow and battery conditions without relying on reporting from the inverter or charge controller.",
    contribution: "Designed the ESP32 sensing and telemetry firmware, integrated dual INA226 monitors, an AC current clamp and a DS18B20 temperature probe, then published readings to an MQTT broker over TLS.",
    result: "A documented prototype completed around 25 hours of continuous operation and recorded more than 100 data points. It is an observational monitoring tool, not a certified meter or battery-management system.",
    stack: "ESP32 · INA226 · MQTT/TLS · DS18B20",
    repo: "https://github.com/AdejireA/solar-energy-monitoring-system",
  },
  {
    id: "battery-anomaly-edge",
    title: "Battery Anomaly Detection at the Edge",
    category: "Machine learning / Edge computing",
    status: "Research project",
    summary: "A lightweight, unsupervised approach to flagging unusual lithium-ion battery discharge behaviour on Raspberry Pi-class hardware.",
    problem: "Battery anomaly detection is difficult when labelled fault data is scarce and deployment hardware has limited compute.",
    contribution: "Designed a causal-residual scoring method, trained per-cell Isolation Forest models on NASA Ames and CALCE ageing datasets, and validated inference on a Raspberry Pi 3B+.",
    result: "Across four validation/test cells, the frozen models reported clean false-positive rates of 1.9–4.1%. Predictions were replicated on the Pi at roughly 64 ms median per-cycle latency. The system has not been field-deployed.",
    stack: "Python · Isolation Forest · NASA Ames / CALCE · Raspberry Pi",
    repo: "https://github.com/AdejireA/battery-anomaly-edge",
  },
  {
    id: "agricultural-field-scout",
    title: "ROS 2 Agricultural Robot: Control and Fail-Safe Evaluation",
    category: "Robotics / Simulation",
    status: "Final-year project",
    summary: "ROS 2 traded control between an operator and Nav2, with a stop on command loss, evaluated in a simulated maize field.",
    problem: "A field robot needs predictable handover between autonomous navigation and a human operator, plus a reliable stop response when commands disappear.",
    contribution: "Built the ROS 2 arbitration node that decides whether the operator or Nav2 controls a simulated TurtleBot3 Waffle, with a mode topic and a 0.5 s command timeout in autonomous mode. Evaluated it in a simulated maize field, with a program standing in for the operator.",
    result: "60 accepted simulation trials, 20 per condition. Mission time was 388.73\u00a0±\u00a01.49\u00a0s undisturbed and 431.57\u00a0±\u00a03.08\u00a0s with two takeovers (+11.0%). All 40 takeovers finished with no recorded rock contact. After command loss, the robot was at rest in 0.553\u00a0±\u00a00.018\u00a0s and travelled 0.177\u00a0±\u00a00.020\u00a0m. No field trials.",
    stack: "ROS 2 Jazzy · Nav2 · Gazebo Harmonic · Python",
    repo: "https://github.com/AdejireA/ros2-field-robot-traded-control",
  },
  {
    id: "autonomous-sumo-robot",
    title: "Autonomous Sumo Robot",
    category: "Embedded robotics",
    status: "Built and tested",
    summary: "Built and tested an Arduino-based autonomous sumo robot that searches for opponents using ultrasonic sensors and avoids arena boundaries using calibrated IR sensors.",
    problem: "A sumo robot has to tell a nearby opponent apart from the arena edge and react correctly to each, with staying inside the boundary taking priority over chasing an opponent.",
    contribution: "Built a four-wheel robot on an Arduino Uno and L298N motor driver, with two motors per side on a prebuilt 4WD chassis, powered by a 2S2P pack of four 18650 cells (7.4 V nominal). Front and rear ultrasonic sensors detect opponents within 15 cm, while four calibrated IR sensors (threshold 300) detect the boundary. Firmware gives boundary avoidance priority over opponent detection: a 400 ms timed escape movement on edge detection, a rotate-right search when no opponent is found, and a drive-toward-target attack once one is.",
    result: "A physically assembled and tested prototype. Tests on an off-white tiled arena with a black boundary confirmed boundary avoidance, autonomous movement, and opponent detection using a nearby object.",
    stack: "Arduino Uno · L298N motor driver · Ultrasonic + IR sensors · 4WD chassis",
    repo: "https://github.com/AdejireA/autonomous-sumo-robot",
  },
  {
    id: "smart-home-automation",
    title: "Smart Home Automation System",
    category: "Embedded systems",
    status: "Built",
    summary: "A microcontroller-based prototype for monitoring environmental conditions and automating appliance control.",
    problem: "Manual appliance control provides limited environmental awareness and automation.",
    contribution: "Designed the system architecture, selected and integrated sensors, and implemented the firmware and control logic.",
    result: "A functional prototype combining sensor readings, wireless communication and appliance switching.",
    stack: "Microcontroller firmware · Environmental sensors · Wireless communication · Embedded C",
  },
  {
    id: "unmanned-ground-vehicle",
    title: "Unmanned Ground Vehicle",
    category: "Robotics platform",
    status: "Prototype",
    summary: "A modular small-scale ground robot designed as a starting point for future autonomous systems work.",
    problem: "Autonomy experiments benefit from a platform that separates mobility, sensing and processing so components can be changed independently.",
    contribution: "Designed a modular chassis, implemented embedded motor control and incorporated mounting points for sensors.",
    result: "A sensor-ready platform intended for later navigation and autonomy development.",
    stack: "Embedded motor control · Chassis design · Sensor integration",
  },
];

const featuredSlugs = new Set(featuredProjects.map(project => project.slug));
const moreProjects = archiveProjects.filter(project => !featuredSlugs.has(project.id));

const Projects = () => {
  useSeo({
    title: "Projects",
    description: "A mix of embedded systems, robotics simulation and applied machine learning, documenting not only what worked but the limits of each result.",
    path: "/projects",
  });
  const [openProject, setOpenProject] = useState<string | null>(null);

  return (
    <Layout>
      <section className="page-shell py-14 md:py-20">
        <p className="eyebrow mb-4">Selected work</p>
        <h1 className="max-w-3xl">Projects built to answer a question.</h1>
        <p className="mt-5 max-w-2xl text-body text-muted-foreground">
          A mix of embedded systems, robotics simulation and applied machine learning. I try to document not only what worked, but also the limits of each result.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">{featuredProjects.map(project => <Link to={`/projects/${project.slug}`} key={project.slug} className="group overflow-hidden border border-border bg-card">{project.image && <div className="aspect-[4/3] overflow-hidden bg-secondary"><img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={project.image} alt={project.imageAlt} loading="lazy"/></div>}<div className="p-5"><p className="eyebrow">{project.field}</p><h2 className="mt-2"><HeadingText>{project.title}</HeadingText></h2><p className="mt-2 text-body text-muted-foreground">{project.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-ui text-primary">Read case study <ArrowUpRight size={15}/></span></div></Link>)}</div>
        <h2 className="mt-16">More projects</h2>
        <div className="mt-12 border-t border-border">
          {moreProjects.map((project, index) => {
            const isOpen = openProject === project.id;
            return (
              <article key={project.id} className="border-b border-border">
                <button
                  className="group grid w-full gap-3 py-6 text-left sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-start sm:gap-5"
                  aria-expanded={isOpen}
                  onClick={() => setOpenProject(isOpen ? null : project.id)}
                >
                  <span className="font-mono text-label text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="eyebrow block">{project.category}</span>
                    <span className="mt-1 block font-display text-subhead font-bold tracking-[-0.02em] transition-colors group-hover:text-primary">{project.title}</span>
                    <span className="mt-2 block max-w-3xl text-body text-muted-foreground">{project.summary}</span>
                  </span>
                  <span className="font-mono text-label text-muted-foreground sm:pt-1">{isOpen ? "− CLOSE" : "+ DETAILS"}</span>
                </button>

                {isOpen && (
                  <div className="grid gap-6 pb-7 pl-0 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-5">
                    <span />
                    <div className="grid gap-5 md:grid-cols-3">
                      <div>
                        <h2 className="eyebrow mb-2">Problem</h2>
                        <p className="text-body text-muted-foreground">{project.problem}</p>
                      </div>
                      <div>
                        <h2 className="eyebrow mb-2">My work</h2>
                        <p className="text-body text-muted-foreground">{project.contribution}</p>
                      </div>
                      <div>
                        <h2 className="eyebrow mb-2">Result & limits</h2>
                        <p className="text-body text-muted-foreground">{project.result}</p>
                      </div>
                      <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                        <p className="text-ui text-muted-foreground">{project.stack}</p>
                        {project.repo && (
                          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ui text-primary hover:underline">
                            <Github size={15} /> Source code <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
