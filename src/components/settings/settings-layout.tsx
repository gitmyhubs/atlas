"use client"

import type { ComponentType, ReactNode } from "react"
import { useEffect, useId, useRef } from "react"

import { PageHeader } from "@/components/ui/page-header"
import { SectionHeader } from "@/components/ui/section-header"
import { cn } from "@/lib/utils"

export interface SettingsSectionDefinition {
  id: string
  label: string
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  destructive?: boolean
}

interface SettingsLayoutProps {
  description: string
  sections: readonly SettingsSectionDefinition[]
  activeSection: string
  onSectionChange: (section: string) => void
  children: ReactNode
  className?: string
}

export function SettingsLayout({
  description,
  sections,
  activeSection,
  onSectionChange,
  children,
  className,
}: SettingsLayoutProps) {
  const navRef = useRef<HTMLElement>(null)
  const headingId = useId()
  const activeSectionDefinition =
    sections.find((section) => section.id === activeSection) ?? sections[0]
  const resolvedSectionId = activeSectionDefinition?.id ?? activeSection

  useEffect(() => {
    const nav = navRef.current
    if (!nav || nav.scrollWidth <= nav.clientWidth) return

    const activeButton = nav.querySelector<HTMLButtonElement>(
      `[data-settings-section="${resolvedSectionId}"]`
    )

    activeButton?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    })
  }, [resolvedSectionId])

  if (!activeSectionDefinition) {
    return null
  }

  return (
    <div className={cn("min-w-0 space-y-4 md:space-y-6", className)}>
      <PageHeader title="Settings" description={description} />

      <div className="flex min-w-0 flex-col gap-6 lg:flex-row">
        <nav
          ref={navRef}
          aria-label="Settings sections"
          className="w-full min-w-0 shrink-0 overflow-x-auto overscroll-x-contain touch-pan-x no-scrollbar lg:w-56 lg:overflow-visible lg:touch-auto"
        >
          <ul className="flex gap-0.5 lg:flex-col lg:space-y-0.5" role="list">
            {sections.map((section) => {
              const Icon = section.icon
              const isActive = section.id === resolvedSectionId

              return (
                <li key={section.id} className="shrink-0">
                  <button
                    type="button"
                    data-settings-section={section.id}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onSectionChange(section.id)}
                    className={cn(
                      "flex min-h-11 min-w-11 w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? section.destructive
                          ? "bg-destructive/10 text-destructive"
                          : "bg-primary/5 text-foreground"
                        : section.destructive
                          ? "text-destructive/70 hover:bg-destructive/5 hover:text-destructive"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{section.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <section
          aria-labelledby={headingId}
          className="min-w-0 flex-1 space-y-4"
        >
          <div id={headingId}>
            <SectionHeader
              title={activeSectionDefinition.title}
              description={activeSectionDefinition.description}
            />
          </div>
          <div className="min-w-0">
            {children}
          </div>
        </section>
      </div>
    </div>
  )
}
