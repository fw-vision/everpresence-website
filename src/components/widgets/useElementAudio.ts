import { useCallback, useEffect, useRef, useState } from "react";
import type { Element } from "./entities/types";

const ELEMENTS: Element[] = ["water", "land", "air", "life", "fire"];
const FADE_MS = 2000;

/** Peak volumes for single-bed playback. */
const VOL_ON = 0.05;
const VOL_AMBIENT = 0.01;
const VOL_ALL_EACH_ON = 0.024;
const VOL_ALL_EACH_AMBIENT = 0.008;
const VOL_START = 0.01;

/** Primary control cycles: AMBIENT → ON → OFF */
export type LevelMode = "ambient" | "on" | "off";
const LEVEL_ORDER: LevelMode[] = ["ambient", "on", "off"];

function audioSrc(id: Element) {
  // Fire keeps the woodfire bed; others use sourced nature loops.
  if (id === "fire") return `/audio/element-${id}.wav`;
  return `/audio/element-${id}.mp3`;
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

/**
 * Per-element ambient beds with 2s overlapping crossfade.
 * Level defaults to AMBIENT; cycles AMBIENT → ON → OFF.
 * Separate ALL / ONE toggle plays every bed vs the active element.
 */
export function useElementAudio(active: Element) {
  const [level, setLevel] = useState<LevelMode>("ambient");
  const [allOn, setAllOn] = useState(false);
  const audiosRef = useRef<Partial<Record<Element, HTMLAudioElement>>>({});
  const currentRef = useRef<Element | null>(null);
  const levelRef = useRef<LevelMode>("ambient");
  const allRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const unlockedRef = useRef(false);

  const stopRaf = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const ensureAudio = useCallback((id: Element) => {
    let a = audiosRef.current[id];
    if (!a) {
      a = new Audio(audioSrc(id));
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      audiosRef.current[id] = a;
    }
    return a;
  }, []);

  const playSafe = (el: HTMLAudioElement) => {
    const p = el.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

  const silenceAll = useCallback(() => {
    stopRaf();
    for (const id of ELEMENTS) {
      const a = audiosRef.current[id];
      if (a) {
        a.pause();
        a.volume = 0;
      }
    }
    currentRef.current = null;
  }, []);

  const fadeVolumes = useCallback(
    (targets: Partial<Record<Element, number>>) => {
      stopRaf();
      const starts: Partial<Record<Element, number>> = {};
      for (const id of ELEMENTS) {
        const a = ensureAudio(id);
        starts[id] = a.volume;
        if ((targets[id] ?? 0) > 0.001) playSafe(a);
      }
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / FADE_MS);
        const s = smoothstep(t);
        for (const id of ELEMENTS) {
          const a = audiosRef.current[id];
          if (!a) continue;
          const from = starts[id] ?? 0;
          const to = targets[id] ?? 0;
          a.volume = from + (to - from) * s;
          if (t >= 1 && to < 0.001) {
            a.pause();
            a.volume = 0;
          }
        }
        if (t < 1) rafRef.current = requestAnimationFrame(tick);
        else rafRef.current = null;
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [ensureAudio]
  );

  const applyPlayback = useCallback(
    (nextLevel: LevelMode, nextAll: boolean, activeId: Element) => {
      levelRef.current = nextLevel;
      allRef.current = nextAll;

      if (nextLevel === "off") {
        silenceAll();
        return;
      }

      const singlePeak = nextLevel === "on" ? VOL_ON : VOL_AMBIENT;
      const allPeak =
        nextLevel === "on" ? VOL_ALL_EACH_ON : VOL_ALL_EACH_AMBIENT;

      if (nextAll) {
        const targets: Partial<Record<Element, number>> = {};
        for (const id of ELEMENTS) {
          const a = ensureAudio(id);
          if (a.volume < 0.001) a.volume = Math.min(VOL_START, allPeak);
          targets[id] = allPeak;
        }
        currentRef.current = activeId;
        fadeVolumes(targets);
        return;
      }

      const incoming = ensureAudio(activeId);
      currentRef.current = activeId;
      if (incoming.volume < 0.001) {
        incoming.volume = Math.min(VOL_START, singlePeak);
      }
      const targets: Partial<Record<Element, number>> = {};
      for (const id of ELEMENTS) {
        targets[id] = id === activeId ? singlePeak : 0;
      }
      fadeVolumes(targets);
    },
    [ensureAudio, fadeVolumes, silenceAll]
  );

  useEffect(() => {
    for (const id of ELEMENTS) ensureAudio(id);
    return () => {
      silenceAll();
      for (const id of ELEMENTS) {
        const a = audiosRef.current[id];
        if (a) a.src = "";
      }
      audiosRef.current = {};
    };
  }, [ensureAudio, silenceAll]);

  useEffect(() => {
    if (level === "off") return;
    applyPlayback(level, allOn, active);
  }, [active, level, allOn, applyPlayback]);

  // Browsers block unmuted autoplay; retry on first user gesture.
  useEffect(() => {
    const unlock = () => {
      if (unlockedRef.current) return;
      unlockedRef.current = true;
      if (levelRef.current !== "off") {
        applyPlayback(
          levelRef.current,
          allRef.current,
          currentRef.current ?? active
        );
      }
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [active, applyPlayback]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        stopRaf();
        for (const id of ELEMENTS) audiosRef.current[id]?.pause();
      } else if (levelRef.current !== "off") {
        applyPlayback(
          levelRef.current,
          allRef.current,
          currentRef.current ?? active
        );
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [active, applyPlayback]);

  const cycleLevel = useCallback(() => {
    setLevel((prev) => {
      const i = LEVEL_ORDER.indexOf(prev);
      // From off, jump to ambient (first in cycle). Otherwise advance.
      const next =
        prev === "off"
          ? "ambient"
          : LEVEL_ORDER[(i + 1) % LEVEL_ORDER.length];
      if (next === "off") {
        levelRef.current = "off";
        silenceAll();
      }
      return next;
    });
  }, [silenceAll]);

  const toggleAll = useCallback(() => {
    setAllOn((prev) => {
      const next = !prev;
      allRef.current = next;
      return next;
    });
  }, []);

  return { level, allOn, cycleLevel, toggleAll };
}
