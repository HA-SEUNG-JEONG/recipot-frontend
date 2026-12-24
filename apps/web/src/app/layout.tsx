import type { Metadata } from 'next';
import Link from 'next/link';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './globals.css';

const title = '오늘 뭐 해먹지';
const description = '기분과 냉장고 재료로 고르는 레시피';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: { default: title, template: `%s | ${title}` },
  description,
  openGraph: { title, description, type: 'website', locale: 'ko_KR' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <header className="mx-auto w-full max-w-4xl px-5">
          <div className="border-b-2 border-ink py-4">
            <Link href="/" className="font-display text-2xl">
              {title}
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-16">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-4xl px-5">
          <p className="border-t border-line py-6 text-sm text-muted">
            레시피 출처: 식품의약품안전처
          </p>
        </footer>
      </body>
    </html>
  );
}
