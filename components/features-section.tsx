"use client"

import { useEffect, useRef, useState } from "react"
import { Cpu, Wifi, Code2, Database, Boxes, Cable } from "lucide-react"

const features = [
  {
    title: "Custom Firmware Development",
    description:
      "Tailored embedded firmware for microcontrollers and SoCs. From bare-metal to RTOS-based solutions optimized for your hardware specifications.",
    icon: Cpu,
    size: "large",
  },
  {
    title: "IoT Device Integration",
    description:
      "Connect sensors, actuators, and edge devices to cloud platforms. Real-time data collection with MQTT, HTTP, and custom protocols.",
    icon: Wifi,
    size: "medium",
  },
  {
    title: "Frontend Dashboards",
    description:
      "Responsive web interfaces for device monitoring and control. Real-time data visualization with React and modern frameworks.",
    icon: Code2,
    size: "medium",
  },
  {
    title: "Backend Infrastructure",
    description:
      "Scalable APIs and data pipelines for IoT applications. Database design, authentication, and cloud deployment on AWS, Azure, or GCP.",
    icon: Database,
    size: "large",
  },
  {
    title: "Hardware-Software Integration",
    description:
      "End-to-end integration from PCB design consultation to cloud deployment. Seamless communication between hardware and software layers.",
    icon: Boxes,
    size: "medium",
  },
  {
    title: "Protocol Implementation",
    description:
      "Support for industry-standard protocols: I2C, SPI, UART, CAN, Modbus, BLE, LoRaWAN, and custom communication protocols.",
    icon: Cable,
    size: "medium",
  },
]

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="features" ref={sectionRef} className="relative z-10">
      <div className="bg-white rounded-t-[3rem] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(0,0,0) 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div
            className={`text-center mb-12 sm:mb-20 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-sm font-medium mb-6">
              <Boxes className="w-4 h-4 mr-2 text-slate-600" />
              Full-Stack IoT Development
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 text-balance mb-4 sm:mb-6">
              Complete{" "}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Hardware + Software
              </span>{" "}
              Solutions
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
              From embedded firmware to cloud platforms, we deliver end-to-end IoT solutions that bring your hardware to
              life.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group transition-all duration-1000 ${feature.size === "large" ? "md:col-span-2" : ""}`}
                style={{
                  transitionDelay: isVisible ? `${300 + index * 100}ms` : "0ms",
                }}
              >
                <div className="bg-white rounded-2xl p-6 sm:p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-200 hover:border-slate-300">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 group-hover:text-slate-700 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
