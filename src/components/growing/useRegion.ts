"use client";

import { useSyncExternalStore } from "react";
import { getProvince } from "@/lib/growing";
import type { Province } from "@/types";

const key = "mevsiminde-region-v1";
const event = "mevsiminde-region-change";
/** Depolama engelliyse (gizli sekme vb.) seçim yalnızca bu sayfa açıkken hatırlanır. */
let memory = "";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(event, callback);
  };
}

function snapshot() {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return memory;
  }
}

/** Kullanıcının seçtiği il (plaka kodu tarayıcıda saklanır; sunucuya gönderilmez). */
export function useRegion(): { province: Province | undefined; setProvince: (code: number | null) => boolean } {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  const province = raw ? getProvince(Number(raw)) : undefined;
  /** Seçimi kaydeder; tarayıcı depolaması kullanılamıyorsa false döner (seçim yine de uygulanır). */
  function setProvince(code: number | null) {
    const value = code === null ? "" : String(code);
    let saved = true;
    try {
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch {
      memory = value;
      saved = false;
    }
    window.dispatchEvent(new Event(event));
    return saved;
  }
  return { province, setProvince };
}
