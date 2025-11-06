"use client"

import Link from "next/link"

const medoniq = {
  id: "medoniq",
  title: "Medoniq – Digital Healthcare Platform",
  excerpt:
    "A digital health platform designed to streamline communication between doctors and patients while ensuring privacy, speed, and efficiency through centralized data management.",
  category: "HealthTech | UI/UX Design | Startup Innovation",
  date: "2024",
  content: `<strong>Overview</strong>

Medoniq is a digital health platform designed to streamline communication between doctors and patients while ensuring privacy, speed, and efficiency. It centralizes patient data, appointments, and consultations in one intuitive dashboard, accessible through both web and mobile devices.

<strong>Context</strong>

Modern healthcare systems face administrative overload and data fragmentation. Patients struggle to access medical records easily, and clinics waste valuable time in manual scheduling. We aimed to fix that with a cloud-based solution built around usability and clarity — a space where technology serves both patients and practitioners.

<strong>Research & User Discovery</strong>

We interviewed medical professionals and patients from local clinics to map their daily frustrations:

- Doctors wanted quick access to organized patient histories
- Patients wanted transparency and control over their data
- Both wanted less paperwork and faster scheduling

This research inspired Medoniq's dual dashboard system:

<strong>Doctor's View:</strong> For appointment management, diagnosis recording, and communication.

<strong>Patient's View:</strong> For booking, viewing prescriptions, and chatting securely.

<strong>UI/UX Design Process</strong>

Designed fully in Figma, Medoniq follows accessibility-first principles:

- <strong>Wireframing:</strong> Initial low-fidelity prototypes tested for navigation clarity
- <strong>Branding:</strong> Calming medical palette (white, blue, and mint green)
- <strong>Typography:</strong> Rounded sans-serif fonts for readability
- <strong>High-Fidelity Prototype:</strong> Showcased at the iSchool competition finals

<strong>My Role</strong>

- Designed entire user experience from concept to final prototype
- Built interactive mockups for presentation
- Co-developed business plan and product pitch
- Presented to a national judging panel at the British University in Egypt

<strong>Outcome</strong>

🏆 Promising Startup Award – Startup Teens 2024

The project was praised for its practicality, design clarity, and strong business potential.

<strong>Future Direction</strong>

The next step is developing a cloud-based version using React and Firebase, integrating AI for appointment prediction and patient analytics. Medoniq's goal remains simple — make healthcare digital, accessible, and humane.`,
  keyPoints: [
    "Digital health platform for streamlined doctor-patient communication",
    "Centralized patient data, appointments, and consultations",
    "Dual dashboard system optimized for both doctors and patients",
    "Research-driven design based on healthcare professional interviews",
    "Accessibility-first approach with intuitive user experience",
    "Figma-based design with calming medical color palette",
    "Promising Startup Award – Startup Teens 2024",
    "Future development with React, Firebase, and AI integration",
  ],
}

