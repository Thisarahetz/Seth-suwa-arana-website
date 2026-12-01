import type { Metadata } from "next";
import Link from "next/link";
import { credits } from "@/lib/images";

export const metadata: Metadata = {
  title: "ඡායාරූප ණය | සෙත්සුව වෙද මැදුර",
};

export default function Credits() {
  return (
    <main className="ola-lines min-h-screen bg-cream px-6 py-20">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <Link href="/" className="text-rust hover:underline">
          ← මුල් පිටුවට
        </Link>
        <h1 className="font-display text-5xl font-extrabold">ඡායාරූප ණය</h1>
        <p className="text-muted">
          මෙම වෙබ් අඩවියේ ඡායාරූප නිදහස් බලපත්‍ර යටතේ භාවිත කර ඇත. CC BY-SA බලපත්‍රිත ඡායාරූප එම බලපත්‍රයේම කොන්දේසි යටතේ ලබා ගත හැකිය.
        </p>
        <ul className="flex flex-col gap-3">
          {credits.map((c) => (
            <li key={c.file} className="rounded-2xl border border-brass/40 bg-paper p-5">
              <div className="font-semibold">{c.title}</div>
              <div className="text-sm text-muted">
                {c.author} · {c.license} ·{" "}
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-rust underline">
                  මූලාශ්‍රය
                </a>
              </div>
              <div className="mt-1 text-xs text-muted/80">{c.file}</div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
