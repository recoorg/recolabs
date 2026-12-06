"use client"

import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Lock,
  Cpu,
  Cloud,
  Check,
  Terminal,
  Rocket,
  Layers,
  Globe,
} from "lucide-react"
import { usePageMeta } from "@/hooks/usePageMeta"
import { TimelineAnimation } from "@/components/ui/timeline-animation"
import HalftoneReveal from "@/components/ui/HalftoneReveal"

type VaultKey = "recolabs" | "hardware" | "hacks"

interface VaultItem {
  eyebrow: string
  lang: string
  title: string
  desc: string
  href: string
  files: { name: string; meta: string }[]
}

const VAULTS: Record<VaultKey, VaultItem> = {
  recolabs: {
    eyebrow: "PRIMARY · CORE RUNTIME",
    lang: "Active · TypeScript",
    title: "recoorg / recolabs",
    desc: "Core runtime engine powering peer skill exchanges, guild directories, and live hackathon aggregation.",
    href: "https://github.com/recoorg/recolabs",
    files: [
      { name: "src/engine/runtime.ts", meta: "Engine · 12.8 KB" },
      { name: "ARCHITECTURE.md", meta: "Docs · 4.6 KB" },
      { name: "package.json", meta: "Config · 1.2 KB" },
    ],
  },
  hardware: {
    eyebrow: "CAD & PCB · FIRMWARE",
    lang: "KiCAD · C++20",
    title: "recoorg / hardware-lab",
    desc: "Open-source microcontroller schematics, RTOS firmware, and parametric 3D CAD enclosures.",
    href: "https://github.com/recoorg",
    files: [
      { name: "main-board-rev2.kicad_pcb", meta: "KiCAD PCB · 4 Layers" },
      { name: "firmware/mcu-core.cpp", meta: "C++20 · RTOS" },
      { name: "case-enclosure.step", meta: "3D CAD · Parametric" },
    ],
  },
  hacks: {
    eyebrow: "SCRIPTS · SANDBOXES",
    lang: "GLSL · Python",
    title: "recoorg / open-hacks",
    desc: "Experimental WebGL2 dispersion shaders, GSAP canvas walkers, and async CLI bridges.",
    href: "https://github.com/recoorg",
    files: [
      { name: "crowd-canvas-engine.ts", meta: "GSAP + Canvas" },
      { name: "liquid-glass-reveal.glsl", meta: "WebGL2 Shader" },
      { name: "hack-night-terminal.py", meta: "CLI Bridge · AsyncIO" },
    ],
  },
}