const cascade = {
  id: "cascade",
  title: "Cascade: Hybrid Renewable Energy System for Industrial Power Management",
  excerpt:
    "An intelligent retrofit solution that transforms traditional diesel generators into hybrid renewable systems using solar, wind, and smart battery storage with IoT control.",
  category: "Energy | IoT | Sustainability",
  date: "2024",
  content: `Cascade is my applied solution to a pressing industrial problem: factories and large facilities in Egypt often rely on diesel or gasoline generators, which are expensive, inefficient, and heavily polluting.

Cascade was designed to convert existing generator setups into hybrid renewable systems, combining solar and wind energy with smart battery storage and IoT control.

The project's mission is to help industries reduce fuel consumption and emissions while maintaining reliable, uninterrupted electricity for their operations.

<strong>System Overview</strong>

Cascade consists of three integrated subsystems:

<strong>Energy Harvesting</strong> — Hybrid input from solar PV and micro wind turbines.

<strong>Energy Storage</strong> — Smart battery management using lithium-ion technology.

<strong>System Orchestration</strong> — Control firmware and IoT dashboard for monitoring and automation.

The orchestration layer intelligently decides:
- When to harvest power from solar or wind sources
- When to charge or discharge the batteries
- When to synchronize with the generator as backup during low renewable output

This ensures 24/7 power reliability while significantly reducing fuel dependency.

<strong>Hardware & Integration</strong>

The system integrates multiple components seamlessly:

- <strong>Solar PV Array:</strong> Sized for industrial daytime load profiles
- <strong>Micro Wind Turbines:</strong> Provide continuous charging during low sunlight hours
- <strong>Battery Energy Storage System (BESS):</strong> Uses lithium-ion cells with a Battery Management System (BMS) that monitors voltage, temperature, and state of charge
- <strong>Inverter/Charger:</strong> Supports generator and grid input, prioritizing renewable sources automatically
- <strong>IoT Telemetry:</strong> A lightweight microcontroller (ESP32) sends live data to the cloud dashboard

All subsystems are modular, allowing easy integration into existing generator infrastructure.

<strong>Software Architecture</strong>

The firmware controls all local operations: balancing energy input and output, preventing deep battery discharge, and handling BMS alerts and safety cutoffs.

The cloud-based dashboard visualizes system metrics including power generation breakdown, battery charge/discharge rates, real-time fuel and emissions savings, and predictive analytics for maintenance scheduling.

The dashboard was built using React.js front end and Firebase backend, enabling secure access for engineers and factory managers.

<strong>Key Technical Challenges & Solutions</strong>

<strong>Power Intermittency:</strong> Renewable sources vary depending on sunlight and wind speed. Solution: Implemented dynamic power balancing through smart firmware that buffers power in batteries and shifts to generator mode only when essential.

<strong>Synchronization & Transition:</strong> Switching between generator, solar, and battery must be seamless. Solution: Introduced a timed ramp-up/ramp-down control system and prioritized non-critical load shedding during transitions.

<strong>Monitoring Accuracy:</strong> Sensor drift could cause wrong battery behavior. Solution: Used calibrated sensors, redundant telemetry paths, and periodic recalibration routines for high data fidelity.

<strong>Cost & Scalability:</strong> Factories vary in load size and generator models. Solution: Designed Cascade as a modular retrofit system adaptable to both small and large setups, minimizing installation cost.

<strong>Results & Impact</strong>

During prototype testing at Fanni Mobtaker 2024, Cascade achieved up to 40% reduction in generator runtime and 30–35% fuel savings during operation cycles, with stable voltage and minimal downtime even under fluctuating weather conditions.

Cascade was featured on ON TV and Al-Hayat TV for its innovative impact and environmental contribution, and was recognized as a finalist among the top national sustainability projects of 2024.

<strong>Lessons Learned</strong>

Through Cascade, I learned the importance of balancing engineering precision with user-focused design. The technical side — sensors, firmware, power logic — matters, but so does making the system easy for non-engineers to monitor and trust.

This experience strengthened my skills in IoT development, system design, and renewable integration.

<strong>Future Vision</strong>

The next stage of Cascade focuses on expanding energy sources, using machine learning for optimal energy distribution, developing an industrial-grade dashboard, and partnering with renewable energy firms to pilot in real factories.

Ultimately, Cascade represents a bridge between clean energy innovation and industrial reliability — a step toward sustainable manufacturing in Egypt and beyond.`,
  keyPoints: [
    "Hybrid renewable energy system for industrial applications",
    "40% reduction in generator runtime with 30-35% fuel savings",
    "Integration of solar PV, micro wind turbines, and lithium-ion battery storage",
    "Smart IoT firmware for dynamic power balancing and orchestration",
    "Cloud-based React.js dashboard with real-time monitoring and analytics",
    "Modular retrofit design adaptable to existing generator infrastructure",
    "Seamless synchronization between renewable, battery, and generator power",
    "Award recognition as finalist in top national sustainability projects 2024",
  ],
}

