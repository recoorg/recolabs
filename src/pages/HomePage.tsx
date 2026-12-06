"use client"

import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Lock,
  Cpu,
  Cloud,
  Rocket,
  Layers,
  Globe,
} from "lucide-react"
import { usePageMeta } from "@/hooks/usePageMeta"
import { TimelineAnimation } from "@/components/ui/timeline-animation"
import { VerifiedBadge } from "@/components/VerifiedBadge"
import "@/components/ui/LabActionButtons.css"

type VaultKey = "recoweb" | "cybersecurity" | "hardware" | "designers" | "gamedev"

interface VaultTheme {
  card: string
  imageFrame: string
  eyebrow: string
  badge: string
  title: string
  desc: string
  fileCard: string
  fileTitle: string
  fileMeta: string
  activeTab: string
}

interface VaultItem {
  eyebrow: string
  lang: string
  title: string
  desc: string
  href: string
  files: { name: string; meta: string }[]
  theme: VaultTheme
}

const VAULTS: Record<VaultKey, VaultItem> = {
  recoweb: {
    eyebrow: "LAB 01 · FULL-STACK & WEB SYSTEMS",
    lang: "TypeScript · React · Edge",
    title: "recoorg / recoweb",
    desc: "Full-stack web engineering lab building open-source platforms, developer portals, edge APIs, and interactive WebGL/UI tools for student builders.",
    href: "https://github.com/recoorg/recolabs",
    files: [
      { name: "src/engine/runtime.ts", meta: "Core · 12.8 KB" },
      { name: "api/network/router.ts", meta: "Edge API · REST" },
      { name: "ui/design-tokens.css", meta: "Tailwind v4 · Tokens" },
    ],
    theme: {
      card: "bg-[#121215] border-[#2A2A32] text-white",
      imageFrame: "bg-[#1A1A20] border-[#2A2A32]",
      eyebrow: "text-[#A1A1AA]",
      badge: "bg-[#1C1C22] border-[#32323B] text-[#E4E4E7]",
      title: "text-white hover:text-[#D4D4D8]",
      desc: "text-[#A1A1AA]",
      fileCard: "bg-[#1A1A20] border-[#2E2E36] hover:border-[#52525B]",
      fileTitle: "text-[#F4F4F5]",
      fileMeta: "text-[#A1A1AA]",
      activeTab: "bg-[#121215] text-white",
    },
  },
  cybersecurity: {
    eyebrow: "LAB 02 · OFFENSIVE & DEFENSIVE SECURITY",
    lang: "Python · Rust · Assembly",
    title: "recoorg / cyber-security",
    desc: "Reverse engineering vaults, CTF writeups, binary analysis, network packet inspection, and ethical red-team sandboxes for curious security researchers.",
    href: "https://github.com/recoorg",
    files: [
      { name: "reversing/elf-unpacker.py", meta: "Binary · Python" },
      { name: "ctf/pwn-notes.md", meta: "Writeups · 18.4 KB" },
      { name: "net/packet-sniffer.rs", meta: "PCAP · Rust" },
    ],
    theme: {
      card: "bg-[#2A1114] border-[#5E2328] text-white",
      imageFrame: "bg-[#1F0C0E] border-[#5E2328]",
      eyebrow: "text-[#E6999E]",
      badge: "bg-[#3A171B] border-[#6E2A30] text-[#F8D7DA]",
      title: "text-white hover:text-[#F2A7AC]",
      desc: "text-[#E0B3B6]",
      fileCard: "bg-[#361619] border-[#63262B] hover:border-[#B5454E]",
      fileTitle: "text-[#FDF2F2]",
      fileMeta: "text-[#D99B9F]",
      activeTab: "bg-[#8F2429] text-white",
    },
  },
  hardware: {
    eyebrow: "LAB 03 · EMBEDDED, PCB & ROBOTICS",
    lang: "KiCAD · C++20 · CAD",
    title: "recoorg / hardware-lab",
    desc: "Open-source microcontroller schematics (ESP32, RP2040, STM32), custom 4-layer PCBs, RTOS firmware, and parametric 3D CAD enclosures for daily automation.",
    href: "https://github.com/recoorg",
    files: [
      { name: "main-board-rev2.kicad_pcb", meta: "KiCAD PCB · 4 Layers" },
      { name: "firmware/mcu-core.cpp", meta: "C++20 · RTOS" },
      { name: "case-enclosure.step", meta: "3D CAD · Parametric" },
    ],
    theme: {
      card: "bg-[#143030] border-[#2E6B69] text-white",
      imageFrame: "bg-[#0F2424] border-[#2E6B69]",
      eyebrow: "text-[#8AD3D1]",
      badge: "bg-[#1B4040] border-[#387D7B] text-[#D7F3F2]",
      title: "text-white hover:text-[#9CE0DE]",
      desc: "text-[#B5DFE0]",
      fileCard: "bg-[#193B3B] border-[#33706E] hover:border-[#5BC0BE]",
      fileTitle: "text-[#F0FAFA]",
      fileMeta: "text-[#8FC9C8]",
      activeTab: "bg-[#2D7A78] text-white",
    },
  },
  designers: {
    eyebrow: "LAB 04 · PRODUCT DESIGN & MOTION",
    lang: "Figma · CSS · Shaders",
    title: "recoorg / designers-lab",
    desc: "Typography-driven design systems, editorial interfaces, interactive micro-animations, and open-source Figma component kits crafted by young designers.",
    href: "https://github.com/recoorg",
    files: [
      { name: "tokens/typography.json", meta: "Instrument · Geist" },
      { name: "motion/spring-presets.ts", meta: "Physics · Motion" },
      { name: "brand/guild-kit.fig", meta: "Figma · Components" },
    ],
    theme: {
      card: "bg-[#F1E7F8] border-[#CBC3D7] text-[#15141A]",
      imageFrame: "bg-[#210340] border-[#CBC3D7]",
      eyebrow: "text-[#5C22CA]",
      badge: "bg-white border-[#CBC3D7] text-[#15141A]",
      title: "text-[#15141A] hover:text-[#5C22CA]",
      desc: "text-[#494454]",
      fileCard: "bg-white border-[#CBC3D7] hover:border-[#7543E3]",
      fileTitle: "text-[#15141A]",
      fileMeta: "text-[#494454]",
      activeTab: "bg-[#7543E3] text-white",
    },
  },
  gamedev: {
    eyebrow: "LAB 05 · ENGINES, SHADERS & PLAY",
    lang: "Godot · Three.js · GLSL",
    title: "recoorg / gamedev-lab",
    desc: "Indie game prototypes, custom GLSL shaders, procedural world generation, and 48-hour game-jam builds shipped together by student game developers.",
    href: "https://github.com/recoorg",
    files: [
      { name: "engine/physics-step.ts", meta: "Fixed Loop · 60Hz" },
      { name: "shaders/water-caustics.glsl", meta: "GLSL · Fragment" },
      { name: "levels/jam-world.tscn", meta: "Godot · Scene" },
    ],
    theme: {
      card: "bg-[#194350] border-[#2E6B7E] text-white",
      imageFrame: "bg-[#11313B] border-[#2E6B7E]",
      eyebrow: "text-[#8EC9DB]",
      badge: "bg-[#205363] border-[#387F95] text-[#DCF1F7]",
      title: "text-white hover:text-[#A3D9E9]",
      desc: "text-[#B6DCE8]",
      fileCard: "bg-[#1E4F5E] border-[#337286] hover:border-[#63ADC4]",
      fileTitle: "text-[#F0F9FC]",
      fileMeta: "text-[#95C9D9]",
      activeTab: "bg-[#194350] text-white",
    },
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
  const [activeVault, setActiveVault] = React.useState<VaultKey>("recoweb")

  const currentVault = VAULTS[activeVault]

  return (
    <div className="w-full bg-white text-[#15141A] selection:bg-[#FFBD4F] selection:text-[#15141A]">
      {/* Upper Deep-Plum Band */}
      <div className="bg-[#210340] rounded-b-[48px] sm:rounded-b-[64px] pb-20 lg:pb-24 overflow-hidden">
        {/* Hero Rectangle with Sweeping Bottom Curves */}
        <section
          ref={timelineRef}
          className="relative overflow-hidden bg-gradient-to-b from-[#210340] via-[#3A0F6E] to-[#F1E7F8] rounded-b-[48px] sm:rounded-b-[64px] border-b border-[#7543E3] pt-32 sm:pt-36 pb-16 px-6 lg:px-16"
        >
          <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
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

                  <Link
                    to="/pricing"
                    className="group relative overflow-hidden rounded-xl bg-[#F2EBF9] border border-[#CBC3D7] p-3.5 flex items-center justify-between gap-2 text-left hover:border-[#7543E3] hover:bg-[#EBE0FF] transition-all duration-200"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    />
                    <span className="relative z-10 flex items-center gap-2 font-mono text-xs font-bold text-[#15141A] truncate">
                      <VerifiedBadge size="sm" />
                      <span>Get Verified Now</span>
                    </span>
                    <span className="relative z-10 font-mono text-[11px] font-bold uppercase text-[#5C22CA] shrink-0 flex items-center gap-1">
                      <span>Pass</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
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
          <div className="flex flex-col items-center text-center gap-4 max-w-5xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-widest text-[#5C22CA] font-semibold">
              FEATURED REPOSITORIES &amp; VAULTS
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#15141A] text-balance font-normal leading-tight">
              Selected works &amp; open codebases.
            </h2>

            {/* Interactive Vault Switcher Pills */}
            <div className="flex items-center justify-start sm:justify-center gap-2.5 pt-2 w-full overflow-x-auto flex-nowrap pb-1" role="tablist" aria-label="Reco Labs divisions">
              {(
                [
                  {
                    key: "recoweb",
                    label: "Recoweb",
                    hoverWord: "build!",
                    activeCls: "bg-[#121215] text-white",
                    idleCls: "bg-[#27272E] text-white/90 hover:bg-[#121215]",
                    svg: (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                        <rect width="36" height="36" fill="#27272A" />
                        <circle cx="18" cy="18" r="10" fill="none" stroke="#FFBD4F" strokeWidth="2.2" />
                        <ellipse cx="18" cy="18" rx="4.5" ry="10" fill="none" stroke="#E4E4E7" strokeWidth="1.8" />
                        <path d="M8 18H28" stroke="#E4E4E7" strokeWidth="1.8" />
                        <path d="M13 13L10 18L13 23" stroke="#FFBD4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                  },
                  {
                    key: "cybersecurity",
                    label: "Cyber Security",
                    hoverWord: "hack!",
                    activeCls: "bg-[#8F2429] text-white",
                    idleCls: "bg-[#5E1D21] text-white/90 hover:bg-[#8F2429]",
                    svg: (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                        <rect width="36" height="36" fill="#3A1215" />
                        <path d="M18 7L27 10.5V17.5C27 23.2 23.1 27.6 18 29.2C12.9 27.6 9 23.2 9 17.5V10.5L18 7Z" fill="#8F2429" stroke="#F8D7DA" strokeWidth="1.8" strokeLinejoin="round" />
                        <rect x="14.5" y="16.5" width="7" height="5.5" rx="1.2" fill="#FFBD4F" />
                        <path d="M16 16.5V14.5C16 13.4 16.9 12.5 18 12.5C19.1 12.5 20 13.4 20 14.5V16.5" stroke="#FFBD4F" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                  {
                    key: "hardware",
                    label: "Hardware",
                    hoverWord: "wire!",
                    activeCls: "bg-[#2D7A78] text-white",
                    idleCls: "bg-[#1B4A49] text-white/90 hover:bg-[#2D7A78]",
                    svg: (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                        <rect width="36" height="36" fill="#143030" />
                        <rect x="11" y="11" width="14" height="14" rx="2.5" fill="#5BC0BE" stroke="#F0FAFA" strokeWidth="1.6" />
                        <rect x="14.5" y="14.5" width="7" height="7" rx="1" fill="#143030" />
                        <path d="M14 7V11M22 7V11M14 25V29M22 25V29M7 14H11M7 22H11M25 14H29M25 22H29" stroke="#FFBD4F" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                  {
                    key: "designers",
                    label: "Designers",
                    hoverWord: "craft!",
                    activeCls: "bg-[#7543E3] text-white",
                    idleCls: "bg-[#4F2D9E] text-white/90 hover:bg-[#7543E3]",
                    svg: (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                        <rect width="36" height="36" fill="#3A0F6E" />
                        <path d="M18 8L26 20L21.5 27H14.5L10 20L18 8Z" fill="#FFBD4F" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
                        <circle cx="18" cy="17.5" r="2.2" fill="#210340" />
                        <path d="M18 8V15.3" stroke="#210340" strokeWidth="1.6" />
                      </svg>
                    ),
                  },
                  {
                    key: "gamedev",
                    label: "Gamedev",
                    hoverWord: "now!",
                    activeCls: "bg-[#194350] text-white",
                    idleCls: "bg-[#245A6B] text-white/95 hover:bg-[#194350]",
                    svg: (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="28" height="28" aria-hidden="true">
                        <rect width="36" height="36" x="0" y="0" fill="#fdd835" />
                        <path fill="#e53935" d="M38.67,42H11.52C11.27,40.62,11,38.57,11,36c0-5,0-11,0-11s1.44-7.39,3.22-9.59 c1.67-2.06,2.76-3.48,6.78-4.41c3-0.7,7.13-0.23,9,1c2.15,1.42,3.37,6.67,3.81,11.29c1.49-0.3,5.21,0.2,5.5,1.28 C40.89,30.29,39.48,38.31,38.67,42z" />
                        <path fill="#b71c1c" d="M39.02,42H11.99c-0.22-2.67-0.48-7.05-0.49-12.72c0.83,4.18,1.63,9.59,6.98,9.79 c3.48,0.12,8.27,0.55,9.83-2.45c1.57-3,3.72-8.95,3.51-15.62c-0.19-5.84-1.75-8.2-2.13-8.7c0.59,0.66,3.74,4.49,4.01,11.7 c0.03,0.83,0.06,1.72,0.08,2.66c4.21-0.15,5.93,1.5,6.07,2.35C40.68,33.85,39.8,38.9,39.02,42z" />
                        <path fill="#212121" d="M35,27.17c0,3.67-0.28,11.2-0.42,14.83h-2C32.72,38.42,33,30.83,33,27.17 c0-5.54-1.46-12.65-3.55-14.02c-1.65-1.08-5.49-1.48-8.23-0.85c-3.62,0.83-4.57,1.99-6.14,3.92L15,16.32 c-1.31,1.6-2.59,6.92-3,8.96v10.8c0,2.58,0.28,4.61,0.54,5.92H10.5c-0.25-1.41-0.5-3.42-0.5-5.92l0.02-11.09 c0.15-0.77,1.55-7.63,3.43-9.94l0.08-0.09c1.65-2.03,2.96-3.63,7.25-4.61c3.28-0.76,7.67-0.25,9.77,1.13 C33.79,13.6,35,22.23,35,27.17z" />
                        <path fill="#01579b" d="M17.165,17.283c5.217-0.055,9.391,0.283,9,6.011c-0.391,5.728-8.478,5.533-9.391,5.337 c-0.913-0.196-7.826-0.043-7.696-5.337C9.209,18,13.645,17.32,17.165,17.283z" />
                        <path fill="#212121" d="M40.739,37.38c-0.28,1.99-0.69,3.53-1.22,4.62h-2.43c0.25-0.19,1.13-1.11,1.67-4.9 c0.57-4-0.23-11.79-0.93-12.78c-0.4-0.4-2.63-0.8-4.37-0.89l0.1-1.99c1.04,0.05,4.53,0.31,5.71,1.49 C40.689,24.36,41.289,33.53,40.739,37.38z" />
                        <path fill="#81d4fa" d="M10.154,20.201c0.261,2.059-0.196,3.351,2.543,3.546s8.076,1.022,9.402-0.554 c1.326-1.576,1.75-4.365-0.891-5.267C19.336,17.287,12.959,16.251,10.154,20.201z" />
                        <path fill="#212121" d="M17.615,29.677c-0.502,0-0.873-0.03-1.052-0.069c-0.086-0.019-0.236-0.035-0.434-0.06 c-5.344-0.679-8.053-2.784-8.052-6.255c0.001-2.698,1.17-7.238,8.986-7.32l0.181-0.002c3.444-0.038,6.414-0.068,8.272,1.818 c1.173,1.191,1.712,3,1.647,5.53c-0.044,1.688-0.785,3.147-2.144,4.217C22.785,29.296,19.388,29.677,17.615,29.677z M17.086,17.973 c-7.006,0.074-7.008,4.023-7.008,5.321c-0.001,3.109,3.598,3.926,6.305,4.27c0.273,0.035,0.48,0.063,0.601,0.089 c0.563,0.101,4.68,0.035,6.855-1.732c0.865-0.702,1.299-1.57,1.326-2.653c0.051-1.958-0.301-3.291-1.073-4.075 c-1.262-1.281-3.834-1.255-6.825-1.222L17.086,17.973z" />
                        <path fill="#e1f5fe" d="M15.078,19.043c1.957-0.326,5.122-0.529,4.435,1.304c-0.489,1.304-7.185,2.185-7.185,0.652 C12.328,19.467,15.078,19.043,15.078,19.043z" />
                      </svg>
                    ),
                  },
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
                    className={`reco-lab-btn whitespace-nowrap shrink-0 font-mono text-xs sm:text-sm ${
                      active ? tab.activeCls : tab.idleCls
                    }`}
                  >
                    {tab.svg}
                    <span className="reco-lab-hover">{tab.hoverWord}</span>
                    <span className="reco-lab-primary">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Rounded Bordered Showcase Container */}
          <div
            className={`rounded-3xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors duration-200 ${currentVault.theme.card}`}
          >
            <div className="lg:col-span-5">
              <div className={`rounded-2xl border overflow-hidden ${currentVault.theme.imageFrame}`}>
                <img
                  src="/shot-1x.png"
                  alt="Reco Labs hardware workbench and firmware schematic illustration"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${currentVault.theme.eyebrow}`}>
                    {currentVault.eyebrow}
                  </span>
                  <span className={`rounded-full border px-3 py-1 font-mono text-xs ${currentVault.theme.badge}`}>
                    {currentVault.lang}
                  </span>
                </div>
                <a
                  href={currentVault.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-serif text-3xl sm:text-4xl transition-colors font-normal ${currentVault.theme.title}`}
                >
                  {currentVault.title}
                </a>
                <p className={`font-mono text-xs sm:text-sm leading-relaxed ${currentVault.theme.desc}`}>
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
                    className={`rounded-2xl border p-4 flex flex-col gap-1 transition-colors ${currentVault.theme.fileCard}`}
                  >
                    <span className={`font-mono text-xs truncate ${currentVault.theme.fileTitle}`}>{f.name}</span>
                    <span className={`font-mono text-[11px] tabular-nums ${currentVault.theme.fileMeta}`}>{f.meta}</span>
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
