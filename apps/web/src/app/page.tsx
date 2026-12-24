import Link from 'next/link';
import { ENERGY_OPTIONS } from '@/lib/api';

export default function Home() {
  return (
    <>
      <h1 className="mt-8 text-2xl font-bold">오늘 기운이 어때요?</h1>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {Object.entries(ENERGY_OPTIONS).map(([energy, { title, hint }]) => (
          <li key={energy}>
            <Link
              href={`/ingredients?energy=${energy}`}
              className="block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent hover:bg-accent-soft"
            >
              <span className="block text-lg font-bold">{title}</span>
              <span className="mt-1 block text-sm text-muted">{hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
