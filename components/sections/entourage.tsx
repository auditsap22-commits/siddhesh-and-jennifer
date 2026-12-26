"use client"

import React from "react"
import { useState, useEffect, useMemo, useRef } from "react"
import localFont from "next/font/local"
import Image from "next/image"
import { useSiteConfig } from "@/hooks/use-site-config"
import { layeredSectionTitleSize, sectionType } from "@/lib/section-typography"
import { Cinzel } from "next/font/google"

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
})

const theSeasons = localFont({
  src: "../../Font/Fontspring-DEMO-theseasons-reg.otf",
  display: "swap",
  variable: "--font-the-seasons",
})

const aboveTheBeyond = localFont({
  src: "../../Font/above-the-beyond-script.otf",
  display: "swap",
  variable: "--font-above-beyond",
})

const reminderInk = {
  navy: "#093327",
  deep: "#093327",
  slate: "#fdf8f2",
  gold: "#c5a059",
  champagne: "#fdf8f2",
} as const

const paperWash = {
  cream: "#fdf8f2",
  lift: "#fff9f0",
  sage: "#093327",
  sageSoft: "#093327",
  wash: "#c5a059",
} as const

const creamWash = `
  radial-gradient(80% 55% at 50% 0%, color-mix(in srgb, #e8d5c4 28%, transparent), transparent 62%),
  radial-gradient(ellipse 70% 42% at 100% 0%, color-mix(in srgb, ${paperWash.wash} 14%, transparent), transparent 68%),
  radial-gradient(ellipse 70% 42% at 0% 100%, color-mix(in srgb, ${paperWash.wash} 12%, transparent), transparent 68%),
  linear-gradient(180deg, #fdf8f2 0%, #f3ebe1 100%)
`

const palette = {
  body: reminderInk.champagne,
  heading: reminderInk.champagne,
  label: `color-mix(in srgb, ${reminderInk.champagne} 82%, transparent)`,
  accent: reminderInk.gold,
} as const

const headerDividerLineStyle = {
  background:
    "linear-gradient(to right, transparent, color-mix(in srgb, #c5a059 62%, transparent), transparent)",
} as const

const dividerLineStyle = {
  background: `linear-gradient(90deg, transparent, ${reminderInk.gold}, transparent)`,
} as const

const INVITATION_WORD = "/decoration/deco/invitation-word-image.png"

function InvitationWordDeco({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`pointer-events-none absolute top-[7%] bottom-[7%] z-[5] w-[1.7rem] sm:w-[2.55rem] md:w-[3.4rem] lg:w-[4.15rem] ${
        side === "left"
          ? "left-2.5 sm:left-3.5 md:left-4"
          : "right-2.5 sm:right-3.5 md:right-4"
      }`}
      aria-hidden
    >
      <div
        className={`h-full w-full ${side === "right" ? "-scale-x-100" : ""}`}
        style={{
          backgroundColor: reminderInk.gold,
          WebkitMaskImage: `url("${INVITATION_WORD}")`,
          maskImage: `url("${INVITATION_WORD}")`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    </div>
  )
}

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path
        d="M54 3H20.5C9.6 3 3 9.6 3 20.5V54"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M54 8H23C12.8 8 8 12.8 8 23V54"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.72"
      />
      <circle cx="19" cy="19" r="1.55" fill="currentColor" />
      <path
        d="M14.5 19.5c2.4-5 5.2-7.6 9.8-9.6"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  )
}

function GoldFrame() {
  const goldLine = "color-mix(in srgb, #c5a059 78%, transparent)"

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-[5]"
      style={{
        inset: "clamp(0.45rem, 1.6vw, 0.9rem)",
        border: `1px solid ${goldLine}`,
      }}
    >
      <div
        className="pointer-events-none absolute"
        style={{
          inset: 5,
          border: "1px solid color-mix(in srgb, #c5a059 62%, transparent)",
        }}
      />
      <CornerOrnament className="absolute -left-px -top-px h-[clamp(1.85rem,7vw,2.35rem)] w-[clamp(1.85rem,7vw,2.35rem)] text-[#c5a059]" />
      <CornerOrnament className="absolute -right-px -top-px h-[clamp(1.85rem,7vw,2.35rem)] w-[clamp(1.85rem,7vw,2.35rem)] -scale-x-100 text-[#c5a059]" />
      <CornerOrnament className="absolute -bottom-px -left-px h-[clamp(1.85rem,7vw,2.35rem)] w-[clamp(1.85rem,7vw,2.35rem)] -scale-y-100 text-[#c5a059]" />
      <CornerOrnament className="absolute -bottom-px -right-px h-[clamp(1.85rem,7vw,2.35rem)] w-[clamp(1.85rem,7vw,2.35rem)] -scale-100 text-[#c5a059]" />
    </div>
  )
}

