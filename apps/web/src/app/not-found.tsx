import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mt-16 text-center">
      <h1 className="text-xl font-bold">없는 페이지예요</h1>
      <Link href="/" className="mt-4 inline-block text-accent underline">
        처음으로
      </Link>
    </div>
  );
}
