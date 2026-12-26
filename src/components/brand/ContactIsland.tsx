'use client';

import { useLayoutEffect, useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronUp, Phone } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { BUSINESS, localePath, resolveServiceSlug, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { controlSpring, MOTION_EASE, surfaceSpring } from '@/lib/motion/tokens';
import { useReducedMotion, useVisualViewport } from '@/lib/motion/useReducedMotion';

export function ContactIsland({ locale }: { locale: Locale }) {
  const path = usePathname();
  const t = SITE_CONTENT[locale].island;
  const [open, setOpen] = useState(false);
  const [choice, select] = useState<string>();
  const active = choice ?? resolveServiceSlug(path.split('/services/')[1] || '');
  const service = SERVICE_DIVISIONS.find((s) => s.slug === active);
  const shell = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const vv = useVisualViewport();
  const [size, measure] = useState({ small: 260, large: 364, bar: 58, body: 0 });

  // Measure intrinsic dimensions and clamp cleanly against available visualViewport width & height
  useLayoutEffect(() => {
    const button = toggle.current!;
    const body = panel.current!;
    const label = button.querySelector('span')!;
    function update() {
      const maxAvailableWidth = Math.max(240, vv.width - 24);
      const large = Math.min(body.offsetWidth || 364, maxAvailableWidth);
      const desiredSmall = Math.min(large, Math.max(232, label.offsetWidth + 108));
      const maxBodyHeight = Math.max(120, vv.height - (button.offsetHeight || 58) - 44);
      measure({
        large,
        small: Math.min(desiredSmall, maxAvailableWidth),
        bar: button.offsetHeight,
        body: Math.min(body.offsetHeight, maxBodyHeight),
      });
    }
    const observer = new ResizeObserver(update);
    // Observe only intrinsic content so shell animation never causes frame-by-frame feedback.
    [body, label].forEach((el) => observer.observe(el));
    update();
    return () => observer.disconnect();
  }, [vv.width, vv.height]);

  useEffect(() => {
    setOpen(false);
    select(undefined);
  }, [path]);

  // Collapse smoothly when mobile software keyboard opens so focused form fields stay clear
  useEffect(() => {
    if (vv.keyboardOpen && open) {
      setOpen(false);
    }
  }, [vv.keyboardOpen, open]);

  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!shell.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const itemMotion = (delayIndex: number) => ({
    initial: false as const,
    animate: {
      opacity: open ? 1 : 0,
      y: open ? 0 : reduce ? 0 : 6,
    },
    transition: reduce
      ? { duration: 0 }
      : {
          duration: open ? 0.2 : 0.06,
          delay: open ? 0.09 + delayIndex * 0.025 : 0,
          ease: MOTION_EASE.expressiveTuple,
        },
  });

  return (
    <aside
      className="assist"
      aria-label={t.heading}
      data-keyboard-open={vv.keyboardOpen}
      inert={vv.keyboardOpen}
    >
      <motion.div
        className="assist-shell"
        ref={shell}
        initial={false}
        animate={{
          width: open ? size.large : size.small,
          height: size.bar + (open ? size.body : 0),
          borderRadius: open ? 26 : size.bar / 2,
          opacity: vv.keyboardOpen ? 0 : 1,
          y: vv.keyboardOpen ? 16 : 0,
        }}
        transition={reduce ? { duration: 0 } : surfaceSpring}
      >
        <button
          type="button"
          ref={toggle}
          aria-expanded={open}
          aria-controls="help-actions"
          aria-label={open ? t.collapsedLabel + ' ' + t.closeLabel : undefined}
          onClick={() => {
            if (vv.keyboardOpen) return;
            setOpen(!open);
          }}
        >
          <img src="/brand/kbl-emblem.svg" width="35" height="35" alt="" />
          <span>{t.collapsedLabel}</span>
          <motion.div
            aria-hidden="true"
            animate={{ rotate: open ? 180 : 0 }}
            transition={reduce ? { duration: 0 } : controlSpring}
            className="inline-flex shrink-0 items-center justify-center"
          >
            <ChevronUp size={24} />
          </motion.div>
        </button>

        <motion.div
          id="help-actions"
          ref={panel}
          inert={!open}
          initial={false}
          animate={{ opacity: open ? 1 : 0, y: open ? 0 : 6 }}
          transition={
            reduce ? { duration: 0 } : { duration: open ? 0.18 : 0.07, delay: open ? 0.1 : 0 }
          }
        >
          <motion.div {...itemMotion(0)}>
            <h2>{t.heading}</h2>
            <p>{t.subheading}</p>
          </motion.div>

          {BUSINESS.phones.map((phone, i) => (
            <motion.a key={phone.href} href={phone.href} {...itemMotion(i + 1)}>
              <Phone size={16} />
              {t.callPrefix} {phone.display}
              <ArrowUpRight size={16} />
            </motion.a>
          ))}

          <motion.div {...itemMotion(4)}>
            <select
              aria-label={SITE_CONTENT[locale].enquiryPage.fields.service}
              value={active || ''}
              onChange={(e) => select(e.target.value)}
            >
              <option value="">{SITE_CONTENT[locale].enquiryPage.fields.servicePlaceholder}</option>
              {SERVICE_DIVISIONS.map((s) => (
                <option value={s.slug} key={s.slug}>
                  {s.short[locale]}
                </option>
              ))}
            </select>
          </motion.div>

          <motion.div {...itemMotion(5)}>
            <Link
              className="primary kbl-btn-primary"
              onClick={() => setOpen(false)}
              href={localePath(locale, '/enquiry') + (service ? '?service=' + service.slug : '')}
            >
              {service ? t.serviceEnquiryPrefix + ' ' + service.short[locale] : t.enquiryAction}
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </aside>
  );
}
