"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, wrap, type MotionValue } from "framer-motion";
import { ChevronDown, Globe2 } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { locales, type Locale } from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
import styles from "./LanguageRoller.module.css";

const names = { ru: "Русский", uk: "Українська", en: "English", de: "Deutsch" };
const labels = { ru: "Язык", uk: "Мова", en: "Language", de: "Sprache" };

// The lens occupies the second slot after the globe. Wrap at the masked edges.
function offset(index: number, position: number) {
  return wrap(-1.5, locales.length - 1.5, index - position);
}

function LanguageOption({ code, position, selected, id, choose }: {
  code: Locale;
  position: MotionValue<number>;
  selected: boolean;
  id: string;
  choose: () => void;
}) {
  const index = locales.indexOf(code);
  const distance = useTransform(position, value => offset(index, value));
  const x = useTransform(distance, value => `${100 * value}%`);
  const scale = useTransform(distance, [-1, 0, 1], [1, 1.32, 1]);
  const opacity = useTransform(distance, [-1.5, -1, 0, 1, 2, 2.5], [0, .74, 1, .74, .66, 0]);

  return (
    <motion.button
      type="button" role="option" tabIndex={-1} id={id} lang={code}
      aria-label={names[code]} aria-selected={selected}
      className={styles.option} style={{ x, opacity }} onClick={choose}
    >
      <motion.span style={{ scale }}>{code.toUpperCase()}</motion.span>
    </motion.button>
  );
}

export function LanguageRoller() {
  const { locale, setLocale } = useLocale();
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const drag = useRef<{ start: number; position: number } | null>(null);
  const moved = useRef(false);
  const position = useMotionValue(locales.indexOf(locale));
  const target = useRef(locales.indexOf(locale));
  const reduced = useReducedMotion();

  const snap = useCallback((value: number) => {
    const index = Math.round(value);
    target.current = index;
    const next = locales[wrap(0, locales.length, index)];
    animate(position, index, {
      duration: reduced ? 0 : .26, ease: [.22, 1, .36, 1],
      onComplete: () => { if (next !== locale) setLocale(next); },
    });
  }, [locale, position, reduced, setLocale]);

  useEffect(() => {
    const node = root.current;
    if (!node || !open) return;
    // Trackpads send a stream of small deltas, mice typically send a single notch.
    let lastEvent = 0;
    let lastStep = -Infinity;
    let sum = 0;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || drag.current) return;
      event.preventDefault();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      const now = performance.now();
      if (now - lastEvent > 180 || Math.sign(sum) !== Math.sign(delta)) sum = 0;
      lastEvent = now;
      sum += delta * (event.deltaMode === 0 ? 1 : 16);
      if (Math.abs(sum) < 24 || now - lastStep < 120) return;
      snap(target.current + Math.sign(sum));
      lastStep = now;
      sum = 0;
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => node.removeEventListener("wheel", wheel);
  }, [open, snap]);

  useEffect(() => {
    if (!open) return;
    const node = root.current;
    function dismiss(event: PointerEvent) {
      if (!node?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (node?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.clearTimeout(closeTimer.current);
    };
  }, [open]);

  function handleKey(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      setOpen(true);
      snap(target.current + step);
    } else if (event.target === list.current && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      trigger.current?.focus();
      setOpen(false);
    }
  }

  return (
    <div
      className={styles.root} ref={root} onKeyDown={handleKey}
      onPointerEnter={event => {
        window.clearTimeout(closeTimer.current);
        if (event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse" && !drag.current) {
          closeTimer.current = window.setTimeout(() => setOpen(false), 180);
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger} className={styles.trigger} type="button"
        aria-label={`${labels[locale]} · ${names[locale]}`} aria-expanded={open}
        aria-haspopup="listbox" aria-controls={id}
        onClick={event => {
          const mouse = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
          setOpen(mouse || !open);
        }}
      >
        {locale.toUpperCase()} <ChevronDown size={14} aria-hidden />
      </button>
      <div className={styles.popover} inert={!open}>
        <div className={styles.glass}>
          <span className={styles.globe}><Globe2 size={17} strokeWidth={1.6} aria-hidden /></span>
          <div
            className={styles.track} ref={list} id={id} role="listbox" tabIndex={open ? 0 : -1}
            aria-label={labels[locale]} aria-orientation="horizontal" aria-activedescendant={id + locale}
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return;
              moved.current = false;
              drag.current = { start: event.clientX, position: position.get() };
              (event.target as Element).setPointerCapture(event.pointerId);
            }}
            onPointerMove={event => {
              if (!drag.current || !event.isPrimary) return;
              const dx = event.clientX - drag.current.start;
              if (!moved.current && Math.abs(dx) < 4) return;
              moved.current = true;
              position.stop();
              position.set(drag.current.position - dx * locales.length / event.currentTarget.clientWidth);
            }}
            onPointerUp={() => {
              if (moved.current) snap(position.get());
              drag.current = null;
            }}
            onPointerCancel={() => {
              drag.current = null;
              snap(target.current);
            }}
          >
            {locales.map((code, index) => (
              <LanguageOption
                key={code} id={id + code} code={code} selected={locale === code} position={position}
                choose={() => {
                  if (!moved.current) snap(position.get() + offset(index, position.get()));
                }}
              />
            ))}
          </div>
          <span className={styles.lens} aria-hidden />
        </div>
      </div>
    </div>
  );
}
