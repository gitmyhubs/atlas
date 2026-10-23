"use client";

import { useCallback, useEffect, useSyncExternalStore, useState } from "react";

const SIDEBAR_WIDTH = "260px";
const SIDEBAR_WIDTH_COLLAPSED = "0px";
const MOBILE_BREAKPOINT = 767.98;

interface UseSidebarOptions {
  defaultOpen?: boolean;
}


export function useSidebar({ defaultOpen = true }: UseSidebarOptions = {}) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const isMobile = useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    () => window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches,
    () => false,
  );
  const [desktopOpen, setDesktopOpen] = useState(defaultOpen);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const handler = (e: MediaQueryListEvent | MediaQueryList) => {
      if (e.matches) {
        setDesktopOpen(false);
      } else {
        setMobileOpen(false);
      }
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const open = isMobile && mounted ? mobileOpen : desktopOpen;

  const toggle = useCallback(() => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setDesktopOpen((prev) => !prev);
    }
  }, [isMobile]);

  const setSidebarOpen = useCallback(
    (value: boolean) => {
      if (isMobile) {
        setMobileOpen(value);
      } else {
        setDesktopOpen(value);
      }
    },
    [isMobile]
  );

  return {
    open,
    isMobile,
    mounted,
    toggle,
    setSidebarOpen,
    width: open ? SIDEBAR_WIDTH : SIDEBAR_WIDTH_COLLAPSED,
  };
}
