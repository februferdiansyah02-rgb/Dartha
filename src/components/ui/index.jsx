import { useKonten } from "../../data/konten.jsx";
import Reveal from "./Reveal.jsx";

export function PageHeader({ judul, sub }) {
  const { konten } = useKonten();
  return (
    <header className="pola px-4 py-16 text-center text-white">
      <div className="hero-anim">
        <p dir="rtl" lang="ar" className="font-display text-2xl text-amber-300">{konten.profil.arab}</p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-5xl">{judul}</h1>
        {sub && <p className="mx-auto mt-3 max-w-2xl text-emerald-100">{sub}</p>}
      </div>
    </header>
  );
}

export function Section({ judul, sub, children, className = "" }) {
  return (
    <section className={`px-4 py-14 ${className}`}>
      <div className="mx-auto max-w-6xl">
        {judul && (
          <Reveal className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-emerald-900">{judul}</h2>
            <div className="mx-auto mt-2 h-1 w-16 rounded bg-amber-400" />
            {sub && <p className="mt-3 text-emerald-800">{sub}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}>{children}</div>;
}
