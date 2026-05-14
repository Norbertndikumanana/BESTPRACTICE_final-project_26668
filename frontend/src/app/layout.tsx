import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            if (typeof window !== 'undefined' && window.matchMedia) {
              const mql = window.matchMedia('(max-width: 1px)');
              if (mql) {
                const mqlProto = Object.getPrototypeOf(mql);
                if (mqlProto && !mqlProto.addListener) {
                  mqlProto.addListener = function(cb) { this.addEventListener('change', cb); };
                  mqlProto.removeListener = function(cb) { this.removeEventListener('change', cb); };
                }
              }
            }
          })();
        ` }} />
      </head>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
