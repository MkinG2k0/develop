"use client";

import { useMemo, useState } from "react";

import { cn } from "@/shared/lib/cn";
import { useLandingEffects } from "@/widgets/landing/lib/useLandingEffects";
import {
  faqItems,
  includes,
  marqueeItems,
  PHONE_URL,
  pricingPlans,
  processSteps,
  services,
  TELEGRAM_URL,
} from "@/widgets/landing/model/content";
import { ProjectsSection } from "@/widgets/landing/ui/projects-section";
import { SectionTitle } from "@/widgets/landing/ui/section-title";
import { CustomCursor } from "./mouse";

const NavBar = () => {
  return (
    <nav
      className={cn(
        "fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-all duration-300 md:px-12",
        "border-b border-white/5 bg-[rgba(10,10,8,.88)] backdrop-blur-[18px]",
      )}
    >
      <a
        href="#"
        className="font-display text-sm font-black tracking-tight text-white"
      >
        К<span className="text-blue-500">.</span>Муталимов
      </a>
      <ul className="m-0 hidden list-none gap-9 p-0 md:flex">
        <li>
          <a
            href="#projects"
            className="text-sm text-neutral-500 transition-colors hover:text-white"
          >
            Проекты
          </a>
        </li>
        <li>
          <a
            href="#services"
            className="text-sm text-neutral-500 transition-colors hover:text-white"
          >
            Услуги
          </a>
        </li>
        <li>
          <a
            href="#process"
            className="text-sm text-neutral-500 transition-colors hover:text-white"
          >
            Процесс
          </a>
        </li>
        <li>
          <a
            href="#pricing"
            className="text-sm text-neutral-500 transition-colors hover:text-white"
          >
            Цены
          </a>
        </li>
        <li>
          <a
            href="#faq"
            className="text-sm text-neutral-500 transition-colors hover:text-white"
          >
            FAQ
          </a>
        </li>
      </ul>
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
      >
        Написать
      </a>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section className="hero-glow hero-grid relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-20 pt-20 md:px-16">
      <div className="relative z-10">
        <div className="anim-1 mb-7 flex items-center gap-3">
          <div className="h-px w-7 bg-blue-500"></div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            Веб-разработка на заказ
          </span>
        </div>
        <h1 className="anim-2 font-display text-5xl leading-none tracking-tighter text-white md:text-8xl">
          Сайты,
          <br />
          которые <span className="text-blue-500"> продают</span>
          <br />
          <span className="text-transparent outlined-hero">
            а не просто красивые
          </span>
        </h1>
        <p className="anim-3 mt-7 max-w-md text-sm leading-relaxed text-neutral-400 md:text-base">
          Разрабатываю лендинги, корпоративные сайты и веб-приложения.
          <br />
          Современный стек, уникальный дизайн, запуск под ключ.
        </p>
        <div className="anim-4 mt-10 flex flex-wrap items-center gap-4">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="hero-button-shadow rounded-full bg-blue-600 px-9 py-4 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
          >
            Обсудить проект
          </a>
          <a
            href="#services"
            className="flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            Посмотреть услуги <span className="bounce">↓</span>
          </a>
        </div>
      </div>
      <div className="anim-r absolute bottom-20 right-16 z-10 hidden flex-col gap-6 text-right md:flex">
        <div>
          <div className="font-display text-3xl font-black leading-none text-white">
            3-7
          </div>
          <div className="mt-1 text-xs tracking-wide text-neutral-500">
            дней на лендинг
          </div>
        </div>
        <div>
          <div className="font-display text-3xl font-black leading-none text-white">
            50%
          </div>
          <div className="mt-1 text-xs tracking-wide text-neutral-500">
            предоплата
          </div>
        </div>
        <div>
          <div className="font-display text-3xl font-black leading-none text-white">
            ∞
          </div>
          <div className="mt-1 text-xs tracking-wide text-neutral-500">
            идей для вашего сайта
          </div>
        </div>
      </div>
    </section>
  );
};

