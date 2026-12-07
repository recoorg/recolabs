"use client"

import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import { GithubIcon, DiscordIcon, TwitterIcon, WhatsAppIcon } from "@/components/icons"
import StringLights from "@/components/ui/StringLights"

export function FooterWrapper() {
  const location = useLocation()

  // Hide global footer on Dashboard (/dashboard)
  if (location.pathname.startsWith("/dashboard")) {
    return null
  }

  const columns = [
    {
      title: "GUILD",
      links: [
        { label: "About Reco Labs", href: "/about" },
        { label: "Skill Exchange", href: "/" },
        { label: "Curated Projects", href: "/projects" },
        { label: "Technical Blog ↗", href: "https://blog.recolabs.in" },
      ],
    },
    {
      title: "ECOSYSTEM",
      links: [
        { label: "Hackathons & Sprints", href: "/hackathons" },
        { label: "Founder Network", href: "/network" },
        { label: "Guild Roles & Jobs", href: "/jobs" },
        { label: "GitHub Codebases ↗", href: "https://github.com/recoorg" },
      ],
    },
    {
      title: "COMMUNITY",
      links: [
        { label: "Sponsor Reco Labs", href: "/sponsors" },
        { label: "WhatsApp Guild ↗", href: "https://chat.whatsapp.com/IApnk6YLM0l2j1nwcVzRR5" },
        { label: "Discord Guild ↗", href: "https://discord.com/invite/7dk4w37BhP" },
        { label: "devadibxr@gmail.com", href: "mailto:devadibxr@gmail.com" },
      ],
    },
  ]

  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#210340] text-white rounded-t-[40px] sm:rounded-t-[48px] pt-24 sm:pt-28 pb-12 px-6 lg:px-16 mt-8 font-pixel"
    >
      {/* Christmas String Lights along a linear top line at Footer */}
      <div className="absolute top-0 inset-x-0 h-52 sm:h-56 z-0 pointer-events-auto">
        <StringLights
          theme="dark"
          twinkle={true}
          colors={["#FFBD4F", "#7543E3", "#FF4D6D", "#22C55E", "#C7A8FF"]}
          count={26}
          sag={0}
          depth={0}
          swing={0.25}
          bulbSize={0.85}
          glow={1.1}
          brightness={1.1}
          wireColor="#15141A"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3A0F6E]">
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 w-fit hover:opacity-90 transition-opacity">
              <img
                src="/logo-white.png"
                alt="Reco Labs Logo"
                className="h-9 w-auto object-contain"
              />
              <span className="text-2xl sm:text-3xl tracking-tight text-white">Reco Labs</span>
            </Link>
            <p className="text-sm text-[#C7A8FF] max-w-sm leading-relaxed">
              The Skill Exchange for curious Mind. Started as a Grade 10 project to fix daily problems, now a global open-source collective for young builders.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="https://chat.whatsapp.com/IApnk6YLM0l2j1nwcVzRR5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFBD4F] hover:bg-[#f0ad3e] text-[#15141A] text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-[#15141A]" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://discord.com/invite/7dk4w37BhP"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#3A0F6E] border border-[#7543E3] hover:bg-[#7543E3] text-white text-xs font-bold transition-colors"
              >
                <DiscordIcon className="w-3.5 h-3.5" />
                <span>Discord</span>
              </a>
              <a
                href="https://github.com/recoorg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#3A0F6E] border border-[#7543E3] hover:bg-[#7543E3] text-white text-xs font-bold transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-widest text-[#C7A8FF]">
                  {col.title}
                </span>
                {col.links.map((link) =>
                  link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-white/90 hover:text-[#FFBD4F] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.href}
                      className="text-sm text-white/90 hover:text-[#FFBD4F] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#C7A8FF]">
            © 2026 Reco Labs · Founded by Aditya &amp; Tanish · Built by curious minds worldwide.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/adibxr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#C7A8FF] hover:text-[#FFBD4F] transition-colors inline-flex items-center gap-1"
              title="Founder X"
            >
              <TwitterIcon className="w-3.5 h-3.5" />
              <span>@adibxr</span>
            </a>
            <Link
              to="/privacy"
              className="text-xs sm:text-sm text-[#C7A8FF] hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default FooterWrapper
