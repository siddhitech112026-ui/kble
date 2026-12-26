'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { BUSINESS, resolveServiceSlug, type Locale } from '@/config/business';
import { SERVICE_DIVISIONS } from '@/content/services';
import { SITE_CONTENT } from '@/content/site-content';

export function EnquiryForm({ locale }: { locale: Locale }) {
  const content = SITE_CONTENT[locale];
  const f = content.enquiryPage;

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, f.errors.nameRequired),
        mobile: z
          .string()
          .trim()
          .refine((val) => val.replace(/\D/g, '').length >= 10, f.errors.mobileInvalid),
        email: z
          .string()
          .trim()
          .refine(
            (val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
            f.errors.emailInvalid
          ),
        service: z.string().min(1, f.errors.serviceRequired),
        location: z.string().trim().optional(),
        contactMethod: z.string().min(1),
        requirement: z.string().trim().min(10, f.errors.requirementShort),
        consent: z.boolean().refine((val) => val === true, f.errors.consentRequired),
      }),
    [f.errors]
  );

  type FormValues = z.infer<typeof schema>;

  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      service: '',
      location: '',
      contactMethod: f.fields.contactPhone,
      requirement: '',
      consent: false,
    },
  });

  // Preselect service when navigated with ?service=... (never saved to localStorage)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = new URLSearchParams(window.location.search).get('service');
    if (!raw) return;
    const resolved = resolveServiceSlug(raw);
    if (resolved) {
      const match = SERVICE_DIVISIONS.find((s) => s.slug === resolved);
      if (match) setValue('service', match.name[locale]);
    } else {
      const byName = SERVICE_DIVISIONS.find(
        (s) => s.name.en.toLowerCase() === raw.toLowerCase() || s.name.kn === raw
      );
      if (byName) setValue('service', byName.name[locale]);
    }
  }, [locale, setValue]);

  const onSubmit = (values: FormValues) => {
    const lines = [
      `${BUSINESS.legalName[locale]} — Enquiry Summary`,
      `${f.fields.name}: ${values.name}`,
      `${f.fields.mobile}: ${values.mobile}`,
      ...(values.email ? [`${f.fields.email}: ${values.email}`] : []),
      `${f.fields.service}: ${values.service}`,
      ...(values.location ? [`${f.fields.location}: ${values.location}`] : []),
      `${f.fields.contactMethod}: ${values.contactMethod}`,
      `${f.fields.requirement}: ${values.requirement}`,
    ];
    setPreparedSummary(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-2 block w-full border border-[#101827]/20 bg-white px-4 py-3 text-sm text-[#101827] placeholder:text-[#475569]/60 focus:border-[#C5A059] focus:outline-none';

  return (
    <div className="mt-10">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="border border-[#101827]/12 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="kbl-name" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.name} *
            </label>
            <input
              id="kbl-name"
              type="text"
              autoComplete="name"
              placeholder={f.fields.namePlaceholder}
              {...register('name')}
              className={inputClass}
              aria-invalid={!!errors.name}
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="kbl-mobile" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.mobile} *
            </label>
            <input
              id="kbl-mobile"
              type="tel"
              autoComplete="tel"
              placeholder={f.fields.mobilePlaceholder}
              {...register('mobile')}
              className={inputClass}
              aria-invalid={!!errors.mobile}
            />
            {errors.mobile && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
                {errors.mobile.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="kbl-email" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.email}
            </label>
            <input
              id="kbl-email"
              type="email"
              autoComplete="email"
              placeholder={f.fields.emailPlaceholder}
              {...register('email')}
              className={inputClass}
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="kbl-service" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.service} *
            </label>
            <select
              id="kbl-service"
              {...register('service')}
              className={inputClass}
              aria-invalid={!!errors.service}
            >
              <option value="">{f.fields.servicePlaceholder}</option>
              {SERVICE_DIVISIONS.map((service) => (
                <option key={service.slug} value={service.name[locale]}>
                  {service.name[locale]}
                </option>
              ))}
              <option value={f.fields.multipleServicesOption}>
                {f.fields.multipleServicesOption}
              </option>
            </select>
            {errors.service && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
                {errors.service.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="kbl-location" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.location}
            </label>
            <input
              id="kbl-location"
              type="text"
              placeholder={f.fields.locationPlaceholder}
              {...register('location')}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="kbl-contact-method" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
              {f.fields.contactMethod}
            </label>
            <select id="kbl-contact-method" {...register('contactMethod')} className={inputClass}>
              <option value={f.fields.contactPhone}>{f.fields.contactPhone}</option>
              <option value={f.fields.contactEmail}>{f.fields.contactEmail}</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="kbl-requirement" className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101827]">
            {f.fields.requirement} *
          </label>
          <textarea
            id="kbl-requirement"
            rows={5}
            placeholder={f.fields.requirementPlaceholder}
            {...register('requirement')}
            className={inputClass}
            aria-invalid={!!errors.requirement}
          />
          {errors.requirement && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
              {errors.requirement.message}
            </p>
          )}
        </div>

        <div className="mt-6">
          <label className="flex items-start gap-3 text-sm text-[#475569]">
            <input
              type="checkbox"
              {...register('consent')}
              className="mt-1 h-4 w-4 shrink-0 accent-[#B51F32]"
            />
            <span>{f.fields.consent}</span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-[#B51F32]">
              {errors.consent.message}
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="group inline-flex items-center gap-3 bg-[#B51F32] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF8F3] transition-colors hover:bg-[#961828]"
          >
            <span>{f.fields.submit}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </form>

      {preparedSummary && (
        <div
          role="status"
          aria-live="polite"
          className="mt-8 border border-[#C5A059] bg-[#E9E4DA]/70 p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-[#101827]">{f.result.heading}</h2>
          <p className="mt-2 text-sm font-semibold text-[#B51F32]">
            {BUSINESS.demoNotice[locale]}
          </p>
          <pre className="mt-5 overflow-x-auto border border-[#101827]/15 bg-white p-5 font-sans text-sm leading-relaxed text-[#101827] whitespace-pre-wrap">
            {preparedSummary}
          </pre>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 bg-[#101827] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:bg-[#1e2c44]"
            >
              {copied ? <Check className="h-4 w-4 text-[#C5A059]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? f.result.copiedButton : f.result.copyButton}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreparedSummary('');
                setCopied(false);
                reset();
              }}
              className="inline-flex items-center gap-2 border border-[#101827]/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#101827] transition-colors hover:border-[#101827]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{f.result.resetButton}</span>
            </button>
          </div>
          <p className="mt-4 text-xs text-[#475569]">{f.result.whatsappNote}</p>
        </div>
      )}
    </div>
  );
}