const aura = {
  id: "aura",
  title: "AURA (Aqua Flow) – Smart Water Control System",
  excerpt:
    "An innovative IoT-based system that redefines household and business water management through real-time monitoring, temperature control, and mobile automation.",
  category: "IoT | Sustainability | Smart Homes",
  date: "2024",
  content: `<strong>Where Technology Meets Tranquility</strong>

AURA (Aqua Flow) is an innovative IoT-based system that redefines how households and businesses manage water. It combines real-time flow monitoring, temperature control, and mobile automation to make water usage smarter, safer, and more efficient.

The project aims to solve one of the world's most pressing environmental issues — water waste — by providing users with precise control over every drop they use. This system can be integrated into any existing faucet and communicates wirelessly with a companion mobile app, allowing remote control, automatic shut-off, and real-time analytics of water consumption.

<strong>Context & Motivation</strong>

In Egypt and across the world, the overuse of water in households and industrial settings leads to millions of liters wasted daily. Many people are unaware of how much they consume or leave taps running unconsciously.

As a student at Borg Al Arab Technological University – IT Department, I wanted to create a solution that merges engineering, sustainability, and user-centered design. Our team decided to focus on IoT for environmental efficiency, resulting in the birth of AURA.

The goal wasn't just to make another smart device — but to design a responsible lifestyle tool that balances comfort, conservation, and innovation.

<strong>Research & Problem Analysis</strong>

We conducted surveys across multiple households and small businesses to understand how water is used daily. The findings were clear:

- Over 60% of respondents left faucets running while multitasking
- Few had access to real-time water tracking
- High water bills were a common concern

From this, we identified three major challenges:

- Lack of real-time feedback on water usage
- No automation or smart control at the faucet level
- Limited awareness of water waste consequences

These findings shaped the system's key features — real-time monitoring, remote control, and data visualization.

<strong>Technical Design & Architecture</strong>

The AURA system is built around the ESP32 microcontroller, connected to:

- A flow sensor to measure water rate in liters per minute
- A temperature sensor to monitor and maintain safe temperatures
- A solenoid valve to control flow automatically
- A Wi-Fi module to connect to the AURA mobile app

All readings are processed and displayed in a React Native mobile app, which offers:

- Dashboard with consumption statistics
- Notifications for leaks or overuse
- Temperature presets for comfort and safety
- Remote faucet control and scheduling

The backend uses Firebase for authentication, data storage, and synchronization across devices.

<strong>Design & Experience</strong>

The AURA brand identity was designed around calmness and precision:

- Color palette: Blue tones for water and trust, accented with white and silver
- Interface: Clean typography, clear icons, and smooth transitions
- User flow: From onboarding to daily use, the app prioritizes simplicity

Wireframes were tested with sample users, and feedback led to improvements in button layout, notification style, and readability under sunlight.

<strong>My Role</strong>

I was responsible for system quality management and front-end logic, ensuring that sensor data was reliable and displayed in real-time. Additionally, I coordinated between the hardware and software teams, documented system flow, and contributed to UI consistency and branding.

<strong>Outcomes & Recognition</strong>

- Improved water efficiency by up to 30% during testing
- Successfully demonstrated at university exhibitions
- Featured on ON TV and Al-Hayat TV as an innovative student-led sustainability project
- Praised for combining environmental impact with modern technology

<strong>Impact & Future Vision</strong>

AURA aims to evolve into a smart utility ecosystem, managing both water and electricity under one AI-driven platform. The next step includes integrating machine learning for predictive usage insights and anomaly detection.

AURA proves that sustainability doesn't have to sacrifice convenience — technology can make everyday actions part of a smarter, greener world.`,
  keyPoints: [
    "IoT-based smart water control system for households and businesses",
    "30% improvement in water efficiency during testing",
    "Real-time flow monitoring with temperature control",
    "Mobile app with remote control, scheduling, and leak detection",
    "React Native front-end with Firebase backend integration",
    "ESP32 microcontroller with flow and temperature sensors",
    "Featured on ON TV and Al-Hayat TV for sustainability innovation",
    "Future roadmap for AI-driven predictive insights and anomaly detection",
  ],
}

const BlogPost = ({ params }) => {
  const postId = params?.id || "medoniq"
  const posts = {
    medoniq,
    cascade,
    aura, // Added aura to posts mapping
  }

  const post = posts[postId] || medoniq

  return (
    <main className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <Link
            href="/#blog"
            className="inline-flex items-center text-accent hover:text-accent/80 transition-colors mb-6 text-sm font-medium"
          >
            ← Back to Blog
          </Link>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">{post.category}</span>
            <span className="text-muted-foreground">{post.date}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="prose prose-invert max-w-none">
          <div
            className="text-base md:text-lg text-foreground/90 leading-relaxed space-y-4 mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Key Points Section */}
        <div className="mt-16 pt-12 border-t border-border">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Key Points</h2>

          <ul className="grid gap-4">
            {post.keyPoints.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-4 p-4 bg-card border border-border/50 rounded-lg hover:border-accent/30 transition-colors"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </span>
                <span className="text-foreground/90 leading-relaxed pt-0.5">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}

export default BlogPost
