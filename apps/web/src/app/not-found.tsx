import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mt-16 text-center">
      <h1 className="font-display text-2xl">없는 페이지예요</h1>
      <Link href="/" className="mt-4 inline-block text-accent underline">
        처음으로
      </Link>
    </div>
  );
}
