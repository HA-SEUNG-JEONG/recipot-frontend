'use client';

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="mt-16 text-center">
      <h1 className="font-display text-2xl">잠시 불러오지 못했어요</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 bg-accent px-6 py-3 font-semibold text-surface"
      >
        다시 시도
      </button>
    </div>
  );
}
