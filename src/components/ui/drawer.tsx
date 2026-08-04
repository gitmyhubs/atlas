"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"
import { XIcon } from "lucide-react"

interface DrawerContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DrawerContext = React.createContext<DrawerContextValue>({
  open: false,
  onOpenChange: () => {},
})

function useDrawerContext() {
  return React.useContext(DrawerContext)
}

function useIsMounted() {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

function Drawer({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  React.useEffect(() => {
    if (!open) return

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false)
    }
    document.addEventListener("keydown", handleEscape)

    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = prev
    }
  }, [open, onOpenChange])

  return (
    <DrawerContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DrawerContext.Provider>
  )
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { open, onOpenChange } = useDrawerContext()
  const isMounted = useIsMounted()

  if (!isMounted) return null

  return createPortal(
    <div
      data-slot="drawer-overlay"
      data-state={open ? "open" : "closed"}
      className={cn(
        "fixed inset-0 z-60 bg-black/40 transition-opacity duration-300",
        open
          ? "opacity-100"
          : "pointer-events-none opacity-0",
        className
      )}
      onClick={() => onOpenChange(false)}
      {...props}
    />,
    document.body
  )
}

function DrawerContent({
  className,
  children,
  showCloseButton = true,
  side = "right",
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
  side?: "left" | "right"
}) {
  const { open, onOpenChange } = useDrawerContext()
  const isMounted = useIsMounted()

  if (!isMounted) return null

  return createPortal(
    <div
      data-slot="drawer-content"
      data-state={open ? "open" : "closed"}
      data-side={side}
      className={cn(
        "fixed inset-y-0 z-60 flex flex-col bg-popover text-popover-foreground shadow-xl outline-none transition-transform duration-300 ease-in-out",
        side === "right" && "right-0 w-full max-w-sm sm:max-w-md lg:max-w-lg",
        side === "left" && "left-0 w-full max-w-sm sm:max-w-md lg:max-w-lg",
        side === "right" && (open ? "translate-x-0" : "translate-x-full"),
        side === "left" && (open ? "translate-x-0" : "-translate-x-full"),
        !open && "pointer-events-none",
        className
      )}
      onClick={(e) => e.stopPropagation()}
      {...props}
    >
      {children}
      {showCloseButton && (
        <button
          onClick={() => onOpenChange(false)}
          className={cn(
            "absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          )}
          aria-label="Close drawer"
        >
          <XIcon className="h-4 w-4" />
        </button>
      )}
    </div>,
    document.body
  )
}

function DrawerHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex items-start justify-between gap-4 border-b border-border px-4 py-4 pr-12 sm:px-6",
        className
      )}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="drawer-title"
      className={cn(
        "font-heading text-base font-semibold text-foreground sm:text-lg",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function DrawerBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-body"
      className={cn("flex-1 overflow-y-auto px-4 py-4 sm:px-6", className)}
      {...props}
    />
  )
}

function DrawerFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-border bg-muted/50 px-4 py-3 sm:flex-row sm:justify-end sm:px-6",
        className
      )}
      {...props}
    />
  )
}

function DrawerClose({
  render,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  render?: React.ReactElement
}) {
  const { onOpenChange } = useDrawerContext()

  if (render) {
    return React.cloneElement(render as React.ReactElement<Record<string, unknown>>, {
      onClick: (e: React.MouseEvent) => {
        onOpenChange(false);
        (render.props as { onClick?: (e: React.MouseEvent) => void }).onClick?.(e)
      },
    } as Record<string, unknown>)
  }

  return (
    <button
      data-slot="drawer-close"
      onClick={() => onOpenChange(false)}
      {...props}
    >
      {children}
    </button>
  )
}

export {
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
}
