"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Monitor, Moon, Sun } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { SettingsRow } from "@/components/settings/settings-row"
import { cn } from "@/lib/utils"

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const

const subscribe = () => () => undefined
const getClientSnapshot = () => true
const getServerSnapshot = () => false

interface ThemeSelectorProps {
  compactMode?: boolean
  onCompactModeChange?: (compact: boolean) => void
}

export function ThemeSelector({
  compactMode,
  onCompactModeChange,
}: ThemeSelectorProps) {
  const { theme, setTheme } = useTheme()

  // next-themes resolves the stored theme during the first client render, so the
  // server and client would otherwise disagree on the selected option.
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )

  const resolvedTheme = mounted ? theme : undefined

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>
            Select your preferred color theme.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="grid grid-cols-3 gap-2 sm:gap-3"
            role="radiogroup"
            aria-label="Color theme"
          >
            {themes.map((option) => {
              const Icon = option.icon
              const isActive = resolvedTheme === option.value

              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "flex min-h-11 min-w-11 flex-col items-center gap-2 rounded-lg border-2 p-2 transition-colors sm:p-4",
                    isActive
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-muted-foreground/30"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-5",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-medium",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {option.label}
                  </span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {compactMode !== undefined && onCompactModeChange ? (
        <Card>
          <CardHeader>
            <CardTitle>Display</CardTitle>
            <CardDescription>
              Customize the display density of the interface.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsRow
              label="Compact mode"
              description="Reduce spacing and padding for a denser layout."
            >
              <Switch
                checked={compactMode}
                onCheckedChange={onCompactModeChange}
                aria-label="Compact mode"
              />
            </SettingsRow>
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
