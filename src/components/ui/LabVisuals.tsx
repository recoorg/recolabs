/*
 * From Uiverse.io by barisdogansutcu - https://uiverse.io/barisdogansutcu/big-moose-69
 * MIT License, Copyright (c) barisdogansutcu (Barış Doğan Sütçü)
 */
"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import "./LabActionButtons.css"

export type LabKey =
  | "recoweb"
  | "cybersecurity"
  | "hardware"
  | "designers"
  | "gamedev"

export function LabVisual({ lab }: { lab: LabKey }) {
  if (lab === "recoweb") {
    return (
      <div className="relative w-full h-72 bg-[#121215] p-6 flex flex-col justify-between overflow-hidden select-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, #2e2e36 1px, transparent 1px), linear-gradient(to bottom, #2e2e36 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>EDGE RUNTIME · READY</span>
          </span>
          <span>TSX / VITE</span>
        </div>
        <div className="relative z-10 rounded-xl bg-[#1A1A20] border border-[#2E2E36] p-4 font-mono text-xs text-[#E4E4E7] space-y-1.5">
          <div className="text-[#71717A]">// recoweb.runtime.ts</div>
          <div>
            <span className="text-[#A1A1AA]">export const</span>{" "}
            <span className="text-white font-semibold">guild</span> ={" "}
            <span className="text-[#FFBD4F]">createEdgeApp</span>()
          </div>
          <div className="flex items-center gap-1 text-[#A1A1AA]">
            <span>&gt; listening on</span>
            <span className="text-white">recolabs.in</span>
            <span className="inline-block w-2 h-3.5 bg-[#FFBD4F] reco-code-blink ml-1" />
          </div>
        </div>
        <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] text-[#71717A]">
          <span className="px-2 py-0.5 rounded bg-[#1A1A20] border border-[#2E2E36]">
            0ms cold start
          </span>
          <span className="px-2 py-0.5 rounded bg-[#1A1A20] border border-[#2E2E36]">
            Open Source
          </span>
        </div>
      </div>
    )
  }

  if (lab === "cybersecurity") {
    return (
      <div className="relative w-full h-72 bg-[#1F0C0E] p-6 flex flex-col justify-between overflow-hidden select-none">
        <div className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#E05259]/20 to-transparent reco-scan-sweep pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#E6999E]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E05259] animate-ping" />
            <span>PACKET &amp; ELF ANALYZER</span>
          </span>
          <span>RING-3</span>
        </div>
        <div className="relative z-10 flex items-center justify-center">
          <div className="relative w-32 h-32 rounded-full border border-[#6E2A30] flex items-center justify-center">
            <div className="w-22 h-22 rounded-full border border-[#8F2429]/80 flex items-center justify-center animate-spin [animation-duration:10s]">
              <div className="w-2 h-2 rounded-full bg-[#F28B8B] -translate-y-11" />
            </div>
            <div className="absolute font-mono text-[11px] text-[#F8D7DA] tracking-widest">
              0x7F ELF
            </div>
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#D99B9F]">
          <span>SYSCALL TRACE: CLEAN</span>
          <span>CTF VAULT</span>
        </div>
      </div>
    )
  }

  if (lab === "hardware") {
    return (
      <div className="relative w-full h-72 bg-[#0F2424] p-6 flex flex-col justify-between overflow-hidden select-none">
        <svg
          className="absolute inset-0 w-full h-full opacity-60 pointer-events-none"
          viewBox="0 0 360 280"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 70 H110 L140 100 H240 L270 70 H340"
            stroke="#5BC0BE"
            strokeWidth="2"
            className="reco-pulse-trace"
          />
          <path
            d="M20 140 H90 L120 170 H230 L260 140 H340"
            stroke="#8AD3D1"
            strokeWidth="2"
            className="reco-pulse-trace"
            style={{ animationDelay: "0.7s" }}
          />
          <path
            d="M20 210 H130 L160 180 H250 L280 210 H340"
            stroke="#387D7B"
            strokeWidth="2"
            className="reco-pulse-trace"
            style={{ animationDelay: "1.3s" }}
          />
          <circle cx="140" cy="100" r="4" fill="#5BC0BE" />
          <circle cx="230" cy="170" r="4" fill="#8AD3D1" />
          <circle cx="160" cy="180" r="4" fill="#5BC0BE" />
        </svg>
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#8AD3D1]">
          <span>ESP32 · RP2040 · STM32</span>
          <span>4-LAYER PCB</span>
        </div>
        <div className="relative z-10 mx-auto rounded-xl bg-[#143030]/90 border border-[#387D7B] px-5 py-3 font-mono text-xs text-[#D7F3F2] backdrop-blur-xs">
          I2C BUS · 400kHz · TELEMETRY OK
        </div>
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#8FC9C8]">
          <span>KiCAD SCHEMATICS</span>
          <span>RTOS C++20</span>
        </div>
      </div>
    )
  }

  if (lab === "designers") {
    return (
      <div className="relative w-full h-72 bg-[#210340] p-6 flex flex-col justify-between overflow-hidden select-none">
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#C7A8FF]">
          <span>DESIGN TOKENS · MOTION</span>
          <span>FIGMA + CSS</span>
        </div>
        <div className="relative z-10 flex items-center justify-center gap-4 reco-float-orbit">
          <div className="w-24 h-24 rounded-2xl bg-[#7543E3] border border-[#C7A8FF]/50 shadow-xl flex items-center justify-center font-serif text-3xl text-white">
            Aa
          </div>
          <div className="w-20 h-20 rounded-full bg-[#FFBD4F] border-2 border-white/80 shadow-xl flex items-center justify-center font-mono text-xs font-bold text-[#15141A]">
            #7543E3
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#C7A8FF]">
          <span>INSTRUMENT SERIF</span>
          <span>GEIST MONO</span>
        </div>
      </div>
    )
  }

  // gamedev
  return (
    <div className="relative w-full h-72 bg-[#11313B] p-6 flex flex-col justify-between overflow-hidden select-none">
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#8EC9DB]">
        <span>GODOT · THREE.JS · GLSL</span>
        <span>60 FPS</span>
      </div>
      <div className="relative z-10 flex items-center justify-center">
        <div className="w-28 h-28 rounded-3xl bg-[#194350] border border-[#63ADC4]/60 flex items-center justify-center shadow-2xl reco-float-orbit">
          <div className="w-12 h-12 rounded-xl bg-[#FFBD4F] rotate-12 transition-transform" />
        </div>
      </div>
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#95C9D9]">
        <span>SHADER PIPELINE</span>
        <span>48H GAME JAMS</span>
      </div>
    </div>
  )
}

