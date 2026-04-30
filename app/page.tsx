"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ?? "";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const problemCards = [
  {
    title: "가짜 리뷰 피로감",
    text: "대행사식 상업 멘트는 점점 더 빨리 들킵니다. 고객은 광고 문장보다 실제 사장님의 맥락을 먼저 봅니다.",
    tag: "대행사 리뷰",
  },
  {
    title: "계속 빠지는 수수료",
    text: "노출을 살 때마다 비용이 반복됩니다. 남는 것은 광고비 청구서뿐이고, 관계 자산은 쌓이지 않습니다.",
    tag: "비용 누수",
  },
  {
    title: "혼자 증명하는 부담",
    text: "내가 나를 팔면 과장처럼 보입니다. 함께 일한 사람이 말해줄 때 비로소 신뢰가 만들어집니다.",
    tag: "신뢰 부족",
  },
];

const triangleRoles = [
  { label: "나", detail: "서비스 제공자" },
  { label: "3빽 A", detail: "경험 기반 리뷰" },
  { label: "3빽 B", detail: "전략적 소개" },
];

const weeklySystem = [
  "월요일: 이번 주 밀어줄 상품과 콘텐츠 공유",
  "수요일: 직접 경험한 포인트를 각자의 언어로 기록",
  "금요일: 블로그와 SNS에 진짜 사장님 관점의 리뷰 발행",
];

const filters = [
  {
    step: "01",
    title: "직접 찍은 사진",
    text: "스톡 이미지와 홍보용 컷보다, 현장의 흔적이 보이는 사진을 우선합니다.",
  },
  {
    step: "02",
    title: "일상 글의 밀도",
    text: "상품만 반복되는 계정보다, 사람의 생활과 관점이 함께 보이는 블로그를 선별합니다.",
  },
  {
    step: "03",
    title: "사장님 블로그",
    text: "브랜드 뒤에 누가 있는지 드러나는 채널을 찾습니다. 블로그에 사람이 보이면 개인, 상품이 보이면 업체입니다.",
  },
];

const reportItems = [
  "협업 성향과 응답 속도",
  "리뷰 문체와 고객 설득 포인트",
  "재구매 가능성이 높은 파트너 조합",
  "파트너십 결렬 위험 신호",
];

function PersonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.3"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0"
      />
    </svg>
  );
}

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  async function handleApplicationSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!GOOGLE_SCRIPT_URL) {
      alert("Google Apps Script Web App URL이 아직 설정되지 않았습니다.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("신청 일시", new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }));
    formData.set("매칭 상태", "접수");

    setIsSubmitting(true);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      alert("신청이 접수되었습니다. 3-Back 파트너 매칭을 준비하겠습니다.");
      form.reset();
      setIsFormOpen(false);
    } catch {
      alert("접수 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-ink">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#hero" className="flex items-center gap-3 font-black text-deep-blue">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-deep-blue text-sm text-white shadow-lg shadow-deep-blue/20">
              3B
            </span>
            <span>3-Back</span>
          </a>
          <div className="hidden items-center gap-7 text-sm font-bold text-slate-600 md:flex">
            <a className="transition hover:text-deep-blue" href="#problem">
              문제
            </a>
            <a className="transition hover:text-deep-blue" href="#solution">
              구조
            </a>
            <a className="transition hover:text-deep-blue" href="#targeting">
              필터링
            </a>
            <a className="transition hover:text-deep-blue" href="#revenue">
              보고서
            </a>
          </div>
          <a
            href="#cta"
            className="rounded-full bg-forest-green px-5 py-3 text-sm font-black text-white shadow-lg shadow-forest-green/20 transition hover:-translate-y-0.5 hover:bg-[#008d45]"
          >
            파트너 찾기
          </a>
        </nav>
      </header>

      <section id="hero" className="relative bg-soft-gray px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40">
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-forest-green/10 blur-3xl" />
        <div className="absolute right-0 top-28 hidden h-80 w-80 rounded-full bg-deep-blue/10 blur-3xl lg:block" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 inline-flex rounded-full border border-deep-blue/10 bg-white px-4 py-2 text-sm font-black text-deep-blue shadow-sm"
            >
              찐 리뷰 품앗이 및 전략적 파트너십 플랫폼
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-4xl font-black leading-tight tracking-[-0.05em] text-deep-blue sm:text-6xl lg:text-7xl"
            >
              광고 대행사에
              <br />
              돈 쓰지 마세요.
              <span className="mt-3 block text-[0.84em] leading-[1.12] text-forest-green">
                당신의 뒷배가 되어줄
                <br />
                진짜 사장님 2명 매칭
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl"
            >
              3-Back은 3명이 1조가 되어 서로의 서비스를 직접 경험하고,
              <br />
              사람 냄새 나는 리뷰와 전략적 소개로 초기 신뢰를 만드는 시스템.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#cta"
                className="inline-flex items-center justify-center rounded-full bg-deep-blue px-7 py-4 text-base font-black text-white shadow-xl shadow-deep-blue/20 transition hover:-translate-y-1 hover:bg-[#01395f]"
              >
                지금 내 3-Back 파트너 찾기
              </a>
              <a
                href="#solution"
                className="inline-flex items-center justify-center rounded-full border border-deep-blue/15 bg-white px-7 py-4 text-base font-black text-deep-blue transition hover:-translate-y-1 hover:border-forest-green hover:text-forest-green"
              >
                3인 1조 구조 보기
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-deep-blue/10 sm:p-7"
          >
            <div className="rounded-[1.5rem] bg-deep-blue p-6 text-white">
              <p className="text-sm font-black uppercase tracking-[0.26em] text-white/60">
                Targeting Rule
              </p>
              <p className="mt-4 text-3xl font-black leading-tight">
                블로그에 사람이 보이면 개인,
                <br />
                상품이 보이면 업체.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {triangleRoles.map((role) => (
                <div key={role.label} className="rounded-2xl bg-soft-gray p-4 text-center">
                  <p className="inline-flex items-center justify-center gap-1.5 text-lg font-black text-forest-green">
                    <PersonIcon />
                    {role.label}
                  </p>
                  <p className="mt-1 text-xs font-bold text-slate-500">{role.detail}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </section>

      <Section id="problem" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-forest-green">
              Problem
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-deep-blue sm:text-5xl">
              광고처럼 보이는 순간,
              <br className="hidden sm:block" />
              신뢰는 이미 빠져나갑니다.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              “좋아요”, “강력 추천”, “인생템” 같은 상업적 문장은 많아졌지만,
              <br />
              진짜 경험과 관계는 희미해졌습니다.
              <br />
              3-Back은 수수료를 태우는 광고 대신 관계가 남는 리뷰를 만듭니다.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-10 grid gap-5 md:grid-cols-3"
          >
            {problemCards.map((card) => (
              <motion.article
                variants={fadeUp}
                key={card.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 transition hover:-translate-y-2"
              >
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-black text-red-600">
                  {card.tag}
                </span>
                <h3 className="mt-5 text-xl font-black text-deep-blue">{card.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{card.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </Section>

      <Section id="solution" className="bg-soft-gray px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-forest-green">
              3-Back Logic
            </p>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-deep-blue sm:text-5xl">
              3인 1조, 완벽한 삼각형 파트너십
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              한 명이 외치는 광고가 아니라, 세 명이 서로의 신뢰를 증명하는 구조입니다.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <div className="absolute left-1/2 top-12 h-[72%] w-[72%] -translate-x-1/2 rotate-45 rounded-[3rem] border-4 border-dashed border-forest-green/35" />
              {triangleRoles.map((role, index) => {
                const positions = [
                  "left-1/2 top-0 -translate-x-1/2",
                  "bottom-4 left-4",
                  "bottom-4 right-4",
                ];

                return (
                  <motion.div
                    key={role.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.45 }}
                    className={`absolute ${positions[index]} grid h-36 w-36 place-items-center rounded-full bg-white p-5 text-center shadow-2xl shadow-deep-blue/10 sm:h-44 sm:w-44`}
                  >
                    <div>
                      <p className="text-3xl font-black text-deep-blue">{role.label}</p>
                      <p className="mt-2 text-sm font-bold text-slate-500">{role.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
              <h3 className="text-2xl font-black text-deep-blue">요일별 품앗이 시스템</h3>
              <div className="mt-6 grid gap-4">
                {weeklySystem.map((item, index) => (
                  <div key={item} className="flex gap-4 rounded-2xl bg-soft-gray p-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-green text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <p className="font-bold leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="targeting" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-forest-green">
                Targeting Filter
              </p>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-deep-blue sm:text-5xl">
                찐 블로그를 고르는 3단계 필터링
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                기준은 단순합니다.
                <br />
                블로그에 사람이 보이면 개인, 상품이 보이면 업체입니다.
              </p>
            </div>

            <article className="rounded-[1.75rem] bg-deep-blue p-6 text-white shadow-2xl shadow-deep-blue/15 sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.26em] text-forest-green">
                New Standard
              </p>
              <p className="mt-4 text-2xl font-black leading-snug sm:text-3xl">
                AI 자동화가 기류를 찍어낸 시대,
                <br />
                이제 고객은 글이 아닌
                <br />
                <span className="text-forest-green">'사람의 온기'</span>를 검색합니다.
              </p>
            </article>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
              {filters.map((filter) => (
                <article
                  key={filter.step}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 transition hover:-translate-y-2"
                >
                  <div className="flex flex-col gap-5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-deep-blue text-base font-black text-white">
                      {filter.step}
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-deep-blue">{filter.title}</h3>
                      <p className="mt-2 leading-7 text-slate-600">{filter.text}</p>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </Section>

      <Section id="revenue" className="bg-deep-blue px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-forest-green">
              Revenue Model
            </p>
            <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
              협업 데이터가 쌓이면,
              <br />
              비즈니스 상성이 보입니다.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/75">
              3-Back은 리뷰 품앗이에서 끝나지 않습니다.
              <br />
              함께 일한 기록을 바탕으로 어떤 사장님끼리 잘 맞는지,
              <br />
              어떤 조합이 매출과 신뢰를 만드는지 분석해 유료 보고서로 제공합니다.
            </p>
          </div>
          <div className="rounded-[2rem] bg-white p-6 text-ink shadow-2xl shadow-black/20 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-forest-green">
              Paid Report
            </p>
            <h3 className="mt-3 text-2xl font-black text-deep-blue">비즈니스 상성 보고서</h3>
            <div className="mt-6 grid gap-3">
              {reportItems.map((item) => (
                <div key={item} className="rounded-2xl bg-soft-gray px-4 py-3 font-bold text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="targets" className="bg-soft-gray px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-forest-green">
              Who Needs 3-Back
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-deep-blue sm:text-5xl">
              이런 분들,
              <br />
              지금 바로 3-Back을 시작하세요!
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              오프라인이든 온라인이든 핵심은 같습니다.
              <br />
              혼자 광고하지 말고, 찐리뷰와 상생으로 신뢰를 만드세요.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/5 sm:p-10">
              <div className="absolute right-6 top-6 rounded-full bg-forest-green/10 px-4 py-2 text-sm font-black text-forest-green">
                Offline
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-deep-blue text-2xl font-black text-white">
                1
              </div>
              <h3 className="mt-6 text-2xl font-black text-deep-blue sm:text-3xl">
                오프라인 매장 사장님
              </h3>
              <p className="mt-3 text-lg font-bold text-slate-500">
                식당, 카페, 뷰티, 런칭 예정 매장
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  "광고비 대비 실제 매출 효과를 체감하지 못해 답답한 분",
                  "출시 전, 테스터들의 정성스러운 사용 후기와 피드백이 절실한 분",
                ].map((item) => (
                  <div key={item} className="rounded-3xl bg-soft-gray p-5 text-lg font-bold leading-8 text-slate-700">
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl bg-deep-blue p-6 text-white">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-forest-green">
                  Solution
                </p>
                <p className="mt-3 text-xl font-black leading-9">
                  사장님은 본업에만 집중하세요. 3-Back 파트너들이 사장님의 든든한 온라인 뒷배가 되어드립니다.
                </p>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-900/5 sm:p-10">
              <div className="absolute right-6 top-6 rounded-full bg-deep-blue/10 px-4 py-2 text-sm font-black text-deep-blue">
                Online
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-forest-green text-2xl font-black text-white">
                2
              </div>
              <h3 className="mt-6 text-2xl font-black text-deep-blue sm:text-3xl">
                온라인 서비스/1인 창업자
              </h3>
              <p className="mt-3 text-lg font-bold text-slate-500">
                강사, 작가, 개발자, 1인 창업자
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  "내 서비스의 가치를 증명할 진짜 리뷰와 포트폴리오가 필요한 분",
                  "혼자가 아닌, 전략적으로 협업하며 성장을 도울 동료를 찾는 분",
                ].map((item) => (
                  <div key={item} className="rounded-3xl bg-soft-gray p-5 text-lg font-bold leading-8 text-slate-700">
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl bg-forest-green p-6 text-white">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-white/70">
                  Solution
                </p>
                <p className="mt-3 text-xl font-black leading-9">
                  외로운 1인 기업의 길, 사장님의 전문성을 세상에 증명해 줄 강력한 파트너를 매칭해 드립니다.
                </p>
              </div>
            </article>
          </div>
        </div>
      </Section>

      <Section id="cta" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-soft-gray p-7 text-center shadow-xl shadow-slate-900/5 sm:p-12">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-forest-green">
            Join 3-Back
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-deep-blue sm:text-5xl">
            혼자 홍보하지 말고,
            <br />
            서로의 뒷배가 되어주세요.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            광고 문구가 아닌 사람의 경험으로 팔리는 구조를 시작하세요.
            <br />
            당신과 결이 맞는 진짜 사장님 2명을 찾는 첫 단계입니다.
          </p>
          <p className="mt-3 text-lg font-black text-forest-green">
            그 2명의 사장님을 진심을 담아 리뷰하세요.
          </p>
          <button
            type="button"
            aria-expanded={isFormOpen}
            aria-controls="application-form"
            onClick={() => setIsFormOpen((current) => !current)}
            className="mt-8 inline-flex rounded-full bg-forest-green px-10 py-5 text-lg font-black text-white shadow-xl shadow-forest-green/25 transition hover:-translate-y-1 hover:bg-[#008d45] sm:px-14 sm:py-6 sm:text-xl"
          >
            {isFormOpen ? "신청서 닫기" : "지금 내 3-Back 파트너 찾기"}
          </button>

          <AnimatePresence initial={false}>
            {isFormOpen && (
              <motion.div
                id="application-form"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <form
                  onSubmit={handleApplicationSubmit}
                  className="mx-auto mt-10 grid max-w-4xl gap-5 text-left"
                >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">이름</span>
                <input required name="이름" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="홍길동" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">생년월일시간 <span className="text-slate-400">(선택)</span></span>
                <input name="생년월일시간" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="예: 1990.03.15 오전 7시 30분" />
                <span className="mt-2 block text-xs font-bold leading-5 text-slate-500">
                  입력하시면 맞춤형 비즈니스 전략 및 타이밍을 제안받으실 수 있어요.
                </span>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">성별</span>
                <select required name="성별" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15">
                  <option value="">선택해주세요</option>
                  <option value="남성">남성</option>
                  <option value="여성">여성</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">업체명</span>
                <input required name="업체명" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="예: 길동커피" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">업종</span>
                <input required name="업종" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="카페, 공방, 미용실 등" />
              </label>
              <fieldset className="block">
                <legend className="mb-2 block text-sm font-black text-deep-blue">운영 형태</legend>
                <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-1">
                  {["온라인", "오프라인"].map((type) => (
                    <label key={type} className="cursor-pointer">
                      <input required type="radio" name="운영 형태" value={type} className="peer sr-only" />
                      <span className="block rounded-xl px-4 py-3 text-center text-sm font-black text-slate-500 transition peer-checked:bg-forest-green peer-checked:text-white">
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">매장 위치(동네)</span>
                <input required name="매장 위치(동네)" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="예: 성수동" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-black text-deep-blue">블로그/SNS 링크</span>
                <input required name="블로그/SNS 링크" type="url" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="https://..." />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {["단골 매장 1", "단골 매장 2", "단골 매장 3"].map((label) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-sm font-black text-deep-blue">{label}</span>
                  <input required name={label} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="추천하고 싶은 매장" />
                </label>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">비즈니스 강점</span>
                <textarea required name="비즈니스 강점" rows={4} className="w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="내 매장/서비스가 가장 잘하는 점" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">원하는 파트너 성향</span>
                <textarea required name="원하는 파트너 성향" rows={4} className="w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="함께 리뷰 품앗이를 하고 싶은 사장님 유형" />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-black text-deep-blue">참여 의지(진정성)</span>
                <textarea required name="참여 의지(진정성)" rows={4} className="w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="왜 3-Back에 참여하고 싶은지 적어주세요." />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">연락처</span>
                <input required name="연락처" type="tel" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="010-0000-0000" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-black text-deep-blue">비고</span>
                <input name="비고" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-forest-green focus:ring-4 focus:ring-forest-green/15" placeholder="추가로 남길 말이 있다면" />
              </label>
            </div>

            <input type="hidden" name="신청 일시" />
            <input type="hidden" name="매칭 상태" />

            <div className="grid gap-3 rounded-3xl bg-white p-5 text-sm font-bold text-slate-700">
              <label className="flex gap-3">
                <input required name="약속(주 15분 투자)" type="checkbox" value="동의" className="mt-1 h-4 w-4 rounded border-slate-300 text-forest-green focus:ring-forest-green" />
                <span>주 15분 이상 파트너 리뷰와 소통에 투자하겠습니다.</span>
              </label>
              <label className="flex gap-3">
                <input required name="동의(기질 분석 매칭)" type="checkbox" value="동의" className="mt-1 h-4 w-4 rounded border-slate-300 text-forest-green focus:ring-forest-green" />
                <span>입력한 생년월일시간을 바탕으로 맞춤형 비즈니스 전략 및 타이밍을 제안받는 것에 동의합니다.</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-deep-blue px-8 py-4 text-base font-black text-white shadow-xl shadow-deep-blue/20 transition hover:-translate-y-1 hover:bg-[#01395f] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "접수 중..." : "신청서 제출하기"}
            </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Section>

      <footer className="border-t border-slate-200 bg-white px-5 py-10 text-center sm:px-8">
        <p className="font-black text-deep-blue">
          광고보다 관계, 수수료보다 신뢰, 업체보다 사람이 보이는 커뮤니티를 만듭니다.
        </p>
        <p className="mt-3 text-sm text-slate-500">3-Back 운영진 드림 | contact@email.com</p>
      </footer>
    </main>
  );
}