const MarqueeSection = () => {
  const repeatedMarqueeItems = useMemo(
    () => [...marqueeItems, ...marqueeItems, ...marqueeItems],
    [],
  );

  return (
    <div className="border-y border-white/5 bg-[#111110] py-4">
      <div className="marquee flex whitespace-nowrap">
        {repeatedMarqueeItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-display px-8 text-xs font-black uppercase tracking-widest text-white/10"
          >
            {item}
            <span className="mx-5 align-middle text-lg text-blue-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle
          label="Что делаю"
          title={"Три формата\nпод любую задачу"}
        />
        <div className="grid grid-cols-1 border border-white/5 md:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className={cn(
                "svc-card  relative cursor-default border border-white/5 bg-[#0A0A08] p-10 transition-colors duration-300",
              )}
            >
              <div className="font-display mb-8 text-xs font-black tracking-widest text-white/10">
                {service.id}
              </div>
              <div className="svc-icon mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-2xl transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-display mb-3 text-lg font-black tracking-tight text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-500">
                {service.description}
              </p>
              <div className="font-display mt-7 text-sm font-bold text-blue-500">
                {service.price}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  return (
    <section id="process" className="bg-[#111110] py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle
          label="Как работаем"
          title={"5 шагов\nот идеи до запуска"}
        />
        <div className="relative grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-white/5 md:block"></div>
          {processSteps.map((step, index) => (
            <div key={step.id} className={cn("relative z-10 text-center")}>
              <div className="step-c mx-auto mb-5 flex h-14 w-14 cursor-default items-center justify-center rounded-full border border-white/10 bg-[#111110] font-display text-sm font-black text-neutral-500 transition-all duration-300">
                {step.id}
              </div>
              <div className="mb-2 text-sm font-semibold text-white">
                {step.title}
              </div>
              <div className="text-xs leading-relaxed text-neutral-500">
                {step.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IncludesSection = () => {
  return (
    <section id="includes" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle
          label="Что получаете"
          title={"Входит в каждый\nпроект без доплат"}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {includes.map((item, index) => (
            <article
              key={item.title}
              className={cn(
                "rounded-2xl border border-white/5 bg-[#181816] p-8",
              )}
            >
              <div className="mb-5 h-2 w-2 rounded-full bg-blue-500"></div>
              <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-500">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section id="pricing" className="bg-[#111110] py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle
          label="Стоимость"
          title={"Прозрачные цены\nбез скрытых доплат"}
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <article
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border border-white/5 bg-[#181816] p-9 transition-all duration-300 hover:-translate-y-1.5",
                index === 1 && "price-featured border-transparent",
                index === 2 && "",
              )}
            >
              {plan.isFeatured && (
                <span className="absolute right-5 top-5 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Популярный
                </span>
              )}
              <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">
                {plan.name}
              </div>
              <div className="font-display mb-1 text-4xl font-black leading-none text-white">
                {plan.price}
              </div>
              <div className="mb-7 text-sm text-neutral-500">
                {plan.subtitle}
              </div>
              <div
                className={cn(
                  "mb-6 h-px bg-white/5",
                  plan.isFeatured && "bg-white/10",
                )}
              ></div>
              <ul className="m-0 flex flex-1 list-none flex-col gap-3 p-0">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2.5 text-sm text-neutral-400"
                  >
                    <span className="font-bold text-teal-500">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "mt-8 block rounded-xl py-3.5 text-center text-sm no-underline transition-all",
                  plan.isFeatured
                    ? "bg-blue-600 font-semibold text-white hover:bg-blue-500"
                    : "border border-white/10 font-medium text-neutral-400 hover:text-white",
                )}
              >
                {plan.actionLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

interface FaqSectionProps {
  openFaqIndexes: number[];
  onToggleFaq: (index: number) => void;
}

const FaqSection = ({ openFaqIndexes, onToggleFaq }: FaqSectionProps) => {
  return (
    <section id="faq" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <SectionTitle label="FAQ" title="Частые вопросы" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqItems.map((item, index) => {
            const isOpen = openFaqIndexes.includes(index);

            return (
              <button
                key={item.question}
                type="button"
                onClick={() => onToggleFaq(index)}
                className={cn(
                  "faq-item rounded-2xl border border-white/5 bg-[#181816] p-8 text-left transition-colors",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm font-semibold leading-snug text-white">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "faq-plus shrink-0 text-xl text-blue-500",
                      isOpen && "rotate-45",
                    )}
                  >
                    +
                  </span>
                </div>
                {isOpen && (
                  <p className="mt-4 text-sm leading-relaxed text-neutral-500">
                    {item.answer}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const CtaSection = () => {
  return (
    <section id="cta" className="py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-[#181816] p-10 text-center md:p-20">
          <div className="cta-blob pointer-events-none absolute -top-24 left-1/2 h-80 w-[500px] -translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10">
            <div className="mb-5 flex items-center justify-center gap-3">
              <div className="h-px w-6 bg-blue-500"></div>
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
                Начнем?
              </span>
              <div className="h-px w-6 bg-blue-500"></div>
            </div>
            <h2 className="font-display mb-5 text-3xl leading-tight tracking-tighter text-white md:text-5xl">
              Ваш сайт готов
              <br />
              <span className="text-blue-500">уже через неделю</span>
            </h2>
            <p className="mx-auto mb-10 max-w-md leading-relaxed text-neutral-400">
              Напишите - расскажите о проекте, отвечу в течение нескольких
              часов. Первый созвон бесплатно.
            </p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="hero-button-shadow mb-8 inline-block rounded-full bg-blue-600 px-10 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Написать в Telegram
            </a>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-full border border-white/5 bg-[#111110] px-6 py-3 text-sm text-white transition-all hover:-translate-y-0.5"
              >
                ✈ @double_cumboy
              </a>
              <a
                href={PHONE_URL}
                className="flex items-center gap-2.5 rounded-full border border-white/5 bg-[#111110] px-6 py-3 text-sm text-white transition-all hover:-translate-y-0.5"
              >
                📞 +7 (967) 939-15-27
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FooterSection = () => {
  return (
    <footer className="flex items-center justify-between border-t border-white/5 px-6 py-8 md:px-12">
      <a href="#" className="font-display text-sm font-black text-[#525250]">
        К<span className="text-blue-500">.</span>Муталимов
      </a>
      <span className="text-xs text-[#252522]">
        Веб-разработка на заказ - 2025
      </span>
    </footer>
  );
};

export const LandingPage = () => {
  const [openFaqIndexes, setOpenFaqIndexes] = useState<number[]>([]);

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndexes((previous) =>
      previous.includes(index)
        ? previous.filter((value) => value !== index)
        : [...previous, index],
    );
  };

  return (
    <main className="overflow-x-hidden bg-[#0A0A08] text-[#F0EDE6]">
      <CustomCursor />

      <NavBar />
      <HeroSection />
      <MarqueeSection />
      <ProjectsSection />
      <ServicesSection />
      <ProcessSection />
      <IncludesSection />
      <PricingSection />
      <FaqSection
        openFaqIndexes={openFaqIndexes}
        onToggleFaq={handleToggleFaq}
      />
      <CtaSection />
      <FooterSection />
    </main>
  );
};