export function LabActionButton({
  lab,
  href,
}: {
  lab: LabKey
  href: string
}) {
  if (lab === "gamedev") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="reco-gamedev-btn font-mono"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 36"
          width="32"
          height="32"
          aria-hidden="true"
        >
          <rect width="36" height="36" x="0" y="0" fill="#fdd835" />
          <path
            fill="#e53935"
            d="M38.67,42H11.52C11.27,40.62,11,38.57,11,36c0-5,0-11,0-11s1.44-7.39,3.22-9.59 c1.67-2.06,2.76-3.48,6.78-4.41c3-0.7,7.13-0.23,9,1c2.15,1.42,3.37,6.67,3.81,11.29c1.49-0.3,5.21,0.2,5.5,1.28 C40.89,30.29,39.48,38.31,38.67,42z"
          />
          <path
            fill="#b71c1c"
            d="M39.02,42H11.99c-0.22-2.67-0.48-7.05-0.49-12.72c0.83,4.18,1.63,9.59,6.98,9.79 c3.48,0.12,8.27,0.55,9.83-2.45c1.57-3,3.72-8.95,3.51-15.62c-0.19-5.84-1.75-8.2-2.13-8.7c0.59,0.66,3.74,4.49,4.01,11.7 c0.03,0.83,0.06,1.72,0.08,2.66c4.21-0.15,5.93,1.5,6.07,2.35C40.68,33.85,39.8,38.9,39.02,42z"
          />
          <path
            fill="#212121"
            d="M35,27.17c0,3.67-0.28,11.2-0.42,14.83h-2C32.72,38.42,33,30.83,33,27.17 c0-5.54-1.46-12.65-3.55-14.02c-1.65-1.08-5.49-1.48-8.23-0.85c-3.62,0.83-4.57,1.99-6.14,3.92L15,16.32 c-1.31,1.6-2.59,6.92-3,8.96v10.8c0,2.58,0.28,4.61,0.54,5.92H10.5c-0.25-1.41-0.5-3.42-0.5-5.92l0.02-11.09 c0.15-0.77,1.55-7.63,3.43-9.94l0.08-0.09c1.65-2.03,2.96-3.63,7.25-4.61c3.28-0.76,7.67-0.25,9.77,1.13 C33.79,13.6,35,22.23,35,27.17z"
          />
          <path
            fill="#01579b"
            d="M17.165,17.283c5.217-0.055,9.391,0.283,9,6.011c-0.391,5.728-8.478,5.533-9.391,5.337 c-0.913-0.196-7.826-0.043-7.696-5.337C9.209,18,13.645,17.32,17.165,17.283z"
          />
          <path
            fill="#212121"
            d="M40.739,37.38c-0.28,1.99-0.69,3.53-1.22,4.62h-2.43c0.25-0.19,1.13-1.11,1.67-4.9 c0.57-4-0.23-11.79-0.93-12.78c-0.4-0.4-2.63-0.8-4.37-0.89l0.1-1.99c1.04,0.05,4.53,0.31,5.71,1.49 C40.689,24.36,41.289,33.53,40.739,37.38z"
          />
          <path
            fill="#81d4fa"
            d="M10.154,20.201c0.261,2.059-0.196,3.351,2.543,3.546s8.076,1.022,9.402-0.554 c1.326-1.576,1.75-4.365-0.891-5.267C19.336,17.287,12.959,16.251,10.154,20.201z"
          />
          <path
            fill="#212121"
            d="M17.615,29.677c-0.502,0-0.873-0.03-1.052-0.069c-0.086-0.019-0.236-0.035-0.434-0.06 c-5.344-0.679-8.053-2.784-8.052-6.255c0.001-2.698,1.17-7.238,8.986-7.32l0.181-0.002c3.444-0.038,6.414-0.068,8.272,1.818 c1.173,1.191,1.712,3,1.647,5.53c-0.044,1.688-0.785,3.147-2.144,4.217C22.785,29.296,19.388,29.677,17.615,29.677z M17.086,17.973 c-7.006,0.074-7.008,4.023-7.008,5.321c-0.001,3.109,3.598,3.926,6.305,4.27c0.273,0.035,0.48,0.063,0.601,0.089 c0.563,0.101,4.68,0.035,6.855-1.732c0.865-0.702,1.299-1.57,1.326-2.653c0.051-1.958-0.301-3.291-1.073-4.075 c-1.262-1.281-3.834-1.255-6.825-1.222L17.086,17.973z"
          />
          <path
            fill="#e1f5fe"
            d="M15.078,19.043c1.957-0.326,5.122-0.529,4.435,1.304c-0.489,1.304-7.185,2.185-7.185,0.652 C12.328,19.467,15.078,19.043,15.078,19.043z"
          />
        </svg>
        <span className="reco-gamedev-hover">enter!</span>
        <span className="reco-gamedev-primary">Gamedev Lab</span>
      </a>
    )
  }

  const buttonStyles: Record<Exclude<LabKey, "gamedev">, { label: string; cls: string }> = {
    recoweb: {
      label: "Explore Recoweb",
      cls: "bg-white text-[#121215] hover:bg-[#E4E4E7]",
    },
    cybersecurity: {
      label: "Open Security Vault",
      cls: "bg-[#8F2429] text-white hover:bg-[#A62E34]",
    },
    hardware: {
      label: "Inspect Hardware Lab",
      cls: "bg-[#5BC0BE] text-[#0F2424] hover:bg-[#73CECC]",
    },
    designers: {
      label: "View Design Kit",
      cls: "bg-[#7543E3] text-white hover:bg-[#5C22CA]",
    },
  }

  const current = buttonStyles[lab]

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5 w-fit ${current.cls}`}
    >
      <span>{current.label}</span>
      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
    </a>
  )
}