export function HomePage() {
  usePageMeta({
    title: "Reco Labs — The Skill Exchange & Open-Source Guild for Builders (recolabs.in)",
    description:
      "Official platform of Reco Labs (recolabs.in). The Skill Exchange and global open-source collective for curious minds, student builders, and teenage hackers. Founded by Aditya Raj & Tanish.",
    image: "/twitter-image.png",
  })

  const timelineRef = React.useRef<HTMLDivElement>(null)
  const [activeVault, setActiveVault] = React.useState<VaultKey>("recolabs")
  const [copiedClone, setCopiedClone] = React.useState(false)

  const currentVault = VAULTS[activeVault]

  const handleCopyClone = () => {
    navigator.clipboard
      .writeText("git clone https://github.com/recoorg/recolabs.git")
      .catch(() => {})
    setCopiedClone(true)
    setTimeout(() => setCopiedClone(false), 2000)
  }

  return (
    <div className="w-full bg-white text-[#15141A] selection:bg-[#FFBD4F] selection:text-[#15141A]">
      {/* Upper Deep-Plum Band */}
      <div className="bg-[#210340] rounded-b-[48px] sm:rounded-b-[64px] pb-20 lg:pb-24 overflow-hidden">
        {/* Hero Rectangle with Sweeping Bottom Curves */}
        <section
          ref={timelineRef}
          className="bg-gradient-to-b from-[#210340] via-[#3A0F6E] to-[#F1E7F8] rounded-b-[48px] sm:rounded-b-[64px] border-b border-[#7543E3] pt-32 sm:pt-36 pb-16 px-6 lg:px-16"
        >
          <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
            <TimelineAnimation
              as="span"
              animationNum={0}
              timelineRef={timelineRef}
              className="font-mono text-xs uppercase tracking-widest text-[#C7A8FF] font-semibold"
            >
              THE OPEN BUILDER COLLECTIVE
            </TimelineAnimation>

            <TimelineAnimation
              as="h1"
              animationNum={1}
              timelineRef={timelineRef}
              className="font-serif text-5xl sm:text-7xl lg:text-[84px] leading-[0.95] tracking-tight text-white text-balance max-w-4xl font-normal"
            >
              The Skill Exchange for Curious Minds.
            </TimelineAnimation>

            <TimelineAnimation
              as="p"
              animationNum={2}
              timelineRef={timelineRef}
              className="font-mono text-sm sm:text-base text-[#C7A8FF] text-pretty max-w-2xl leading-relaxed"
            >
              An open collective of young hackers, builders, and makers shipping high-impact software, reverse engineering vaults, and 900+ global hackathons without paywalls.
            </TimelineAnimation>

            <TimelineAnimation
              animationNum={3}
              timelineRef={timelineRef}
              className="flex flex-col items-center gap-3 pt-2"
            >
              <Link
                to="/network"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFBD4F] text-[#15141A] px-8 py-3.5 font-mono text-sm font-bold transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7543E3]"
              >
                <span>Join the Guild</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </TimelineAnimation>
          </div>

          {/* Centered Browser-Style Product Showcase Window */}
          <TimelineAnimation
            animationNum={4}
            timelineRef={timelineRef}
            className="max-w-5xl mx-auto mt-12 relative"
          >
            <div className="rounded-3xl bg-white border border-[#CBC3D7] overflow-hidden shadow-2xl">
              <div className="bg-[#F8F1FF] border-b border-[#CBC3D7] px-4 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#CBC3D7]" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-[#CBC3D7]" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-[#CBC3D7]" aria-hidden="true" />
                </div>
                <div className="rounded-full bg-white border border-[#CBC3D7] px-5 py-1 font-mono text-xs text-[#494454] flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-[#5C22CA]" aria-hidden="true" />
                  <span>recolabs.in/guild</span>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span
                    role="status"
                    aria-label="Live feed synced"
                    className="inline-block w-2.5 h-2.5 rounded-full bg-[#16A34A]"
                  />
                  <span className="font-mono text-[11px] font-semibold text-[#494454] uppercase tracking-wider">
                    Live Feed Synced
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 bg-[#210340] min-h-[280px] lg:min-h-full">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrCYZdBqYgwZY7M8ky3ute6p-YwrsQLHtjJyT4rjnaVoUHKJozdOqVQmXs9MyevgCFoRU7EZWtmFVWfuXTWEziQcbQHJlRf8Y7bbsYoewlI5gZ7onV62LA6oxGWvQgGJ1cuHerB35h6jgfMRYYuziKBOWRN81pwufo8luGVVkUrAGxfe1oF7VmNGF_XsJ3uj8t2J5lo2H23ce8a7mEUDbI2HeqlClQ0--VUlP84SnBH_eE9-AG95CYLATidqR5WHaciY"
                    onError={(e) => {
                      e.currentTarget.src = "/twitter-image.png"
                    }}
                    alt="Reco Labs open builder collective editorial illustration"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                      ECOSYSTEM TELEMETRY
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#15141A] leading-tight font-normal">
                      Proof of Work in Real Time
                    </h2>
                    <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                      Real metrics driven by curiosity, open commits, and zero corporate fluff.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] p-4 flex flex-col gap-1">
                      <span className="font-serif text-4xl text-[#5C22CA] tabular-nums">900+</span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#494454]">
                        Hackathons
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] p-4 flex flex-col gap-1">
                      <span className="font-serif text-4xl text-[#5C22CA] tabular-nums">500+</span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#494454]">
                        Builders
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] p-4 flex flex-col gap-1">
                      <span className="font-serif text-4xl text-[#5C22CA] tabular-nums">20+</span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#494454]">
                        Open Vaults
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] p-4 flex flex-col gap-1">
                      <span className="font-serif text-4xl text-[#5C22CA] tabular-nums">100%</span>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#494454]">
                        Open Source
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyClone}
                    className="rounded-xl bg-[#F2EBF9] border border-[#CBC3D7] p-3.5 flex items-center justify-between gap-2 text-left hover:border-[#7543E3] transition-colors"
                  >
                    <span className="flex items-center gap-2 font-mono text-xs text-[#15141A] truncate">
                      <Terminal className="w-3.5 h-3.5 text-[#5C22CA] shrink-0" aria-hidden="true" />
                      <code>
                        {copiedClone ? "Copied clone command!" : "git clone recolabs.git"}
                      </code>
                    </span>
                    <span className="font-mono text-[11px] font-bold uppercase text-[#5C22CA] shrink-0 flex items-center gap-1">
                      {copiedClone ? <Check className="w-3.5 h-3.5" /> : "0% Fee"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </TimelineAnimation>
        </section>

        {/* 4 White Rounded Cards */}
        <section id="pillars" className="pt-16 pb-12 px-6 lg:px-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <Link
              to="/hackathons"
              className="h-full rounded-2xl bg-white border border-[#CBC3D7] p-8 flex flex-col items-center text-center justify-between gap-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                  AGGREGATION
                </span>
                <h2 className="font-serif text-3xl text-[#15141A] tabular-nums font-normal">
                  900+ Hackathons
                </h2>
              </div>
              <svg className="w-16 h-16 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="pillarGlobeGrad" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9F78FF" />
                    <stop offset="55%" stopColor="#7543E3" />
                    <stop offset="100%" stopColor="#3A0F6E" />
                  </linearGradient>
                </defs>
                <circle cx="32" cy="32" r="22" fill="url(#pillarGlobeGrad)" />
                <ellipse cx="32" cy="32" rx="10" ry="22" stroke="#EBE0FF" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 26H52" stroke="#EBE0FF" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M12 38H52" stroke="#EBE0FF" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="48" cy="16" r="5" fill="#FFBD4F" />
              </svg>
              <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                Youth and collegiate hackathons indexed worldwide via Hack Club API.
              </p>
            </Link>

            <Link
              to="/network"
              className="h-full rounded-2xl bg-white border border-[#CBC3D7] p-8 flex flex-col items-center text-center justify-between gap-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                  ACTIVE GUILD
                </span>
                <h2 className="font-serif text-3xl text-[#15141A] tabular-nums font-normal">
                  500+ Builders
                </h2>
              </div>
              <svg className="w-16 h-16 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="pillarGuildGrad" x1="8" y1="20" x2="56" y2="44" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFBD4F" />
                    <stop offset="45%" stopColor="#9F78FF" />
                    <stop offset="100%" stopColor="#5C22CA" />
                  </linearGradient>
                </defs>
                <rect x="8" y="20" width="48" height="24" rx="12" fill="url(#pillarGuildGrad)" />
                <circle cx="22" cy="32" r="7" fill="#FFFFFF" />
                <circle cx="42" cy="32" r="7" fill="#FFBD4F" />
              </svg>
              <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                Young engineers and student makers shipping across Discord and GitHub.
              </p>
            </Link>

            <Link
              to="/about"
              className="h-full rounded-2xl bg-white border border-[#CBC3D7] p-8 flex flex-col items-center text-center justify-between gap-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                  ORIGIN ROOTS
                </span>
                <h2 className="font-serif text-3xl text-[#15141A] tabular-nums font-normal">
                  Since Grade 10
                </h2>
              </div>
              <svg className="w-16 h-16 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="pillarBoltGrad" x1="18" y1="8" x2="46" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C7A8FF" />
                    <stop offset="50%" stopColor="#7543E3" />
                    <stop offset="100%" stopColor="#3A0F6E" />
                  </linearGradient>
                </defs>
                <path
                  d="M35 10L17 34H31L28 54L47 29H33L35 10Z"
                  fill="url(#pillarBoltGrad)"
                  stroke="url(#pillarBoltGrad)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                Started in 2024 by Aditya &amp; Tanish to solve daily problems openly.
              </p>
            </Link>

            <Link
              to="/projects"
              className="h-full rounded-2xl bg-white border border-[#CBC3D7] p-8 flex flex-col items-center text-center justify-between gap-6 hover:-translate-y-1 transition-transform"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                  OPEN SOURCE
                </span>
                <h2 className="font-serif text-3xl text-[#15141A] tabular-nums font-normal">
                  0% Platform Cut
                </h2>
              </div>
              <svg className="w-16 h-16 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="pillarShieldGrad" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9F78FF" />
                    <stop offset="100%" stopColor="#5C22CA" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 10L50 17V31C50 42.5 42.2 50.8 32 54C21.8 50.8 14 42.5 14 31V17L32 10Z"
                  fill="url(#pillarShieldGrad)"
                  stroke="url(#pillarShieldGrad)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 32L29.5 37.5L40 26.5"
                  stroke="#FFBD4F"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                Unmoderated peer review, open codebases, and zero paywalls.
              </p>
            </Link>
          </div>
        </section>

        {/* Founders Story + 3-Step Rounded Violet Card */}
        <section id="story" className="pt-12 px-6 lg:px-16">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
            <h2 className="font-serif text-4xl sm:text-6xl text-white text-balance font-normal leading-tight">
              From high school experiment to global guild.
            </h2>
            <p className="font-mono text-sm sm:text-base text-[#C7A8FF] text-pretty max-w-2xl leading-relaxed">
              Founded by Aditya and Tanish, Reco Labs is a peer-driven collective where curious minds exchange skills across software, circuits, and open-source infrastructure.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7543E3] text-white px-6 py-2.5 font-mono text-sm font-semibold transition-colors hover:bg-[#5C22CA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBD4F]"
            >
              <span>Browse Repositories</span>
            </Link>

            {/* Large Rounded Violet Gradient Card with 3 Numbered Steps */}
            <div className="w-full mt-4 rounded-3xl bg-gradient-to-br from-[#592ACB] to-[#3A0F6E] border border-[#7543E3] p-6 sm:p-8 text-left">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#210340] border border-[#7543E3] p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-white text-[#15141A] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      01
                    </span>
                    <span className="font-serif text-2xl text-white">Join the Guild</span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm text-[#C7A8FF] leading-relaxed">
                    Connect with 500+ young builders and makers worldwide.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#210340] border border-[#7543E3] p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#C7A8FF] text-[#15141A] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      02
                    </span>
                    <span className="font-serif text-2xl text-white">Clone a Vault</span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm text-[#C7A8FF] leading-relaxed">
                    Pick any open codebase, tutorial, or live hackathon sprint.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#210340] border border-[#7543E3] p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#FFBD4F] text-[#15141A] font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      03
                    </span>
                    <span className="font-serif text-2xl text-white">Ship Without Paywalls</span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm text-[#C7A8FF] leading-relaxed">
                    Get unmoderated peer review and launch with 0% platform cut.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Clean White Middle Band: Featured Repositories & Vaults */}
      <section id="repositories" className="bg-white text-[#15141A] py-20 lg:py-24 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col items-center text-center gap-4 max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5C22CA] font-semibold">
              FEATURED REPOSITORIES &amp; VAULTS
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#15141A] text-balance font-normal leading-tight">
              Selected works &amp; open codebases.
            </h2>

            {/* Interactive Vault Switcher Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2" role="tablist" aria-label="Repository vaults">
              {(
                [
                  { key: "recolabs", label: "recolabs" },
                  { key: "hardware", label: "hardware-lab" },
                  { key: "hacks", label: "open-hacks" },
                ] as const
              ).map((tab) => {
                const active = activeVault === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveVault(tab.key)}
                    className={
                      active
                        ? "rounded-full bg-[#7543E3] text-white px-6 py-2 font-mono text-xs sm:text-sm font-semibold transition-colors"
                        : "rounded-full bg-[#F2EBF9] border border-[#CBC3D7] text-[#15141A] px-6 py-2 font-mono text-xs sm:text-sm font-semibold transition-colors hover:bg-[#EDE5F3]"
                    }
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Rounded Bordered Showcase Container */}
          <div className="rounded-3xl bg-[#F1E7F8] border border-[#CBC3D7] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl bg-[#210340] border border-[#CBC3D7] overflow-hidden h-72 relative"
                aria-label="Reco Labs hardware workbench and firmware schematic illustration"
              >
                <HalftoneReveal
                  src="/logo-white.png"
                  fit="contain"
                  mode="duotone"
                  shape="dot"
                  cellSize={6}
                  angle={45}
                  inkColor="#FFBD4F"
                  accentColor="#7543E3"
                  paperColor="#210340"
                  revealRadius={140}
                  wander={true}
                  clickBurst={true}
                  intro={true}
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                    {currentVault.eyebrow}
                  </span>
                  <span className="rounded-full bg-white border border-[#CBC3D7] px-3 py-1 font-mono text-xs text-[#15141A]">
                    {currentVault.lang}
                  </span>
                </div>
                <a
                  href={currentVault.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-3xl sm:text-4xl text-[#15141A] hover:text-[#5C22CA] transition-colors font-normal"
                >
                  {currentVault.title}
                </a>
                <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                  {currentVault.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentVault.files.map((f) => (
                  <a
                    key={f.name}
                    href={currentVault.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-white border border-[#CBC3D7] p-4 flex flex-col gap-1 hover:border-[#7543E3] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#15141A] truncate">{f.name}</span>
                    <span className="font-mono text-[11px] text-[#494454] tabular-nums">{f.meta}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Ecosystem Modules Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <Link
              to="/projects"
              className="rounded-2xl bg-[#F8F1FF] border border-[#CBC3D7] p-6 flex flex-col gap-3 hover:border-[#7543E3] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-white border border-[#CBC3D7] flex items-center justify-center text-[#5C22CA]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C22CA] font-semibold">
                  VAULTS &amp; TOOLS
                </span>
              </div>
              <h3 className="font-serif text-2xl text-[#15141A] font-normal">
                Curated Engineering Catalogue
              </h3>
              <p className="font-mono text-xs text-[#494454] leading-relaxed">
                Explore open-source developer tools, reverse engineering notes, and hardware schematics vetted by the guild.
              </p>
            </Link>

            <Link
              to="/network"
              className="rounded-2xl bg-[#F8F1FF] border border-[#CBC3D7] p-6 flex flex-col gap-3 hover:border-[#7543E3] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-white border border-[#CBC3D7] flex items-center justify-center text-[#5C22CA]">
                  <Rocket className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C22CA] font-semibold">
                  FOUNDER LAUNCHPAD
                </span>
              </div>
              <h3 className="font-serif text-2xl text-[#15141A] font-normal">
                Builder Profiles &amp; Startups
              </h3>
              <p className="font-mono text-xs text-[#494454] leading-relaxed">
                Claim your Reco builder handle, ship startups to the public directory, and team up with peers worldwide.
              </p>
            </Link>

            <Link
              to="/hackathons"
              className="rounded-2xl bg-[#F8F1FF] border border-[#CBC3D7] p-6 flex flex-col gap-3 hover:border-[#7543E3] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-white border border-[#CBC3D7] flex items-center justify-center text-[#5C22CA]">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C22CA] font-semibold">
                  LIVE HACKATHONS
                </span>
              </div>
              <h3 className="font-serif text-2xl text-[#15141A] font-normal">
                900+ Global Sprints
              </h3>
              <p className="font-mono text-xs text-[#494454] leading-relaxed">
                Real-time feed synced with Hack Club API so student hackers can find in-person and online hackathons fast.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Grid Section */}
      <section id="sponsors" className="bg-white text-[#15141A] py-16 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div className="text-center flex flex-col items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5C22CA] font-semibold">
              SPONSORSHIP &amp; BUILD GRANTS
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#15141A] text-balance font-normal leading-tight">
              Back the next generation of builders.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Tall Lavender Card */}
            <article className="lg:col-span-6 rounded-3xl bg-[#F1E7F8] border border-[#CBC3D7] p-8 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-white border border-[#CBC3D7] flex items-center justify-center text-[#5C22CA]">
                    <Cpu className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                    TIER 01 &amp; 02 · HARDWARE &amp; LAB
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#15141A] font-normal leading-tight">
                  Founding Partner &amp; Hardware Lab Slots
                </h3>
                <p className="font-mono text-xs sm:text-sm text-[#494454] leading-relaxed">
                  Help us sponsor microcontroller dev boards, sensor kits, test benches, glitcher rigs, and global shipping for beginner workshops.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-[#CBC3D7] p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                      TIER 01
                    </span>
                    <h4 className="font-serif text-2xl text-[#15141A] font-normal">
                      Founding Partner
                    </h4>
                  </div>
                  <Link
                    to="/sponsors"
                    className="inline-flex items-center justify-center rounded-full bg-[#7543E3] text-white px-4 py-2 font-mono text-xs font-semibold hover:bg-[#5C22CA] transition-colors"
                  >
                    + Claim Slot
                  </Link>
                </div>

                <div className="rounded-2xl bg-white border border-[#CBC3D7] p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                      TIER 02
                    </span>
                    <h4 className="font-serif text-2xl text-[#15141A] font-normal">
                      Hardware Lab
                    </h4>
                  </div>
                  <Link
                    to="/sponsors"
                    className="inline-flex items-center justify-center rounded-full bg-[#7543E3] text-white px-4 py-2 font-mono text-xs font-semibold hover:bg-[#5C22CA] transition-colors"
                  >
                    + Claim Slot
                  </Link>
                </div>
              </div>
            </article>

            {/* Right Stacked Column */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* Dark Plum Card */}
              <article className="rounded-3xl bg-[#210340] text-white border border-[#3A0F6E] p-8 flex flex-col justify-between gap-6 flex-1">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#3A0F6E] border border-[#7543E3] flex items-center justify-center text-[#FFBD4F]">
                      <Cloud className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C7A8FF]">
                      TIER 03 &amp; 04 · COMPUTE &amp; BOUNTIES
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
                    Cloud, Compute &amp; Community Tiers
                  </h3>
                  <ul className="flex flex-col gap-2 font-mono text-xs sm:text-sm text-[#C7A8FF]">
                    <li>• Server instances, LLM credits, and deployment infrastructure</li>
                    <li>• High school hackathon prize bounties and student mentorship</li>
                    <li>• Zero corporate bloat — 100% goes to hands-on build projects</li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to="/sponsors"
                    className="inline-flex items-center justify-center rounded-full bg-[#7543E3] text-white px-6 py-2.5 font-mono text-xs sm:text-sm font-semibold hover:bg-[#5C22CA] transition-colors"
                  >
                    Claim Cloud Slot
                  </Link>
                  <Link
                    to="/sponsors"
                    className="inline-flex items-center justify-center rounded-full bg-[#3A0F6E] border border-[#7543E3] text-white px-6 py-2.5 font-mono text-xs sm:text-sm font-semibold hover:bg-[#7543E3] transition-colors"
                  >
                    Claim Community Slot
                  </Link>
                </div>
              </article>

              {/* Warm Amber Gold Card */}
              <article className="rounded-3xl bg-[#FFBD4F] text-[#15141A] border border-[#CBC3D7] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif text-3xl text-[#15141A] font-normal">
                    0% Corporate Bloat
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-[#15141A]/90 max-w-sm leading-relaxed">
                    Reach Aditya &amp; Tanish directly at devadibxr@gmail.com to sponsor a sprint or hardware drop.
                  </p>
                </div>
                <a
                  href="mailto:devadibxr@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15141A] text-white px-6 py-2.5 font-mono text-xs sm:text-sm font-semibold shrink-0 hover:bg-[#210340] transition-colors"
                >
                  Sponsor Reco Labs
                </a>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Rounded Violet Banner Card */}
      <section id="join" className="bg-white py-16 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto rounded-[40px] bg-gradient-to-br from-[#592ACB] via-[#7543E3] to-[#3A0F6E] border border-[#7543E3] text-white p-10 sm:p-12 lg:p-16 flex flex-col items-center text-center gap-6">
          <h2 className="font-serif text-4xl sm:text-6xl text-white text-balance font-normal leading-tight">
            Built by hackers, for hackers.
          </h2>
          <p className="font-mono text-sm sm:text-base text-white/95 text-pretty max-w-2xl leading-relaxed">
            100% open source. Join 500+ young builders shipping software, circuits, and hackathons together on WhatsApp, Discord, and GitHub.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://chat.whatsapp.com/IApnk6YLM0l2j1nwcVzRR5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFBD4F] text-[#15141A] px-8 py-3.5 font-mono text-sm font-bold transition-transform duration-150 hover:-translate-y-0.5"
            >
              <span>Join WhatsApp Guild</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/recoorg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#210340] border border-[#C7A8FF] text-white px-8 py-3.5 font-mono text-sm font-semibold transition-colors hover:bg-[#3A0F6E]"
            >
              Explore GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
