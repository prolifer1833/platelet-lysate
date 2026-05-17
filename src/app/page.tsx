import Link from "next/link";

const pipeline = [
  {
    code: "PLT-001",
    indication: "Oncology",
    stage: "Preclinical",
    description: "First-in-class small molecule targeting tumor microenvironment.",
  },
  {
    code: "PLT-014",
    indication: "Autoimmune",
    stage: "Discovery",
    description: "Selective immunomodulator for chronic inflammatory disease.",
  },
  {
    code: "PLT-027",
    indication: "Rare disease",
    stage: "Lead optimization",
    description: "Gene-targeted therapeutic for unmet pediatric indications.",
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
              PL Therapeutics
            </span>
          </Link>
          <ul className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <li><a href="#about" className="hover:text-slate-900">About</a></li>
            <li><a href="#pipeline" className="hover:text-slate-900">Pipeline</a></li>
            <li><a href="#science" className="hover:text-slate-900">Science</a></li>
            <li><a href="#contact" className="hover:text-slate-900">Contact</a></li>
          </ul>
          <a
            href="#contact"
            className="hidden rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 md:inline-flex"
          >
            Get in touch
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
              Next-generation biotech
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Advancing therapeutics that change what medicine can do.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              PL Therapeutics는 정밀 의학과 차세대 바이오 기술을 결합하여,
              아직 치료법이 없는 질환에 새로운 가능성을 제시합니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pipeline"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Explore our pipeline
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900"
              >
                About PL Therapeutics
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-slate-200/70">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                About
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                Science with purpose.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-7 text-slate-600">
              <p>
                우리는 분자생물학, 의약화학, 그리고 데이터 기반 신약 개발의
                전문성을 한 자리에 모았습니다. 환자의 미충족 의학적 필요에
                답하기 위한 후보 물질 발굴부터 임상 진입까지, 빠르고 정확한
                의사결정을 통해 가치를 만들어 갑니다.
              </p>
              <p>
                Our team blends molecular biology, medicinal chemistry, and
                data-driven drug discovery to take novel candidates from bench
                to clinic with rigor and speed.
              </p>
            </div>
          </div>
        </section>

        <section id="pipeline" className="border-b border-slate-200/70 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Pipeline
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
                  Programs in development
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                각 프로그램은 명확한 작용기전과 환자 중심의 적응증을 기반으로
                설계되었습니다.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {pipeline.map((p) => (
                <article
                  key={p.code}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {p.indication}
                    </span>
                    <span className="rounded-full bg-slate-900/5 px-2 py-1 text-xs font-medium text-slate-700">
                      {p.stage}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">
                    {p.code}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {p.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="science" className="border-b border-slate-200/70">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-3">
            {[
              {
                title: "Target discovery",
                body: "유전체·단백질체 데이터와 in-house 스크리닝을 통해 새로운 표적을 검증합니다.",
              },
              {
                title: "Translational science",
                body: "전임상 모델에서 임상 시그널을 연결하는 변환 연구로 개발 리스크를 줄입니다.",
              },
              {
                title: "Patient-centric design",
                body: "환자의 삶에서 의미 있는 변화를 가져올 endpoint를 우선합니다.",
              },
            ].map((c) => (
              <div key={c.title}>
                <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-slate-900 text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-20 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Let's build the future of medicine together.
              </h2>
              <p className="mt-3 max-w-xl text-slate-300">
                파트너십, 채용, 미디어 문의는 아래 연락처로 보내주세요.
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
          <p>© {new Date().getFullYear()} PL Therapeutics. All rights reserved.</p>
          <p>pltherapeutics.com</p>
        </div>
      </footer>
    </div>
  );
}
