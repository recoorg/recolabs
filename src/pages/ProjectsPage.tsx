"use client"

import * as React from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"
import {
  Search,
  X,
  ArrowUpRight,
  Filter,
  ChevronDown,
  Check,
  Layers,
  Globe,
  Pin,
  Plus,
} from "lucide-react"
import { usePageMeta } from "@/hooks/usePageMeta"
import { INITIAL_PROJECTS, type CatalogProject } from "@/data/initialCatalog"

const CATEGORIES = [
  "ALL",
  "Resources",
  "Tools",
  "Interface",
  "Motion",
  "3D",
  "Hardware",
  "Finds",
  "Inspiration",
] as const

export function ProjectsPage() {
  usePageMeta({
    title: "Curated Projects & Engineering Vaults | Reco Labs (recolabs.in)",
    description:
      "Explore 190+ hand-picked design systems, open source UI libraries, terminal toolkits, and engineering hardware rigs curated by Reco Labs (recolabs.in).",
    image: "/twitter-projects.png",
  })

  const [projects, setProjects] = React.useState<CatalogProject[]>(() => {
    try {
      const cached = localStorage.getItem("reco_cached_vault_projects")
      const parsed = cached ? JSON.parse(cached) : null
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PROJECTS
    } catch {
      return INITIAL_PROJECTS
    }
  })

  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCategory, setSelectedCategory] = React.useState<string>("ALL")
  const [showFilterMenu, setShowFilterMenu] = React.useState(false)
  const [visibleCount, setVisibleCount] = React.useState(24)

  // Sync live catalog in background without blocking initial render
  React.useEffect(() => {
    let active = true
    fetch(`/api/network/projects?_t=${Date.now()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return
        const list = Array.isArray(data) ? data : data.projects
        if (Array.isArray(list) && list.length > 0) {
          setProjects(list)
          try {
            localStorage.setItem("reco_cached_vault_projects", JSON.stringify(list))
          } catch {
            // ignore storage quota
          }
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const filteredProjects = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === "ALL" ||
        p.category?.toLowerCase() === selectedCategory.toLowerCase()
      if (!matchesCategory) return false

      if (!q) return true
      return (
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.author?.toLowerCase().includes(q) ||
        (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)))
      )
    })
  }, [projects, searchQuery, selectedCategory])

  const visibleProjects = React.useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  )

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "")
    } catch {
      return "recolabs.in"
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#15141A] pb-24">
      {/* Deep Plum Header Band */}
      <div className="bg-gradient-to-b from-[#210340] via-[#3A0F6E] to-[#592ACB] rounded-b-[48px] border-b border-[#7543E3] pt-32 sm:pt-36 pb-14 px-4 sm:px-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#7543E3] bg-[#210340] font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFBD4F] shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#FFBD4F] animate-pulse" />
            <span>CURATED ENGINEERING VAULTS · {projects.length}+ RESOURCES</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-white font-normal tracking-tight leading-none">
            Curated Projects.
          </h1>

          <p className="font-mono text-sm sm:text-base text-[#C7A8FF] font-normal leading-relaxed mt-4 max-w-2xl mx-auto">
            Hand-picked design systems, open-source UI libraries, terminal toolkits, and engineering vaults curated by Reco Labs builders.
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
            <Link
              to="/dashboard?tab=projects"
              className="px-8 py-3.5 rounded-full bg-[#FFBD4F] hover:bg-[#f0ad3e] text-[#15141A] font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95 inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Submit a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href="https://github.com/recoorg"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full border border-[#C7A8FF]/60 bg-[#210340] hover:bg-[#3A0F6E] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all active:scale-95 inline-flex items-center gap-2"
            >
              <Layers className="w-4 h-4" />
              <span>Explore GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Directory Controls: Search & Category Filter */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#CBC3D7] font-mono">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-[#7A7486] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setVisibleCount(24)
              }}
              placeholder="Search projects, tools, tags..."
              className="w-full h-11 pl-10 pr-12 rounded-full border border-[#CBC3D7] bg-[#F8F1FF] text-xs text-[#15141A] placeholder:text-[#7A7486] focus:outline-none focus:border-[#7543E3] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setVisibleCount(24)
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#7A7486] hover:text-[#15141A]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#494454] hidden sm:inline">
              Showing {visibleProjects.length} of {filteredProjects.length}
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className={`h-11 px-5 rounded-full border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  selectedCategory !== "ALL"
                    ? "border-[#7543E3] bg-[#F1E7F8] text-[#5C22CA]"
                    : "border-[#CBC3D7] bg-[#F8F1FF] text-[#15141A] hover:border-[#7543E3]"
                }`}
              >
                <Filter className="w-4 h-4 text-[#5C22CA]" />
                <span>
                  {selectedCategory === "ALL" ? "All Categories" : selectedCategory}
                </span>
                {selectedCategory !== "ALL" && (
                  <span className="w-2 h-2 rounded-full bg-[#7543E3]" />
                )}
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#7A7486] transition-transform ${
                    showFilterMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showFilterMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowFilterMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-60 p-3 rounded-2xl bg-white border border-[#CBC3D7] shadow-2xl z-50">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#CBC3D7]">
                      <span className="font-mono text-xs font-bold text-[#15141A]">
                        Filter Category
                      </span>
                      {selectedCategory !== "ALL" && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory("ALL")
                            setVisibleCount(24)
                            setShowFilterMenu(false)
                          }}
                          className="text-[11px] font-mono text-[#5C22CA] hover:underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>

                    <div className="space-y-1 font-mono text-xs">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat)
                            setVisibleCount(24)
                            setShowFilterMenu(false)
                          }}
                          className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                            selectedCategory === cat
                              ? "bg-[#7543E3] text-white font-bold"
                              : "hover:bg-[#F1E7F8] text-[#15141A]"
                          }`}
                        >
                          <span>{cat === "ALL" ? "All Categories" : cat}</span>
                          {selectedCategory === cat && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Projects List (12-col Showcase Card Layout) */}
        <div className="mt-6 space-y-6 font-mono">
          {visibleProjects.length === 0 ? (
            <div className="py-20 text-center rounded-3xl border border-[#CBC3D7] bg-[#F8F1FF]">
              <p className="font-serif text-3xl text-[#15141A]">
                No projects match this filter.
              </p>
              <p className="text-xs text-[#494454] mt-2 font-mono">
                Try switching to &ldquo;All Categories&rdquo; or clearing your search term.
              </p>
            </div>
          ) : (
            visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(idx * 0.025, 0.25),
                  ease: "easeOut",
                }}
                className={`rounded-2xl border p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center transition-all hover:shadow-md hover:border-[#7543E3] ${
                  project.is_pinned || project.isSponsored
                    ? "bg-[#F1E7F8] border-[#7543E3]"
                    : "bg-white border-[#CBC3D7]"
                }`}
              >
                {/* Left: Compact Rounded Preview Image */}
                <div className="lg:col-span-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl bg-[#210340] border border-[#CBC3D7] overflow-hidden h-40 sm:h-44 relative group"
                  >
                    {project.preview_image_url ? (
                      <img
                        src={project.preview_image_url}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        onError={(e) => {
                          e.currentTarget.style.display = "none"
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 p-4 text-center bg-gradient-to-br from-[#210340] via-[#3A0F6E] to-[#592ACB]">
                        <Globe className="w-6 h-6 text-[#FFBD4F]" />
                        <span className="font-serif text-xl text-white">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </a>
                </div>

                {/* Right: Metadata, Title, Description, Compact Sub-cards & Action */}
                <div className="lg:col-span-8 flex flex-col gap-3.5 min-w-0">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5C22CA]">
                          {project.category || "CURATED VAULT"}
                        </span>
                        {(project.is_pinned || project.isSponsored) && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFBD4F] text-[#15141A] uppercase tracking-wider inline-flex items-center gap-1">
                            <Pin className="w-2.5 h-2.5" />
                            <span>{project.sponsoredLabel || "FEATURED"}</span>
                          </span>
                        )}
                      </div>

                      <span className="rounded-full bg-[#F8F1FF] border border-[#CBC3D7] px-2.5 py-0.5 font-mono text-[11px] text-[#15141A]">
                        {getDomain(project.url)}
                      </span>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-2xl sm:text-3xl text-[#15141A] hover:text-[#5C22CA] transition-colors font-normal leading-tight"
                    >
                      {project.title}
                    </a>

                    <p className="font-mono text-xs text-[#494454] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* 3 Compact Sub-Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] px-3 py-2 flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] text-[#15141A] truncate">
                        {project.author || "Reco Guild"}
                      </span>
                      <span className="font-mono text-[10px] text-[#494454] truncate">
                        {project.authorHandle ? `@${project.authorHandle}` : "Curator"}
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#F8F1FF] border border-[#CBC3D7] px-3 py-2 flex flex-col gap-0.5">
                      <span className="font-mono text-[11px] text-[#15141A] truncate">
                        {Array.isArray(project.tags) && project.tags[0]
                          ? project.tags[0]
                          : project.category || "Open Source"}
                      </span>
                      <span className="font-mono text-[10px] text-[#494454] truncate">
                        {Array.isArray(project.tags) && project.tags[1]
                          ? project.tags[1]
                          : "Verified Vault"}
                      </span>
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-[#7543E3] hover:bg-[#5C22CA] border border-[#7543E3] px-3 py-2 flex items-center justify-between text-white transition-colors"
                    >
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                        Open Vault
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>

        {/* Load More Pagination */}
        {visibleCount < filteredProjects.length && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 24)}
              className="px-8 py-3 rounded-full bg-[#210340] hover:bg-[#3A0F6E] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Load More ({filteredProjects.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectsPage
