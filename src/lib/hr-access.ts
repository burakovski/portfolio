"use client";

import { useEffect, useState } from "react";

import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

function readCookie(name: string) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${name.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&")}=([^;]*)`),
  );
  return match?.[1] ?? "";
}

export function hasHrAccessCookie() {
  return readCookie(HR_ACCESS_COOKIE) === "1";
}

/**
 * Cookie-gated HR access. Starts locked; cookie read only after mount
 * so social/UTM links never flash unlocked content.
 */
export function useHrAccess() {
  const [access, setAccess] = useState(false);

  useEffect(() => {
    const check = () => setAccess(hasHrAccessCookie());
    check();
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, []);

  return access;
}
