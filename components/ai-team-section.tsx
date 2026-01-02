"use client"

import { useState, useEffect, useRef } from "react"
import { Users, Cpu, Wifi, Code, Database } from "lucide-react"

const teamMembers = [
  {
    name: "Harshit Kohli",
    role: "Embedded System Engineer",
    icon: Cpu,
    expertise: "Firmware Development, IoT Protocols, Hardware Integration",
    description: "Specializes in low-level programming and custom firmware for embedded systems",
  },
  {
    name: "Harshit Dhote",
    role: "IoT Engineer",
    icon: Wifi,
    expertise: "IoT Architecture, Sensor Networks, Edge Computing",
    description: "Designs and implements scalable IoT solutions with real-time data processing",
  },
  {
    name: "Anuj Yadav",
    role: "Frontend Developer",
    icon: Code,
    expertise: "React, Next.js, Real-time Dashboards",
    description: "Creates intuitive interfaces for visualizing hardware data and system controls",
  },
  {
    name: "Akshara Gupta",
    role: "Backend Developer",
    icon: Database,
    expertise: "API Development, Cloud Integration, Database Architecture",
    description: "Builds robust backend systems for data processing and cloud connectivity",
  },
]

export function AITeamSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % teamMembers.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="team" ref={sectionRef} className="relative z-10">
      <div className="bg-white rounded-b-[3rem] pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div
              className={`inline-flex items-center gap-2 bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-medium mb-6 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Users className="w-4 h-4" />
              Meet Our Team
            </div>

            <h2
              className={`text-4xl md:text-5xl font-bold text-slate-900 mb-4 transition-all duration-1000 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              The Team Behind{" "}
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Tech-Ardpi32
              </span>
            </h2>

            <p
              className={`text-xl text-slate-600 max-w-2xl mx-auto transition-all duration-1000 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              A multidisciplinary team bridging hardware and software to build complete IoT solutions
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {teamMembers.map((member, index) => {
                const Icon = member.icon
                return (
                  <div
                    key={member.name}
                    onClick={() => setActiveIndex(index)}
                    className={`cursor-pointer transition-all duration-500 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    } ${activeIndex === index ? "transform scale-105" : "hover:scale-102"}`}
                    style={{ transitionDelay: `${600 + index * 100}ms` }}
                  >
                    <div
                      className={`bg-white rounded-2xl p-6 border-2 transition-all duration-300 ${
                        activeIndex === index
                          ? "border-blue-500 shadow-xl"
                          : "border-slate-200 hover:border-slate-300 shadow-md"
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div
                          className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-colors ${
                            activeIndex === index ? "bg-gradient-to-br from-blue-500 to-teal-500" : "bg-slate-100"
                          }`}
                        >
                          <Icon className={`w-12 h-12 ${activeIndex === index ? "text-white" : "text-slate-600"}`} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h3>
                        <p className="text-sm font-medium text-blue-600 mb-3">{member.role}</p>
                        <div className="text-xs text-slate-500 leading-relaxed">{member.expertise}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div
              className={`bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-slate-200 transition-all duration-1000 delay-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div
                  className={`w-32 h-32 rounded-full flex items-center justify-center border-4 border-white shadow-lg bg-gradient-to-br from-blue-500 to-teal-500`}
                >
                  {(() => {
                    const Icon = teamMembers[activeIndex].icon
                    return <Icon className="w-16 h-16 text-white" />
                  })()}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{teamMembers[activeIndex].name}</h3>
                  <p className="text-lg font-medium text-blue-600 mb-3">{teamMembers[activeIndex].role}</p>
                  <p className="text-slate-600 leading-relaxed mb-4">{teamMembers[activeIndex].description}</p>
                  <div className="inline-block bg-white px-4 py-2 rounded-full border border-slate-200">
                    <span className="text-sm text-slate-700 font-medium">{teamMembers[activeIndex].expertise}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
