import Link from 'next/link';
import { Photo } from '@/components/photo';
import { ENERGY_OPTIONS, type Energy } from '@/lib/api';
import { getCovers } from '@/lib/covers';

export const revalidate = 3600;

export default async function Home() {
  const covers = await getCovers();

  return (
    <>
      <h1 className="mt-8 font-display text-4xl leading-tight sm:text-6xl">
        오늘 기운이
        <br />
        어때요?
      </h1>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-5 sm:grid-rows-2">
        {(Object.keys(ENERGY_OPTIONS) as Energy[]).map((energy, index) => {
          const lead = index === 0;
          return (
            <li
              key={energy}
              className={
                lead
                  ? 'col-span-2 sm:col-span-3 sm:row-span-2'
                  : 'sm:col-span-2'
              }
            >
              <Link
                href={`/ingredients?energy=${energy}`}
                className="group flex h-full flex-col"
              >
                <Photo
                  src={covers[energy]?.src ?? null}
                  alt={covers[energy]?.name}
                  sizes={
                    lead
                      ? '(min-width: 640px) 520px, 100vw'
                      : '(min-width: 640px) 344px, 50vw'
                  }
                  preload={lead}
                  className={lead ? 'aspect-4/3 sm:flex-1' : 'aspect-4/3'}
                />
                <span
                  className={`mt-3 font-display group-hover:text-accent ${lead ? 'text-3xl' : 'text-xl'}`}
                >
                  {ENERGY_OPTIONS[energy].title}
                </span>
                <span className="mt-1 text-sm text-muted">
                  {ENERGY_OPTIONS[energy].hint}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
