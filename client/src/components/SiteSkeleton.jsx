function Bar({ className = "", rounded = "rounded-full" }) {
  return <div aria-hidden="true" className={`skeleton ${rounded} ${className}`} />;
}

function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2.5">
          <div aria-hidden="true" className="h-8 w-8 rounded-xl bg-gradient-to-br from-sky-600 to-teal-500" />
          <Bar className="h-3.5 w-20" />
        </div>

        <div aria-hidden="true" className="hidden items-center gap-8 md:flex">
          <Bar className="h-2.5 w-14" />
          <Bar className="h-2.5 w-12" />
          <Bar className="h-2.5 w-16" />
          <Bar className="h-2.5 w-10" />
        </div>

        <div aria-hidden="true" className="flex items-center gap-3">
          <Bar className="hidden h-2.5 w-12 sm:block" />
          <Bar className="h-9 w-28 rounded-xl bg-gradient-to-r from-sky-200 to-teal-200" />
        </div>
      </div>
    </header>
  );
}

function ProductPreview() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky-100/70 via-amber-100/50 to-transparent blur-2xl"
      />
      <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
          {/* window chrome */}
          <div aria-hidden="true" className="flex items-center gap-1.5 pb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <Bar className="ml-3 h-2 w-24" />
          </div>

          {/* dashboard body */}
          <div className="grid grid-cols-[1fr_2.2fr] gap-4">
            <div className="space-y-3">
              <Bar className="h-2 w-14" />
              <Bar className="h-7 w-full rounded-lg" />
              <Bar className="h-7 w-full rounded-lg" />
              <Bar className="h-7 w-4/5 rounded-lg" />
              <Bar className="h-7 w-11/12 rounded-lg" />
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-16 flex-1 rounded-xl bg-white p-3 ring-1 ring-slate-100">
                  <Bar className="mb-2 h-2 w-10" />
                  <Bar className="h-4 w-16 rounded-md" />
                </div>
                <div className="h-16 flex-1 rounded-xl bg-white p-3 ring-1 ring-slate-100">
                  <Bar className="mb-2 h-2 w-10" />
                  <Bar className="h-4 w-12 rounded-md" />
                </div>
              </div>
              <div aria-hidden="true" className="flex h-28 items-end gap-2 rounded-xl bg-white p-3 ring-1 ring-slate-100">
                <span className="skeleton w-full rounded-t-md" style={{ height: "45%" }} />
                <span className="skeleton w-full rounded-t-md" style={{ height: "70%" }} />
                <span className="skeleton w-full rounded-t-md" style={{ height: "55%" }} />
                <span className="skeleton w-full rounded-t-md" style={{ height: "85%" }} />
                <span className="skeleton w-full rounded-t-md" style={{ height: "62%" }} />
                <span className="skeleton w-full rounded-t-md" style={{ height: "94%" }} />
              </div>
              <Bar className="h-2.5 w-full" />
              <Bar className="h-2.5 w-3/4" />
            </div>
          </div>
        </div>
      </div>

      {/* floating card */}
      <div
        aria-hidden="true"
        className="absolute -bottom-6 -left-6 hidden w-44 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-lg shadow-slate-200/70 sm:block"
      >
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-amber-200 to-sky-200" />
          <div className="flex-1 space-y-1.5">
            <Bar className="h-2 w-20" />
            <Bar className="h-1.5 w-12" />
          </div>
        </div>
        <Bar className="mt-3 h-2 w-full" />
        <Bar className="mt-1.5 h-2 w-2/3" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <div aria-hidden="true" className="mb-6 inline-flex h-8 w-44 items-center gap-2 rounded-full border border-sky-100 bg-sky-50/80 px-3">
            <span className="skeleton h-2 w-2 rounded-full" />
            <span className="skeleton h-2 w-24 rounded-full" />
          </div>

          <div aria-hidden="true" className="space-y-3">
            <Bar className="h-11 w-full rounded-lg" />
            <Bar className="h-11 w-10/12 rounded-lg" />
            <Bar className="h-11 w-7/12 rounded-lg" />
          </div>

          <div aria-hidden="true" className="mt-6 space-y-2.5">
            <Bar className="h-3 w-full max-w-md" />
            <Bar className="h-3 w-10/12 max-w-sm" />
          </div>

          <div aria-hidden="true" className="mt-9 flex flex-wrap items-center gap-3">
            <div className="skeleton h-11 w-36 rounded-xl bg-gradient-to-r from-sky-500/90 to-teal-500/90" />
            <div className="h-11 w-32 rounded-xl border border-slate-200 bg-white" />
            <Bar className="ml-1 h-2.5 w-24" />
          </div>
        </div>

        <ProductPreview />
      </div>
    </section>
  );
}

function LogoStrip() {
  return (
    <section aria-hidden="true" className="border-y border-slate-100 bg-slate-50/50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-6 py-8">
        <Bar className="h-2.5 w-24" />
        <Bar className="h-5 w-24 rounded-md" />
        <Bar className="h-5 w-20 rounded-md" />
        <Bar className="h-5 w-28 rounded-md" />
        <Bar className="h-5 w-24 rounded-md" />
        <Bar className="h-5 w-16 rounded-md" />
      </div>
    </section>
  );
}

