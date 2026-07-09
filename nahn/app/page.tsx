export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-white text-rose-950">
      <section className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-md rounded-[32px] border border-white/70 bg-white/80 p-8 text-center shadow-2xl">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-rose-100 text-5xl">
            ❤️
          </div>

          <p className="mb-3 text-sm tracking-[0.35em] text-rose-400">
            SULEMATE
          </p>

          <h1 className="mb-3 text-4xl font-bold">
            عبدالسلام ❤️ هاجر
          </h1>

          <p className="mb-8 text-lg leading-8 text-rose-700">
            كل قصة جميلة تستحق مكانًا يحفظها.
          </p>

          <button className="w-full rounded-full bg-rose-500 px-6 py-4 text-lg font-bold text-white shadow-lg">
            دخول إلى عالمنا
          </button>

          <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-2xl bg-rose-50 p-3">💬<p>دردشتنا</p></div>
            <div className="rounded-2xl bg-rose-50 p-3">📖<p>قصتنا</p></div>
            <div className="rounded-2xl bg-rose-50 p-3">📷<p>ذكرياتنا</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}