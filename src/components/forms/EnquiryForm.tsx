'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUpRight, Check, CheckCircle2, Copy, RotateCcw } from 'lucide-react';
import { BUSINESS, resolveServiceSlug, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';
import { controlSpring, MOTION_DURATION, MOTION_EASE, tileSpring } from '@/lib/motion/tokens';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';

export function EnquiryForm(props: { locale: Locale }) {
  return (
    <React.Suspense>
      <LocalForm {...props} />
    </React.Suspense>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          key={id}
          id={id}
          role="alert"
          initial={reduced ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={
            reduced ? { duration: 0 } : { duration: 0.2, ease: MOTION_EASE.expressiveTuple }
          }
          className="mt-1.5 text-xs font-medium text-[#B51F32]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function LocalForm({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const f = content.enquiryPage;
  const reduced = useReducedMotion();

  const raw = useSearchParams().get('service') || '';
  const selected =
    raw === 'multiple'
      ? raw
      : (resolveServiceSlug(raw) ??
        SERVICE_DIVISIONS.find(
          (s) => s.name.en.toLowerCase() === raw.toLowerCase() || s.name.kn === raw,
        )?.slug ??
        '');

  const limit =
    locale === 'en' ? 'Please shorten this entry.' : 'ದಯವಿಟ್ಟು ಈ ಮಾಹಿತಿಯನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ.';

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, f.errors.nameRequired).max(100, limit),
        mobile: z
          .string()
          .trim()
          .regex(/^(?:\+91[ -]?)?[6-9]\d{4}[ -]?\d{5}$/, f.errors.mobileInvalid)
          .transform((v) => '+91' + v.replace(/\D/g, '').slice(-10)),
        email: z
          .string()
          .trim()
          .max(254, limit)
          .refine(
            (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            f.errors.emailInvalid,
          ),
        service: z
          .string()
          .refine(
            (v) => v === 'multiple' || SERVICE_DIVISIONS.some((s) => s.slug === v),
            f.errors.serviceRequired,
          ),
        location: z.string().trim().max(150, limit),
        contactMethod: z
          .string()
          .refine(
            (v) => v === 'phone' || v === 'email',
            locale === 'en' ? 'Select a contact method.' : 'ಸಂಪರ್ಕ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
          ),
        requirement: z.string().trim().min(10, f.errors.requirementShort).max(2000, limit),
        consent: z.boolean().refine((val) => val === true, f.errors.consentRequired),
      }),
    [f.errors, locale, limit],
  );

  type FormValues = z.infer<typeof schema>;

  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [failed, fail] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<z.input<typeof schema>, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      service: selected,
      location: '',
      contactMethod: 'phone',
      requirement: '',
      consent: false,
    },
  });

  useEffect(() => {
    setValue('service', selected);
    setPreparedSummary('');
    window.dispatchEvent(new Event('kbl-selection'));
  }, [selected, setValue]);

  function updateService(value: string) {
    const url = new URL(location.href);
    if (value) url.searchParams.set('service', value);
    else url.searchParams.delete('service');
    history.replaceState(null, '', url);
  }

  const onSubmit = (values: FormValues) => {
    const lines = [
      `${BUSINESS.legalName[locale]} — ${locale === 'kn' ? 'ವಿಚಾರಣೆಯ ಸಾರಾಂಶ' : 'Enquiry Summary'}`,
      `${f.fields.name}: ${values.name}`,
      `${f.fields.mobile}: ${values.mobile}`,
      ...(values.email ? [`${f.fields.email}: ${values.email}`] : []),
      `${f.fields.service}: ${SERVICE_DIVISIONS.find((s) => s.slug === values.service)?.name[locale] ?? f.fields.multipleServicesOption}`,
      ...(values.location ? [`${f.fields.location}: ${values.location}`] : []),
      `${f.fields.contactMethod}: ${values.contactMethod === 'email' ? f.fields.contactEmail : f.fields.contactPhone}`,
      `${f.fields.requirement}: ${values.requirement}`,
    ];
    fail(false);
    setPreparedSummary(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      fail(false);
      setCopied(true);
    } catch {
      fail(true);
      setCopied(false);
    }
  };

  const inputClass =
    'kbl-form-control mt-2 block w-full border border-[#101827]/20 bg-white px-4 py-3 text-base text-[#101827] placeholder:text-[#475569]/60 focus:border-[#C5A059] focus:outline-none';

  return (
    <div className="mt-8 sm:mt-10">
      <form
        noValidate
        onChange={() => setPreparedSummary('')}
        onSubmit={handleSubmit(onSubmit)}
        className="border border-[#101827]/12 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
      >
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <div>
            <label
              htmlFor="kbl-name"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.name} *
            </label>
            <input
              id="kbl-name"
              maxLength={100}
              type="text"
              autoComplete="name"
              placeholder={f.fields.namePlaceholder}
              {...register('name')}
              className={inputClass}
              aria-describedby={errors.name ? 'error-name' : undefined}
              aria-invalid={!!errors.name}
            />
            <FieldError id="error-name" message={errors.name?.message} />
          </div>

          <div>
            <label
              htmlFor="kbl-mobile"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.mobile} *
            </label>
            <input
              id="kbl-mobile"
              maxLength={16}
              inputMode="tel"
              type="tel"
              autoComplete="tel"
              placeholder={f.fields.mobilePlaceholder}
              {...register('mobile')}
              className={inputClass}
              aria-describedby={errors.mobile ? 'error-mobile' : undefined}
              aria-invalid={!!errors.mobile}
            />
            <FieldError id="error-mobile" message={errors.mobile?.message} />
          </div>

          <div>
            <label
              htmlFor="kbl-email"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.email}
            </label>
            <input
              id="kbl-email"
              maxLength={254}
              type="email"
              autoComplete="email"
              placeholder={f.fields.emailPlaceholder}
              {...register('email')}
              className={inputClass}
              aria-describedby={errors.email ? 'error-email' : undefined}
              aria-invalid={!!errors.email}
            />
            <FieldError id="error-email" message={errors.email?.message} />
          </div>

          <div>
            <label
              htmlFor="kbl-service"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.service} *
            </label>
            <select
              id="kbl-service"
              {...register('service', { onChange: (e) => updateService(e.target.value) })}
              className={inputClass}
              aria-describedby={errors.service ? 'error-service' : undefined}
              aria-invalid={!!errors.service}
            >
              <option value="">{f.fields.servicePlaceholder}</option>
              {SERVICE_DIVISIONS.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.short[locale]}
                </option>
              ))}
              <option value="multiple">{f.fields.multipleServicesOption}</option>
            </select>
            <FieldError id="error-service" message={errors.service?.message} />
          </div>

          <div>
            <label
              htmlFor="kbl-location"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.location}
            </label>
            <input
              id="kbl-location"
              maxLength={150}
              type="text"
              placeholder={f.fields.locationPlaceholder}
              aria-describedby={errors.location ? 'error-location' : undefined}
              aria-invalid={!!errors.location}
              {...register('location')}
              className={inputClass}
            />
            <FieldError id="error-location" message={errors.location?.message} />
          </div>

          <div>
            <label
              htmlFor="kbl-contact-method"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
            >
              {f.fields.contactMethod}
            </label>
            <select
              id="kbl-contact-method"
              aria-describedby={errors.contactMethod ? 'error-contactMethod' : undefined}
              aria-invalid={!!errors.contactMethod}
              {...register('contactMethod')}
              className={inputClass}
            >
              <option value="phone">{f.fields.contactPhone}</option>
              <option value="email">{f.fields.contactEmail}</option>
            </select>
            <FieldError id="error-contactMethod" message={errors.contactMethod?.message} />
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="kbl-requirement"
            className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]"
          >
            {f.fields.requirement} *
          </label>
          <textarea
            id="kbl-requirement"
            maxLength={2000}
            rows={5}
            placeholder={f.fields.requirementPlaceholder}
            {...register('requirement')}
            className={inputClass}
            aria-describedby={errors.requirement ? 'error-requirement' : undefined}
            aria-invalid={!!errors.requirement}
          />
          <FieldError id="error-requirement" message={errors.requirement?.message} />
        </div>

        <div className="mt-6">
          <label className="flex items-start gap-3 text-sm text-[#475569]">
            <input
              type="checkbox"
              aria-describedby={errors.consent ? 'error-consent' : undefined}
              aria-invalid={!!errors.consent}
              {...register('consent')}
              className="mt-1 h-4 w-4 shrink-0 accent-[#B51F32] transition-transform duration-150 checked:scale-105"
            />
            <span>{f.fields.consent}</span>
          </label>
          <FieldError id="error-consent" message={errors.consent?.message} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="kbl-btn kbl-btn-primary group inline-flex w-full items-center justify-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] sm:w-auto"
          >
            <span>{f.fields.submit}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </form>

      <AnimatePresence initial={false}>
        {preparedSummary && (
          <motion.div
            key="enquiry-summary"
            role="status"
            aria-live="polite"
            initial={reduced ? false : { opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, height: 0 }}
            transition={reduced ? { duration: 0 } : tileSpring}
            className="overflow-hidden"
          >
            <div className="mt-8 border border-[#C5A059] bg-[#E9E4DA]/70 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={reduced ? false : { scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={reduced ? { duration: 0 } : controlSpring}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#101827] text-[#C5A059]"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-4 w-4" />
                </motion.span>
                <h2 className="font-display text-2xl font-bold text-[#101827]">{f.result.heading}</h2>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#B51F32]">
                {BUSINESS.demoNotice[locale]}
              </p>

              {failed && (
                <p role="alert" className="mt-2 text-xs font-semibold text-[#B51F32]">
                  {locale === 'kn'
                    ? 'ಕೆಳಗಿನ ಪಠ್ಯವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ನಕಲಿಸಿ.'
                    : 'Clipboard unavailable. Select and copy the text below.'}
                </p>
              )}

              <pre
                tabIndex={0}
                className="mt-5 overflow-x-auto border border-[#101827]/15 bg-white p-5 font-sans text-sm leading-relaxed text-[#101827] whitespace-pre-wrap"
              >
                {preparedSummary}
              </pre>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="kbl-btn inline-flex w-full items-center justify-center gap-2 bg-[#101827] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:bg-[#1e2c44] sm:w-auto"
                >
                  <motion.span
                    key={copied ? 'copied-icon' : 'copy-icon'}
                    initial={reduced ? false : { scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: MOTION_DURATION.fast, ease: MOTION_EASE.expressiveTuple }
                    }
                    className="inline-flex"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#C5A059]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </motion.span>
                  <span>{copied ? f.result.copiedButton : f.result.copyButton}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPreparedSummary('');
                    setCopied(false);
                    fail(false);
                    reset();
                    setValue('service', selected);
                  }}
                  className="kbl-btn inline-flex w-full items-center justify-center gap-2 border border-[#101827]/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#101827] transition-colors hover:border-[#101827] sm:w-auto"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{f.result.resetButton}</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-[#475569]">{f.result.whatsappNote}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
