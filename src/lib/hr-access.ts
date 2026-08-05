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

export function useHrAccess() {
  const [access, setAccess] = useState(() => hasHrAccessCookie());

  useEffect(() => {
    const check = () => setAccess(hasHrAccessCookie());
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, []);

  return access;
}