function CoupleRingsMark() {
  return (
    <div className="mb-3 flex justify-center sm:mb-4 md:mb-5">
      <div
        className="h-14 w-[4.5rem] sm:h-16 sm:w-[5.25rem] md:h-[4.5rem] md:w-[5.75rem]"
        style={{
          backgroundColor: "#c5a059",
          WebkitMaskImage: 'url("/decoration/ring.png")',
          maskImage: 'url("/decoration/ring.png")',
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
        aria-hidden
      />
    </div>
  )
}

/**
 * Names never wrap, so on narrow phones the font shrinks until the longest name fits its column.
 * A column is about (50vw - 62px) wide, and a character averages about 0.47em.
 */
function getNameFontSize(longestNameLength: number): string {
  const nameWidthEm = Math.max(longestNameLength, 1) * 0.47
  return `min(calc((50vw - 62px) / ${nameWidthEm.toFixed(2)}), clamp(0.75rem, min(2.55vw, 9cqi), 1.125rem))`
}

function EntourageCoupleLabel({ groom, bride }: { groom: string; bride: string }) {
  const lineStyle = {
    background:
      "linear-gradient(to right, transparent, color-mix(in srgb, #c5a059 70%, transparent))",
  }

  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mt-8 sm:mt-10 md:mt-12">
      <span className="h-px w-5 sm:w-7 md:w-9" style={lineStyle} aria-hidden />
      <p
        className={`${cinzel.className} ${sectionType.label} shrink-0 py-0.5 font-semibold uppercase leading-normal tracking-[0.34em] min-[400px]:tracking-[0.38em] sm:tracking-[0.44em]`}
        style={{ color: paperWash.sage }}
      >
        With {groom}
        <span
          className={`${aboveTheBeyond.className} mx-1.5 inline-block normal-case tracking-normal sm:mx-2`}
          style={{
            fontSize: "1.35em",
            color: paperWash.sageSoft,
            verticalAlign: "middle",
          }}
          aria-hidden
        >
          &
        </span>
        {bride}
      </p>
      <span
        className="h-px w-5 sm:w-7 md:w-9"
        style={{
          background:
            "linear-gradient(to left, transparent, color-mix(in srgb, #c5a059 70%, transparent))",
        }}
        aria-hidden
      />
    </div>
  )
}

function EntourageTitle() {
  return (
    <h2
      className="welcome-title-lockup relative mx-auto w-full max-w-full text-center"
      style={
        {
          "--title-size": layeredSectionTitleSize.main,
          "--script-size": layeredSectionTitleSize.script,
        } as React.CSSProperties
      }
    >
      <span
        className={`${theSeasons.className} block uppercase leading-[0.78] tracking-[0.08em] min-[400px]:tracking-[0.11em] sm:tracking-[0.13em] md:tracking-[0.14em] pb-1 sm:pb-1.5`}
        style={{
          fontSize: "var(--title-size)",
          color: paperWash.sage,
        }}
      >
        Wedding Entourage
      </span>
      <span
        aria-hidden
        className={`${aboveTheBeyond.className} mx-auto block w-fit max-w-full px-1 leading-[0.88] sm:leading-[0.9] mt-2 sm:mt-2.5 md:mt-3`}
        style={{
          fontSize: "var(--script-size)",
          color: paperWash.sageSoft,
        }}
      >
        standing with us
      </span>
      <span className="sr-only">standing with us</span>
    </h2>
  )
}

interface EntourageMember {
  name: string
  roleCategory: string
  roleTitle: string
  email: string
}

interface PrincipalSponsor {
  malePrincipalSponsor: string
  femalePrincipalSponsor: string
}

/** Accepts PascalCase from API / Sheets or camelCase */
function entourageMemberFromApi(row: Record<string, unknown>): EntourageMember {
  const r = row as Record<string, string | undefined>
  return {
    name: r.name ?? r.Name ?? "",
    roleCategory: r.roleCategory ?? r.RoleCategory ?? "",
    roleTitle: r.roleTitle ?? r.RoleTitle ?? "",
    email: r.email ?? r.Email ?? "",
  }
}

function principalSponsorFromApi(row: Record<string, unknown>): PrincipalSponsor {
  const r = row as Record<string, string | undefined>
  return {
    malePrincipalSponsor: r.malePrincipalSponsor ?? r.MalePrincipalSponsor ?? "",
    femalePrincipalSponsor: r.femalePrincipalSponsor ?? r.FemalePrincipalSponsor ?? "",
  }
}

const ct = {
  label: sectionType.label,
  sectionTitle: `${sectionType.label} lg:text-base`,
  role: "text-[11px] sm:text-xs md:text-sm",
  body: sectionType.text,
  bodyLg: sectionType.subheader,
} as const

const ROLE_CATEGORY_ORDER = [
  "OFFICIATING MINISTER",
  "The Couple",
  "Parents of the Groom",
  "Parents of the Bride",
  "Principal Sponsors",
  "Family of the Groom",
  "Family of the Bride",
  "Man of Honor",
  "Best Man",
  "Groomsmen",
  "Bridesmaids",
  "Candle Sponsors",
  "Veil Sponsors",
  "Cord Sponsors",
  "Ribbon Sponsors",
  "Little Groom",
  "Little Bride",
  "Ring Bearer",
  "Bible Bearer",
  "Coin Bearer",
  "Flower Ladies",
]

const SINGLE_COLUMN_SECTIONS = new Set([
  "Ring Bearer",
  "Coin Bearer",
  "Bible Bearer",
  "Presider",
])

const HONOR_ATTENDANT_BLOCK_CATEGORIES = [
  "Man of Honor",
  "Best Man",
] as const

const HIDDEN_ROLE_CATEGORIES = new Set<string>([
  "Maid of Honor",
  "Matron of Honor",
])

function normalizeRoleCategory(category: string): string {
  const normalized = category.trim()
  if (normalized.toLowerCase() === "officiating minister") {
    return "OFFICIATING MINISTER"
  }
  const honorAliases: Record<string, string> = {
    "man of honor": "Man of Honor",
    "best man": "Best Man",
    "maid of honor": "Maid of Honor",
    "matron of honor": "Matron of Honor",
  }
  const alias = honorAliases[normalized.toLowerCase()]
  if (alias) return alias
  if (normalized.toLowerCase() === "peer sponsors") {
    return "Peer Sponsors"
  }
  if (
    normalized.toLowerCase() === "flower ladies" ||
    normalized.toLowerCase() === "flower girls"
  ) {
    return "Flower Ladies"
  }
  return normalized
}

export function Entourage() {
  const siteConfig = useSiteConfig()
  const [entourage, setEntourage] = useState<EntourageMember[]>([])
  const [sponsors, setSponsors] = useState<PrincipalSponsor[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const fetchEntourage = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch("/api/entourage", { cache: "no-store" })
      if (!response.ok) throw new Error("Failed to fetch entourage")
      const data: unknown = await response.json()
      if (!Array.isArray(data)) throw new Error("Failed to fetch entourage")
      setEntourage(
        data
          .map((row) => entourageMemberFromApi(row as Record<string, unknown>))
          .filter((member) => member.name.trim())
      )
    } catch (err: unknown) {
      console.error("Failed to load entourage:", err)
      setEntourage([])
      setError("Unable to load entourage")
    } finally {
      setIsLoading(false)
    }
  }

  const fetchSponsors = async () => {
    try {
      const res = await fetch("/api/principal-sponsor", { cache: "no-store" })
      if (!res.ok) throw new Error("Failed to load principal sponsors")
      const data: unknown = await res.json()
      setSponsors(
        Array.isArray(data)
          ? data
              .map((row) => principalSponsorFromApi(row as Record<string, unknown>))
              .filter((s) => s.malePrincipalSponsor.trim() || s.femalePrincipalSponsor.trim())
          : []
      )
    } catch (e: unknown) {
      console.error("Failed to load sponsors:", e)
      setSponsors([])
    }
  }

  useEffect(() => {
    fetchEntourage()
    fetchSponsors()

    // Set up auto-refresh listener for dashboard updates
    const handleEntourageUpdate = () => {
      setTimeout(() => {
        fetchEntourage()
        fetchSponsors()
      }, 1000)
    }

    window.addEventListener("entourageUpdated", handleEntourageUpdate)

    return () => {
      window.removeEventListener("entourageUpdated", handleEntourageUpdate)
    }
  }, [])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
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

  // Group entourage by role category
  const grouped = useMemo(() => {
    const grouped: Record<string, EntourageMember[]> = {}
    
    entourage.forEach((member) => {
      const category = normalizeRoleCategory(member.roleCategory)

      // Skip members without a category or in "Other"
      if (!category || category === "Other") {
        return
      }
      if (!grouped[category]) {
        grouped[category] = []
      }
      grouped[category].push(member)
    })
    
    return grouped
  }, [entourage])

  const nameFontSize = useMemo(() => {
    const names = [
      ...entourage.map((member) => member.name),
      ...sponsors.flatMap((s) => [s.malePrincipalSponsor, s.femalePrincipalSponsor]),
    ]
    return getNameFontSize(Math.max(0, ...names.map((name) => name.trim().length)))
  }, [entourage, sponsors])

  const hasParents =
    (grouped["Parents of the Groom"]?.length ?? 0) > 0 || (grouped["Parents of the Bride"]?.length ?? 0) > 0

  // Helper component for elegant section titles (category labels)
  const SectionTitle = ({
    children,
    align = "center",
    className = "",
  }: {
    children: React.ReactNode
    align?: "left" | "center" | "right"
    className?: string
  }) => {
    const textAlign =
      align === "right" ? "text-right" : align === "left" ? "text-left" : "text-center"
    return (
      <h3
        className={`relative ${cinzel.className} ${ct.sectionTitle} tracking-[0.1em] sm:tracking-[0.14em] md:tracking-[0.16em] uppercase mb-1.5 sm:mb-2 md:mb-2.5 ${textAlign} ${className} transition-all duration-300 whitespace-nowrap font-semibold leading-tight`}
        style={{ color: palette.heading }}
      >
        {children}
      </h3>
    )
  }

  // Helper component for name items with role title (supports alignment)
  const NameItem = ({
    member,
    align = "center",
    showRole = true,
  }: {
    member: EntourageMember
    align?: "left" | "center" | "right"
    showRole?: boolean
  }) => {
    const containerAlign =
      align === "right" ? "items-end" : align === "left" ? "items-start" : "items-center"
    const textAlign =
      align === "right" ? "text-right" : align === "left" ? "text-left" : "text-center"
    const displayName = member.name.trim()
    return (
      <div
        className={`relative flex flex-col ${containerAlign} justify-start py-0.5 sm:py-1 min-w-0 w-full max-w-full group/item transition-all duration-300`}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-md"
          style={{ background: `linear-gradient(to right, transparent, color-mix(in srgb, ${reminderInk.champagne} 28%, transparent), transparent)` }}
        />
        <p
          className={`font-goudy-italic relative font-medium normal-case ${textAlign} whitespace-nowrap`}
          style={{ fontSize: nameFontSize, color: palette.heading, lineHeight: 1.28 }}
        >
          {displayName}
        </p>
        {showRole && member.roleTitle && (
          <p
            className={`relative ${ct.role} font-medium mt-0.5 leading-snug ${textAlign} tracking-wide uppercase max-w-full text-pretty break-words`}
            style={{ color: palette.label }}
          >
            {member.roleTitle}
          </p>
        )}
      </div>
    )
  }

  // Names in pairs, left and right of center; a leftover last name is centered
  const renderNamePairs = (members: EntourageMember[]) =>
    members.map((member, idx) => {
      const isLeft = idx % 2 === 0
      const isUnpaired = isLeft && idx === members.length - 1
      return (
        <div
          key={`${idx}-${member.name}`}
          className={`px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden ${isUnpaired ? "col-span-2" : ""}`}
        >
          <NameItem member={member} align={isUnpaired ? "center" : isLeft ? "right" : "left"} />
        </div>
      )
    })

  // Helper component for two-column layout wrapper
  const TwoColumnLayout = ({ 
    children, 
    leftTitle, 
    rightTitle,
    singleTitle,
    centerContent = false 
  }: { 
    children: React.ReactNode
    leftTitle?: string
    rightTitle?: string
    singleTitle?: string
    centerContent?: boolean
  }) => {
    if (singleTitle) {
      return (
        <div className="mb-2 sm:mb-2.5 md:mb-3">
          <SectionTitle>{singleTitle}</SectionTitle>
          <div className={`grid grid-cols-2 items-start gap-x-1.5 sm:gap-x-3 md:gap-x-5 gap-y-1 sm:gap-y-1.5 ${centerContent ? 'max-w-3xl mx-auto' : ''}`}>
            {children}
          </div>
        </div>
      )
    }

    return (
      <div className="mb-2 sm:mb-2.5 md:mb-3">
        <div className="grid grid-cols-2 items-start gap-x-1.5 sm:gap-x-3 md:gap-x-5 mb-2 sm:mb-2.5 md:mb-3">
          {leftTitle && (
            <SectionTitle align="right" className="pr-0.5 sm:pr-1 max-[380px]:text-[2.8vw]! max-[380px]:tracking-[0.04em]!">{leftTitle}</SectionTitle>
          )}
          {rightTitle && (
            <SectionTitle align="left" className="pl-0.5 sm:pl-1 max-[380px]:text-[2.8vw]! max-[380px]:tracking-[0.04em]!">{rightTitle}</SectionTitle>
          )}
        </div>
        <div className={`grid grid-cols-2 items-start gap-x-1.5 sm:gap-x-3 md:gap-x-5 gap-y-1 sm:gap-y-1.5 ${centerContent ? 'max-w-3xl mx-auto' : ''}`}>
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`${theSeasons.variable} ${aboveTheBeyond.variable} relative w-full overflow-hidden`}
      style={{ background: creamWash }}
    >
      <GoldFrame />
      <section
        ref={sectionRef}
        id="entourage"
        className="relative z-10 overflow-hidden pt-8 pb-8 sm:pt-10 sm:pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-14"
      >
        <div className="pointer-events-none absolute left-0 top-0 z-10 w-[clamp(8.5rem,42vw,16.5rem)]">
          <Image
            src="/decoration/left-top-decoration.png"
            alt=""
            width={1138}
            height={1172}
            className="h-auto w-full"
            sizes="(max-width: 768px) 42vw, 264px"
          />
        </div>
        <div className="pointer-events-none absolute right-0 top-0 z-10 w-[clamp(7.5rem,38vw,14.5rem)]">
          <Image
            src="/decoration/right-top-decoration.png"
            alt=""
            width={1283}
            height={1226}
            className="h-auto w-full"
            sizes="(max-width: 768px) 38vw, 232px"
          />
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 z-10 w-[clamp(7.5rem,38vw,14.5rem)]">
          <Image
            src="/decoration/left-bottom-decoration.png"
            alt=""
            width={1115}
            height={1411}
            className="h-auto w-full"
            sizes="(max-width: 768px) 38vw, 232px"
          />
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 z-10 w-[clamp(8.5rem,42vw,16.5rem)]">
          <Image
            src="/decoration/right-bottom-decoration.png"
            alt=""
            width={988}
            height={1487}
            className="h-auto w-full"
            sizes="(max-width: 768px) 42vw, 264px"
          />
        </div>

      {/* Section Header */}
      <div className={`relative z-20 mx-auto mb-6 max-w-5xl px-6 pt-10 text-center @container/entourage sm:mb-8 sm:px-10 sm:pt-12 md:mb-10 md:px-12 md:pt-14 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}>
        <EntourageCoupleLabel
          groom={siteConfig.couple.groomNickname || siteConfig.couple.groom}
          bride={siteConfig.couple.brideNickname || siteConfig.couple.bride}
        />

        <div className="mt-6 mb-4 sm:mt-8 sm:mb-5 md:mt-10 md:mb-6">
          <EntourageTitle />
        </div>

        <p
          className={`font-goudy-italic mx-auto max-w-xl px-2 ${sectionType.textRelaxed}`}
          style={{ color: paperWash.sage }}
        >
          Honoring those who stand with us on our special day
        </p>

        <div className="flex items-center justify-center pt-3 sm:pt-4">
          <span
            className="h-px w-16 sm:w-24 md:w-32"
            style={headerDividerLineStyle}
          />
        </div>
      </div>

      {/* Color container — aligned with Gentle Reminders */}
      <div
        className={`relative z-20 mx-auto w-full max-w-3xl px-3 pb-2 sm:max-w-4xl sm:px-6 md:px-8 lg:max-w-5xl @container/entourage-card transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div
          className="relative overflow-hidden"
          style={{
            backgroundColor: reminderInk.deep,
            backgroundImage: `radial-gradient(90% 48% at 50% 0%, color-mix(in srgb, ${reminderInk.gold} 18%, transparent) 0%, transparent 62%)`,
            boxShadow: `0 18px 48px color-mix(in srgb, ${reminderInk.deep} 34%, transparent)`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-[0.7rem] z-20 sm:inset-4 md:inset-[1.15rem]"
            aria-hidden
            style={{
              boxShadow: `
                inset 0 0 0 1px ${reminderInk.gold},
                inset 0 0 0 5px ${reminderInk.deep},
                inset 0 0 0 6px ${reminderInk.champagne}
              `,
            }}
          />

          <InvitationWordDeco side="left" />
          <InvitationWordDeco side="right" />

          <div className="relative z-10 mx-auto w-full px-[2.65rem] py-11 sm:px-16 sm:py-14 md:px-[4.75rem] md:py-16">
            {isLoading ? (
              <div className="flex items-center justify-center py-24 sm:py-28 md:py-32">
                <span className={`font-goudy-italic ${ct.body}`} style={{ color: palette.body }}>
                  Loading entourage...
                </span>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center py-24 sm:py-28 md:py-32">
                <div className="text-center">
                  <p className={`font-goudy-italic ${ct.bodyLg} mb-3`} style={{ color: palette.body }}>
                    {error}
                  </p>
                  <button
                    onClick={fetchEntourage}
                    className={`${cinzel.className} ${ct.body} underline transition-colors duration-200 hover:opacity-80`}
                    style={{ color: palette.accent }}
                  >
                    Try again
                  </button>
                </div>
              </div>
            ) : entourage.length === 0 && sponsors.length === 0 ? (
              <div className="text-center py-24 sm:py-28 md:py-32">
                <p className={`font-goudy-italic ${ct.bodyLg}`} style={{ color: palette.body }}>
                  No entourage members yet
                </p>
              </div>
            ) : (
            <>
              {ROLE_CATEGORY_ORDER.map((category, categoryIndex) => {
                const members = grouped[category] || []
                const bridalPartyHasMembers =
                  (grouped["Groomsmen"]?.length ?? 0) > 0 ||
                  (grouped["Bridesmaids"]?.length ?? 0) > 0
                const peerSponsors = grouped["Peer Sponsors"] || []
                const hasSponsorsToShow =
                  sponsors.length > 0 || peerSponsors.length > 0
                
                if (
                  members.length === 0 &&
                  !(category === "Groomsmen" && bridalPartyHasMembers) &&
                  !(category === "Principal Sponsors" && hasSponsorsToShow)
                ) {
                  return null
                }
                if (HIDDEN_ROLE_CATEGORIES.has(category)) return null
                if (category === "Peer Sponsors") return null

                // Render OFFICIATING MINISTER directly above Principal Sponsors (in Parents block)
                if (category === "OFFICIATING MINISTER" && hasParents) return null

                // Special handling for The Couple - display Bride and Groom side by side
                if (category === "The Couple") {
                   const groom = members.find(m => m.roleTitle?.toLowerCase().includes('groom'))
                  const bride = members.find(m => m.roleTitle?.toLowerCase().includes('bride'))
                  
                  return (
                    <div key={category} className="pt-1 sm:pt-2">
                      <CoupleRingsMark />
                      <TwoColumnLayout singleTitle="The Couple" centerContent={true}>
                        <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                          {groom && <NameItem member={groom} align="right" />}
                        </div>
                        <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                          {bride && <NameItem member={bride} align="left" />}
                        </div>
                      </TwoColumnLayout>
                    </div>
                  )
                }

                // Special handling for Parents sections - combine into single two-column layout
                if (category === "Parents of the Bride" || category === "Parents of the Groom") {
                  // Get both parent groups
                  const parentsBride = grouped["Parents of the Bride"] || []
                  const parentsGroom = grouped["Parents of the Groom"] || []
                  
                  // Helper function to sort parents: father first, then mother
                  const sortParents = (members: EntourageMember[]) => {
                    return [...members].sort((a, b) => {
                      const aIsFather = a.roleTitle?.toLowerCase().includes('father') ?? false
                      const bIsFather = b.roleTitle?.toLowerCase().includes('father') ?? false
                      
                      // Father comes first
                      if (aIsFather && !bIsFather) return -1
                      if (!aIsFather && bIsFather) return 1
                      return 0
                    })
                  }
                  
                  // Only render once (when processing "Parents of the Groom")
                  if (category === "Parents of the Groom") {
                    return (
                      <div key="Parents">
                        {categoryIndex > 0 && (
                          <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                            <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                          </div>
                        )}
                        <TwoColumnLayout leftTitle="Groom’s Parents" rightTitle="Bride’s Parents">
                          {(() => {
                            const leftArr = sortParents(parentsGroom)
                            const rightArr = sortParents(parentsBride)
                            const maxLen = Math.max(leftArr.length, rightArr.length)
                            const rows = []
                            for (let i = 0; i < maxLen; i++) {
                              const left = leftArr[i]
                              const right = rightArr[i]
                              rows.push(
                                <React.Fragment key={`parents-row-${i}`}>
                                  <div key={`parent-groom-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {left ? <NameItem member={left} align="right" /> : <div className="py-0.5" />}
                                  </div>
                                  <div key={`parent-bride-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {right ? <NameItem member={right} align="left" /> : <div className="py-0.5" />}
                                  </div>
                                </React.Fragment>
                              )
                            }
                            return rows
                          })()}
                        </TwoColumnLayout>
                        
                        {/* Officiating Minister section - displayed above Principal Sponsors */}
                        {(() => {
                          const officiating = grouped["OFFICIATING MINISTER"] || []
                          if (officiating.length === 0) return null
                          return (
                            <div key="OfficiatingMinisterBeforeSponsors" className="mt-4 sm:mt-5 md:mt-6">
                              <TwoColumnLayout singleTitle="OFFICIATING MINISTER" centerContent={true}>
                                {officiating.map((member, idx) => (
                                  <div
                                    key={`officiating-${idx}-${member.name}`}
                                    className="col-span-2 flex justify-center min-w-0 overflow-hidden px-0.5 sm:px-1"
                                  >
                                    <NameItem member={member} align="center" showRole={false} />
                                  </div>
                                ))}
                              </TwoColumnLayout>
                            </div>
                          )
                        })()}
                      </div>
                    )
                  }
                  // Skip rendering for "Parents of the Bride" since it's already rendered above
                  return null
                }

                if (category === "Principal Sponsors") {
                  if (!hasSponsorsToShow) return null

                  return (
                    <div key="PrincipalSponsors" id="sponsors">
                      {categoryIndex > 0 && (
                        <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                          <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                        </div>
                      )}
                      {sponsors.length > 0 && (
                        <TwoColumnLayout singleTitle="Principal Sponsors" centerContent={true}>
                          {sponsors.map((sponsor, idx) => (
                            <React.Fragment key={`sponsor-row-${idx}`}>
                              <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {sponsor.malePrincipalSponsor ? (
                                  <NameItem
                                    member={{
                                      name: sponsor.malePrincipalSponsor,
                                      roleCategory: "",
                                      roleTitle: "",
                                      email: "",
                                    }}
                                    align="right"
                                    showRole={false}
                                  />
                                ) : (
                                  <div className="py-0.5 sm:py-1 md:py-1.5" />
                                )}
                              </div>
                              <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {sponsor.femalePrincipalSponsor ? (
                                  <NameItem
                                    member={{
                                      name: sponsor.femalePrincipalSponsor,
                                      roleCategory: "",
                                      roleTitle: "",
                                      email: "",
                                    }}
                                    align="left"
                                    showRole={false}
                                  />
                                ) : (
                                  <div className="py-0.5 sm:py-1 md:py-1.5" />
                                )}
                              </div>
                            </React.Fragment>
                          ))}
                        </TwoColumnLayout>
                      )}
                      {peerSponsors.length > 0 && (
                        <div className={sponsors.length > 0 ? "mt-2 sm:mt-2.5 md:mt-3" : undefined}>
                          <TwoColumnLayout singleTitle="Peer Sponsors" centerContent={true}>
                            {peerSponsors.length === 2 ? (
                              <>
                                <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                  <NameItem member={peerSponsors[0]} align="right" showRole={false} />
                                </div>
                                <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                  <NameItem member={peerSponsors[1]} align="left" showRole={false} />
                                </div>
                              </>
                            ) : peerSponsors.length <= 2 ? (
                              <div className="col-span-full">
                                <div className="max-w-sm mx-auto flex flex-col items-center gap-0.5 sm:gap-1">
                                  {peerSponsors.map((member, idx) => (
                                    <NameItem
                                      key={`peer-sponsor-${idx}-${member.name}`}
                                      member={member}
                                      align="center"
                                      showRole={false}
                                    />
                                  ))}
                                </div>
                              </div>
                            ) : (
                              (() => {
                                const half = Math.ceil(peerSponsors.length / 2)
                                const left = peerSponsors.slice(0, half)
                                const right = peerSponsors.slice(half)
                                const maxLen = Math.max(left.length, right.length)
                                const rows = []
                                for (let i = 0; i < maxLen; i++) {
                                  const l = left[i]
                                  const r = right[i]
                                  rows.push(
                                    <React.Fragment key={`peer-sponsor-row-${i}`}>
                                      <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                        {l ? (
                                          <NameItem member={l} align="right" showRole={false} />
                                        ) : (
                                          <div className="py-0.5 sm:py-1 md:py-1.5" />
                                        )}
                                      </div>
                                      <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                        {r ? (
                                          <NameItem member={r} align="left" showRole={false} />
                                        ) : (
                                          <div className="py-0.5 sm:py-1 md:py-1.5" />
                                        )}
                                      </div>
                                    </React.Fragment>
                                  )
                                }
                                return rows
                              })()
                            )}
                          </TwoColumnLayout>
                        </div>
                      )}
                    </div>
                  )
                }

                // Special handling for Family of the Groom/Bride - combine into single two-column layout
                if (category === "Family of the Groom" || category === "Family of the Bride") {
                  const familyGroom = grouped["Family of the Groom"] || []
                  const familyBride = grouped["Family of the Bride"] || []

                  if (category === "Family of the Groom") {
                    return (
                      <div key="Family">
                        {categoryIndex > 0 && (
                          <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                            <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                          </div>
                        )}
                        <TwoColumnLayout leftTitle="Family of the Groom" rightTitle="Family of the Bride">
                          {(() => {
                            const maxLen = Math.max(familyGroom.length, familyBride.length)
                            const rows = []
                            for (let i = 0; i < maxLen; i++) {
                              const left = familyGroom[i]
                              const right = familyBride[i]
                              rows.push(
                                <React.Fragment key={`family-row-${i}`}>
                                  <div key={`family-groom-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {left ? <NameItem member={left} align="right" /> : <div className="py-0.5" />}
                                  </div>
                                  <div key={`family-bride-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {right ? <NameItem member={right} align="left" /> : <div className="py-0.5" />}
                                  </div>
                                </React.Fragment>
                              )
                            }
                            return rows
                          })()}
                        </TwoColumnLayout>
                      </div>
                    )
                  }

                  return null
                }

                // Man of Honor above Best Men; Best Man names split left and right
                if (category === "Man of Honor" || category === "Best Man") {
                  const manOfHonor = grouped["Man of Honor"] || []
                  const bestMan = grouped["Best Man"] || []

                  const firstHonorCategory = HONOR_ATTENDANT_BLOCK_CATEGORIES.find(
                    (honorCategory) => (grouped[honorCategory]?.length ?? 0) > 0
                  )
                  if (category !== firstHonorCategory) return null

                  return (
                    <div key="HonorAttendants">
                      {categoryIndex > 0 && (
                        <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                          <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                        </div>
                      )}

                      {manOfHonor.length > 0 && (
                        <TwoColumnLayout singleTitle="Man of Honor" centerContent={true}>
                          {manOfHonor.map((member, idx) => (
                            <div
                              key={`man-of-honor-${idx}-${member.name}`}
                              className="col-span-2 flex justify-center min-w-0 overflow-hidden px-0.5 sm:px-1"
                            >
                              <NameItem member={member} align="center" />
                            </div>
                          ))}
                        </TwoColumnLayout>
                      )}

                      {manOfHonor.length > 0 && bestMan.length > 0 && (
                        <div className="flex justify-center py-1.5 sm:py-2 md:py-2.5 mb-2 sm:mb-2.5 md:mb-3">
                          <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                        </div>
                      )}

                      {bestMan.length > 0 && (
                        <TwoColumnLayout singleTitle="Best Man" centerContent={true}>
                          {(() => {
                            if (bestMan.length === 1) {
                              return (
                                <div className="col-span-2 flex justify-center min-w-0 overflow-hidden px-0.5 sm:px-1">
                                  <NameItem member={bestMan[0]} align="center" />
                                </div>
                              )
                            }
                            const half = Math.ceil(bestMan.length / 2)
                            const left = bestMan.slice(0, half)
                            const right = bestMan.slice(half)
                            const maxLen = Math.max(left.length, right.length)
                            const rows = []
                            for (let i = 0; i < maxLen; i++) {
                              const l = left[i]
                              const r = right[i]
                              rows.push(
                                <React.Fragment key={`bestman-row-${i}`}>
                                  <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {l ? (
                                      <NameItem member={l} align="right" />
                                    ) : (
                                      <div className="py-0.5" />
                                    )}
                                  </div>
                                  <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {r ? (
                                      <NameItem member={r} align="left" />
                                    ) : (
                                      <div className="py-0.5" />
                                    )}
                                  </div>
                                </React.Fragment>
                              )
                            }
                            return rows
                          })()}
                        </TwoColumnLayout>
                      )}
                    </div>
                  )
                }

                // Special handling for Little Groom and Little Bride - combine into single two-column layout
                if (category === "Little Groom" || category === "Little Bride") {
                  // Get both little ones groups
                  const littleGroom = grouped["Little Groom"] || []
                  const littleBride = grouped["Little Bride"] || []
                  
                  // Only render once (when processing "Little Groom")
                  if (category === "Little Groom") {
                    return (
                      <div key="LittleOnes">
                        {categoryIndex > 0 && (
                          <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                            <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                          </div>
                        )}
                        <TwoColumnLayout leftTitle="Little Groom" rightTitle="Little Bride">
                          {(() => {
                            const maxLen = Math.max(littleGroom.length, littleBride.length)
                            const rows = []
                            for (let i = 0; i < maxLen; i++) {
                              const left = littleGroom[i]
                              const right = littleBride[i]
                              rows.push(
                                <React.Fragment key={`little-row-${i}`}>
                                  <div key={`littlegroom-cell-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {left ? <NameItem member={left} align="right" /> : <div className="py-0.5" />}
                                  </div>
                                  <div key={`littlebride-cell-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                    {right ? <NameItem member={right} align="left" /> : <div className="py-0.5" />}
                                  </div>
                                </React.Fragment>
                              )
                            }
                            return rows
                          })()}
                        </TwoColumnLayout>
                      </div>
                    )
                  }
                  // Skip rendering for "Little Bride" since it's already rendered above
                  return null
                }

                // Special handling for Bridesmaids and Groomsmen - combine into single two-column layout
                if (category === "Bridesmaids" || category === "Groomsmen") {
                  // Get both bridal party groups
                  const bridesmaids = grouped["Bridesmaids"] || []
                  const groomsmen = grouped["Groomsmen"] || []
                  
                  // Only render once (when processing "Groomsmen")
                  if (category === "Groomsmen") {
                    return (
                      <React.Fragment key="BridalPartySection">
                        {/* Groomsmen/Bridesmaids section */}
                        <div key="BridalParty">
                          {categoryIndex > 0 && (
                            <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                              <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                            </div>
                          )}
                          <TwoColumnLayout leftTitle="Groomsmen" rightTitle="Bridesmaids">
                            {(() => {
                              const maxLen = Math.max(bridesmaids.length, groomsmen.length)
                              const rows = []
                              for (let i = 0; i < maxLen; i++) {
                                const groomsman = groomsmen[i]
                                const bridesmaid = bridesmaids[i]
                                rows.push(
                                  <React.Fragment key={`bridal-row-${i}`}>
                                    <div key={`groomsman-cell-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                      {groomsman ? <NameItem member={groomsman} align="right" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                                    </div>
                                    <div key={`bridesmaid-cell-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                      {bridesmaid ? <NameItem member={bridesmaid} align="left" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                                    </div>
                                  </React.Fragment>
                                )
                              }
                              return rows
                            })()}
                          </TwoColumnLayout>
                        </div>
                      </React.Fragment>
                    )
                  }
                  // Skip rendering for "Bridesmaids" since it's already rendered above
                  return null
                }

                // Secondary Sponsors block: render all three groups under one heading
                if (category === "Candle Sponsors" || category === "Veil Sponsors" || category === "Cord Sponsors" || category === "Ribbon Sponsors") {
                  // Only render the full block once — when processing the first one that exists in order
                  const secondarySponsorGroups = ["Candle Sponsors", "Veil Sponsors", "Cord Sponsors", "Ribbon Sponsors"] as const
                  const firstPresentGroup = secondarySponsorGroups.find((g) => (grouped[g]?.length ?? 0) > 0)
                  if (category !== firstPresentGroup) return null

                  const renderPairedGroup = (groupName: string) => {
                    const grpMembers = grouped[groupName] || []
                    if (grpMembers.length === 0) return null
                    return (
                      <div key={groupName} className="mb-3 sm:mb-4 md:mb-5">
                        <p
                          className={`${cinzel.className} ${ct.role} mb-1 text-center font-semibold uppercase leading-tight tracking-[0.14em] sm:mb-1.5 sm:tracking-[0.18em]`}
                          style={{ color: palette.accent }}
                        >
                          {groupName.replace(" Sponsors", "")}
                        </p>
                        <div className="mx-auto grid max-w-3xl grid-cols-2 items-start gap-x-1.5 gap-y-1 sm:gap-x-3 sm:gap-y-1.5 md:gap-x-5">
                          {renderNamePairs(grpMembers)}
                        </div>
                      </div>
                    )
                  }

                  return (
                    <div key="SecondarySponsorBlock">
                      {categoryIndex > 0 && (
                        <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                          <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                        </div>
                      )}
                      {/* Parent heading */}
                      <div className="mb-2 sm:mb-2.5 md:mb-3">
                        <SectionTitle>Secondary Sponsors</SectionTitle>
                      </div>
                      {secondarySponsorGroups.map(renderPairedGroup)}
                    </div>
                  )
                }

                // Default: single title, centered content
                return (
                  <div key={category}>
                    {categoryIndex > 0 && (
                      <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                            <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                      </div>
                    )}
                    <TwoColumnLayout singleTitle={category} centerContent={true}>
                      {(() => {
                        // Special rule: paired sponsor roles with exactly 2 names should meet at center
                        const PAIRED_SECTIONS = new Set(["Candle Sponsors", "Cord Sponsors", "Veil Sponsors"])
                        if (PAIRED_SECTIONS.has(category) && members.length === 2) {
                          const left = members[0]
                          const right = members[1]
                          return (
                            <>
                              <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                <NameItem member={left} align="right" />
                              </div>
                              <div className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                <NameItem member={right} align="left" />
                              </div>
                            </>
                          )
                        }
                        if (SINGLE_COLUMN_SECTIONS.has(category) || members.length <= 2) {
                          return (
                            <div className="col-span-full">
                              <div className="max-w-sm mx-auto flex flex-col items-center gap-1 sm:gap-1.5 md:gap-2">
                                {members.map((member, idx) => (
                                  <NameItem key={`${category}-${idx}-${member.name}`} member={member} align="center" />
                                ))}
                              </div>
                            </div>
                          )
                        }
                        // Default two-column sections: render row-by-row pairs to keep alignment on small screens
                        const half = Math.ceil(members.length / 2)
                        const left = members.slice(0, half)
                        const right = members.slice(half)
                        const maxLen = Math.max(left.length, right.length)
                        const rows = []
                        for (let i = 0; i < maxLen; i++) {
                          const l = left[i]
                          const r = right[i]
                          rows.push(
                            <React.Fragment key={`${category}-row-${i}`}>
                              <div key={`${category}-cell-left-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {l ? <NameItem member={l} align="right" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                              </div>
                              <div key={`${category}-cell-right-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {r ? <NameItem member={r} align="left" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                              </div>
                            </React.Fragment>
                          )
                        }
                        return rows
                      })()}
                    </TwoColumnLayout>
                  </div>
                )
              })}
              
              {/* Display any other categories not in the ordered list */}
              {Object.keys(grouped).filter(cat => !ROLE_CATEGORY_ORDER.includes(cat) && cat !== "Other" && cat !== "Peer Sponsors" && !HIDDEN_ROLE_CATEGORIES.has(cat)).map((category) => {
                const members = grouped[category]
                return (
                  <div key={category}>
                    <div className="flex justify-center py-2 sm:py-2.5 md:py-3 mb-2 sm:mb-2.5 md:mb-3">
                      <div className="w-full max-w-md h-px" style={dividerLineStyle} />
                    </div>
                    <TwoColumnLayout singleTitle={category} centerContent={true}>
                      {(() => {
                        if (members.length === 2) return renderNamePairs(members)
                        if (SINGLE_COLUMN_SECTIONS.has(category) || members.length <= 2) {
                          return (
                            <div className="col-span-full">
                              <div className="max-w-sm mx-auto flex flex-col items-center gap-1 sm:gap-1.5 md:gap-2">
                                {members.map((member, idx) => (
                                  <NameItem key={`${category}-${idx}-${member.name}`} member={member} align="center" />
                                ))}
                              </div>
                            </div>
                          )
                        }
                        // Pair row-by-row for other categories as well
                        const half = Math.ceil(members.length / 2)
                        const left = members.slice(0, half)
                        const right = members.slice(half)
                        const maxLen = Math.max(left.length, right.length)
                        const rows = []
                        for (let i = 0; i < maxLen; i++) {
                          const l = left[i]
                          const r = right[i]
                          rows.push(
                            <React.Fragment key={`${category}-row-${i}`}>
                              <div key={`${category}-cell-left-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {l ? <NameItem member={l} align="right" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                              </div>
                              <div key={`${category}-cell-right-${i}`} className="px-0.5 sm:px-1 md:px-1.5 min-w-0 overflow-hidden">
                                {r ? <NameItem member={r} align="left" /> : <div className="py-0.5 sm:py-1 md:py-1.5" />}
                              </div>
                            </React.Fragment>
                          )
                        }
                        return rows
                      })()}
                    </TwoColumnLayout>
                  </div>
                )
              })}
            </>
            )}
          </div>
        </div>
      </div>
      </section>
    </div>
  )
}