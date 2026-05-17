import Link from "next/link";

const businessAreas = [
  {
    no: "01",
    title: "혈소판 유래 조직재생 소재",
    subtitle: "표준화",
    description:
      "임상용 조직재생 소재와 연구용 재생 소재를 표준화된 품질로 공급합니다.",
  },
  {
    no: "02",
    title: "창상 치료 의약품",
    subtitle: "혈소판 유래 의약품 개발",
    description:
      "축적된 의료 데이터를 기반으로 창상치료 영역의 의약품 파이프라인을 개발합니다.",
  },
  {
    no: "03",
    title: "의료기기 개발",
    subtitle: "Device / Kit",
    description:
      "표준화된 혈소판 파쇄·분주 시스템과 임상 현장에서 활용 가능한 의료기기를 설계합니다.",
  },
];

const comparison = [
  {
    name: "줄기세포 치료제",
    tech: "높음",
    evidence: "매우 복잡",
    manufacturing: "매우 높음",
    scalability: "낮음",
  },
  {
    name: "엑소좀 치료제",
    tech: "초기 단계",
    evidence: "매우 어려움",
    manufacturing: "매우 높음",
    scalability: "낮음",
  },
  {
    name: "PRP (혈소판 풍부 혈장)",
    tech: "널리 사용",
    evidence: "병원별 제조",
    manufacturing: "낮음",
    scalability: "없음",
  },
  {
    name: "PL (혈소판 유래 재생신호)",
    tech: "이미 임상 사용",
    evidence: "표준화 가능",
    manufacturing: "합리적",
    scalability: "매우 높음",
    highlight: true,
  },
];

const platformAdvantages = [
  {
    title: "한 번의 채혈, 대량의 재생 소재",
    body: "1회 채혈로 약 3천억 개의 혈소판을 채집하여, PRP 약 60회 분량에 해당하는 대량의 표준화된 재생치료제를 확보합니다.",
  },
  {
    title: "초저온 장기 보관, 즉시 사용",
    body: "초저온 냉동고에 장기 보관 가능하며, 임상 현장에서 필요할 때마다 해동 후 즉시 사용할 수 있습니다.",
  },
  {
    title: "국내 최초 · 유일",
    body: "혈소판 유래 재생치료제를 국내 최초·유일하게 개발하고 있으며, 울산대학교병원에서 임상 적용을 진행 중입니다.",
  },
];

const platformModules = [
  {
    title: "Freeze-thawing 파쇄 시스템",
    body: "한 번의 터치로 복잡한 혈소판 파쇄 절차를 자동화하고, 표준화된 Lysis protocol을 구현합니다.",
  },
  {
    title: "Mini-clean bench 통합",
    body: "공기 중 입자 오염을 차단하는 워크스테이션 설계로, 작업자 편의와 멸균 안정성을 동시에 확보합니다.",
  },
  {
    title: "필터링 · 자동 분주 시스템",
    body: "2단 필터링 구조로 입자·멸균을 동시에 처리하고, 멀티웰 플레이트 기반 정밀 분주를 터치형 UI로 제공합니다.",
  },
];

