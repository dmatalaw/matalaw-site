import type { Metadata } from 'next';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';

export const metadata: Metadata = {
  title: '404 | MataLaw',
  robots: { index: false },
};

/** Fallback for URLs outside /he and /en (most are redirected by proxy.ts). Bilingual by design. */
export default function GlobalNotFound() {
  return (
    <html lang="he" dir="rtl">
      <body>
        <main id="main" className="container not-found">
          <p className="not-found__code">404</p>
          <h1>העמוד לא נמצא</h1>
          <p className="lead">ייתכן שהקישור שגוי או שהעמוד הוסר.</p>
          <div lang="en" dir="ltr" className="stack">
            <h2>Page not found</h2>
          </div>
          <div className="btn-row">
            <a href="/he" className="btn btn--primary">
              לדף הבית
            </a>
            <a href="/en" className="btn btn--secondary" lang="en">
              English home page
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