function Features() {
  const cards = [0, 1, 2];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div aria-hidden="true" className="mx-auto mb-12 max-w-xl space-y-3 text-center">
        <Bar className="mx-auto h-3 w-28" />
        <Bar className="mx-auto h-8 w-3/4 rounded-lg" />
        <Bar className="mx-auto h-3 w-11/12" />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((i) => (
          <article
            key={i}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div
              aria-hidden="true"
              className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-amber-50 ring-1 ring-sky-100/70"
            >
              <span className="skeleton h-5 w-5 rounded-md" />
            </div>
            <div aria-hidden="true" className="space-y-3">
              <Bar className="h-4 w-2/3 rounded-md" />
              <Bar className="h-2.5 w-full" />
              <Bar className="h-2.5 w-11/12" />
              <Bar className="h-2.5 w-2/3" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SplitSection() {
  return (
    <section className="bg-slate-50/60 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <Bar className="h-3 w-24" />
          <div aria-hidden="true" className="mt-4 space-y-3">
            <Bar className="h-8 w-10/12 rounded-lg" />
            <Bar className="h-8 w-7/12 rounded-lg" />
          </div>
          <div aria-hidden="true" className="mt-5 space-y-2.5">
            <Bar className="h-3 w-full" />
            <Bar className="h-3 w-9/12" />
          </div>

          <div aria-hidden="true" className="mt-7 space-y-3.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="skeleton h-5 w-5 rounded-full" />
                <Bar className="h-2.5 w-2/3" />
              </div>
            ))}
          </div>

          <Bar className="mt-8 h-10 w-40 rounded-xl bg-gradient-to-r from-sky-500/90 to-teal-500/90" />
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-gradient-to-bl from-amber-100/70 to-sky-50 blur-xl"
            />
            <div className="aspect-[4/3] rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60">
              <div aria-hidden="true" className="flex items-center justify-between">
                <Bar className="h-3 w-24" />
                <Bar className="h-7 w-16 rounded-lg" />
              </div>
              <div aria-hidden="true" className="mt-5 grid grid-cols-2 gap-4">
                <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                  <Bar className="h-2 w-10" />
                  <Bar className="h-6 w-16 rounded-md" />
                  <Bar className="h-2 w-20" />
                </div>
                <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                  <Bar className="h-2 w-12" />
                  <Bar className="h-6 w-12 rounded-md" />
                  <Bar className="h-2 w-16" />
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} aria-hidden="true" className="flex items-center gap-3 rounded-lg bg-white p-3 ring-1 ring-slate-100">
                    <span className="skeleton h-7 w-7 rounded-full" />
                    <Bar className="h-2 w-1/3" />
                    <Bar className="ml-auto h-2 w-12" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 via-sky-600 to-teal-500 px-8 py-14 shadow-xl shadow-sky-600/20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

        <div aria-hidden="true" className="mx-auto max-w-lg space-y-3 text-center">
          <div className="mx-auto h-2.5 w-28 rounded-full bg-white/40" />
          <div className="mx-auto h-9 w-11/12 rounded-lg bg-white/30" />
          <div className="mx-auto h-9 w-8/12 rounded-lg bg-white/30" />
          <div className="mx-auto mt-4 h-2.5 w-10/12 rounded-full bg-white/25" />
          <div className="mx-auto h-2.5 w-7/12 rounded-full bg-white/20" />
        </div>

        <div aria-hidden="true" className="mt-8 flex justify-center gap-3">
          <div className="h-11 w-36 rounded-xl bg-white shadow-sm" />
          <div className="h-11 w-32 rounded-xl border border-white/40" />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="h-8 w-8 rounded-xl bg-gradient-to-br from-sky-600 to-teal-500" />
              <Bar className="h-3.5 w-20" />
            </div>
            <div aria-hidden="true" className="mt-4 space-y-2">
              <Bar className="h-2.5 w-11/12" />
              <Bar className="h-2.5 w-8/12" />
            </div>
            <div aria-hidden="true" className="mt-5 flex gap-2.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="skeleton h-8 w-8 rounded-full" />
              ))}
            </div>
          </div>

          {[0, 1, 2].map((col) => (
            <div key={col} aria-hidden="true" className="space-y-3">
              <Bar className="h-3 w-20 rounded-md" />
              <Bar className="h-2.5 w-16" />
              <Bar className="h-2.5 w-24" />
              <Bar className="h-2.5 w-14" />
              <Bar className="h-2.5 w-20" />
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row">
          <Bar className="h-2.5 w-40" />
          <div className="flex gap-6">
            <Bar className="h-2.5 w-16" />
            <Bar className="h-2.5 w-16" />
            <Bar className="h-2.5 w-16" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function SiteSkeleton() {
  return (
    <div aria-busy="true" className="min-h-screen bg-white pb-24">
      <p className="sr-only">Loading page preview</p>
      <NavBar />
      <Hero />
      <LogoStrip />
      <Features />
      <SplitSection />
      <CallToAction />
      <Footer />
    </div>
  );
}