const strategy = [
  {
    term: "단기 전략",
    label: "의료행위 기반",
    title: "미용·성형 비급여 시장",
    body: "규제 장벽이 낮은 미용·성형 시장에서 기존 PRP 시장을 포함해 PL 기반 의료행위를 빠르게 확산시킵니다.",
  },
  {
    term: "중기 전략",
    label: "신의료기술 등재",
    title: "Device / Kit 시장 팽창",
    body: "의료 행위 확산에 따라 Device·Kit 등 의료기기 시장이 형성되며, 신의료기술 등재 시 매출 성장을 가속화합니다.",
  },
  {
    term: "장기 전략",
    label: "의약품 개발",
    title: "창상치료 영역 PL Drug",
    body: "축적된 임상 데이터를 기반으로 창상치료 영역의 의약품 파이프라인을 개발합니다. 현재 IRB 하 임상 연구 중입니다.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-sm font-bold text-white">
              PL
            </span>
            <span className="text-lg font-semibold tracking-tight">
              피엘 테라퓨틱스
            </span>
          </Link>
          <ul className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <li><a href="#about" className="hover:text-slate-900">회사 개요</a></li>
            <li><a href="#why-pl" className="hover:text-slate-900">왜 PL인가</a></li>
            <li><a href="#platform" className="hover:text-slate-900">플랫폼 기술</a></li>
            <li><a href="#strategy" className="hover:text-slate-900">사업화 전략</a></li>
            <li><a href="#contact" className="hover:text-slate-900">문의</a></li>
          </ul>
          <a
            href="#contact"
            className="hidden rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 md:inline-flex"
          >
            문의하기
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-50 to-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0"
          >
            <div className="absolute -top-24 -left-32 h-[28rem] w-[28rem] rounded-full bg-sky-400/25 blur-3xl" />
            <div className="absolute top-10 right-[-6rem] h-[32rem] w-[32rem] rounded-full bg-cyan-300/25 blur-3xl" />
            <div className="absolute bottom-[-6rem] left-1/3 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />
            <svg
              className="absolute inset-0 h-full w-full text-slate-400/40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="hero-dots"
                  x="0"
                  y="0"
                  width="28"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" />
                </pattern>
                <radialGradient id="hero-dots-mask" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <mask id="hero-dots-fade">
                  <rect width="100%" height="100%" fill="url(#hero-dots-mask)" />
                </mask>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill="url(#hero-dots)"
                mask="url(#hero-dots-fade)"
              />
            </svg>
            <svg
              className="absolute right-0 top-0 hidden h-full w-1/2 max-w-3xl text-sky-500 lg:block"
              viewBox="0 0 600 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="platelet-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                  <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="platelet-core-2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.4" />
                  <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="signal-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
                  <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* radiating signal rings */}
              <g
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1"
                fill="none"
              >
                <circle cx="380" cy="300" r="80" />
                <circle cx="380" cy="300" r="130" />
                <circle cx="380" cy="300" r="190" />
                <circle cx="380" cy="300" r="260" />
              </g>

              {/* central platelet glow */}
              <circle cx="380" cy="300" r="220" fill="url(#platelet-core)" />
              <circle cx="380" cy="300" r="48" fill="#0ea5e9" fillOpacity="0.25" />
              <circle
                cx="380"
                cy="300"
                r="48"
                fill="none"
                stroke="#0284c7"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />

              {/* satellite platelets */}
              <g>
                <circle cx="180" cy="200" r="80" fill="url(#platelet-core-2)" />
                <circle cx="180" cy="200" r="22" fill="#a78bfa" fillOpacity="0.35" />
                <circle
                  cx="180"
                  cy="200"
                  r="22"
                  fill="none"
                  stroke="#7c3aed"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
              </g>
              <g>
                <circle cx="500" cy="470" r="70" fill="url(#platelet-core)" />
                <circle cx="500" cy="470" r="18" fill="#0ea5e9" fillOpacity="0.3" />
                <circle
                  cx="500"
                  cy="470"
                  r="18"
                  fill="none"
                  stroke="#0284c7"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
              </g>

              {/* connecting signal lines */}
              <g stroke="url(#signal-line)" strokeWidth="1.5" fill="none">
                <line x1="200" y1="220" x2="360" y2="290" />
                <line x1="490" y1="450" x2="400" y2="320" />
              </g>

              {/* tiny molecules / dots */}
              <g fill="#0ea5e9" fillOpacity="0.4">
                <circle cx="120" cy="380" r="3" />
                <circle cx="260" cy="450" r="2.5" />
                <circle cx="540" cy="180" r="3" />
                <circle cx="440" cy="150" r="2" />
                <circle cx="320" cy="500" r="2.5" />
                <circle cx="80" cy="280" r="2" />
              </g>
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:py-32">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 ring-1 ring-slate-900/5 backdrop-blur">
              Platelet-derived Regenerative Signals · Standardized
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              혈소판을 <span className="text-slate-500">대량의 표준화된</span><br />
              조직재생 신호로.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              피엘 테라퓨틱스는 혈소판을 표준화된 조직재생 신호로 전환하는 플랫폼을
              기반으로, 임상·연구용 재생 소재와 창상치료 의약품·의료기기를 개발하는
              바이오 기업입니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#platform"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                플랫폼 기술 보기
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-900 backdrop-blur transition hover:border-slate-900"
              >
                회사 소개
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-slate-200/70">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Chapter 01 · 회사 개요
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                  세 가지 사업 영역
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  표준화된 혈소판 유래 조직재생 신호를 중심으로, 소재·의약품·의료기기의
                  세 축으로 사업을 전개합니다.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {businessAreas.map((b) => (
                  <article
                    key={b.no}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <span className="text-xs font-semibold text-slate-400">{b.no}</span>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {b.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {b.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="why-pl" className="border-b border-slate-200/70 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                왜 PL인가
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                재생의학의 병목은 <span className="text-slate-500">&ldquo;효능&rdquo;</span>이 아니라
                <br />
                <span className="text-slate-900">&ldquo;표준화&rdquo;</span>입니다.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                많은 재생의학 소재가 산업화에 어려움을 겪는 가운데, 혈소판 유래
                재생신호(Platelet Lysate)는 이미 임상에서 활용 중인 biologic source이며,
                비세포라 규제에서 자유롭고 제조 표준화·확장성에서 가장 현실적인
                선택지입니다.
              </p>
            </div>

            <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/60 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">구분</th>
                    <th className="px-5 py-4 font-medium">Technology</th>
                    <th className="px-5 py-4 font-medium">Clinical Evidence</th>
                    <th className="px-5 py-4 font-medium">Manufacturing</th>
                    <th className="px-5 py-4 font-medium">Scalability</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr
                      key={row.name}
                      className={
                        "border-b border-slate-100 last:border-b-0 " +
                        (row.highlight ? "bg-slate-900 text-white" : "text-slate-700")
                      }
                    >
                      <td className="px-5 py-4 font-semibold">{row.name}</td>
                      <td className="px-5 py-4">{row.tech}</td>
                      <td className="px-5 py-4">{row.evidence}</td>
                      <td className="px-5 py-4">{row.manufacturing}</td>
                      <td className="px-5 py-4">{row.scalability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              현실적으로 산업화 가능한 유일한 재생 소재 — Platelet Lysate.
            </p>
          </div>
        </section>

        <section id="platform" className="border-b border-slate-200/70">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Chapter 02 · 플랫폼 기술
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                재현 가능한 재생의료 솔루션
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                혈소판 파쇄부터 필터링, 정량 분주까지 전 과정을 자동화·표준화한
                통합 워크스테이션을 개발하여, 임상 현장에서 안정적이고 재현 가능한
                재생치료 소재를 공급합니다.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {platformAdvantages.map((a) => (
                <div
                  key={a.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold tracking-tight">{a.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{a.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {platformModules.map((m, idx) => (
                <div
                  key={m.title}
                  className="rounded-2xl bg-slate-900 p-6 text-white"
                >
                  <span className="text-xs font-semibold text-slate-400">
                    Module {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{m.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-900">IP · 지적 재산권</span>
                <span className="ml-3">특허출원번호 10-2026-0005233 — &ldquo;하이드로겔 조성물, 이를 포함하는 하이드로겔의 용도 및 이를 포함하는 하이드로겔 제조용 또는 체내 세포 전달용 키트&rdquo;</span>
              </p>
            </div>
          </div>
        </section>

        <section id="strategy" className="border-b border-slate-200/70 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Chapter 03 · 사업화 전략
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                의약품과 의료행위, 두 경로의 동시 개발
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                PL은 의약품과 의료행위 양쪽으로 개발 가능한 드문 재생 소재입니다.
                규제 장벽이 낮은 시장에서 빠르게 진입하고, 축적된 데이터를 기반으로
                중·장기 의료기기·의약품 시장을 확장합니다.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {strategy.map((s, idx) => (
                <li
                  key={s.term}
                  className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Step {idx + 1} · {s.term}
                  </span>
                  <span className="mt-2 inline-flex w-fit rounded-full bg-slate-900/5 px-2 py-1 text-xs font-medium text-slate-700">
                    {s.label}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm text-slate-500">
              현재 모든 단계에서 IRB 하 임상 연구가 진행 중입니다.
            </p>
          </div>
        </section>

        <section id="contact" className="bg-slate-900 text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                재생의학의 새로운 표준을 함께 만들어가실 파트너를 찾습니다.
              </h2>
              <p className="mt-3 max-w-xl text-slate-300">
                파트너십, 투자, 채용, 임상·연구 협력 문의는 아래 연락처로 보내주세요.
              </p>
            </div>
            <a
              href="mailto:contact@pltherapeutics.com"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              contact@pltherapeutics.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} 피엘 테라퓨틱스 (PL Therapeutics). All rights reserved.</p>
          <p>pltherapeutics.com</p>
        </div>
      </footer>
    </div>
  );
}
