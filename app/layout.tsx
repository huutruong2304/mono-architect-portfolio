import type { Metadata } from 'next';
import {
  Bebas_Neue,
  Fira_Code,
  Inter,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import ScrollToTopButton from '@/components/shared/scroll-to-top-button';
import ToastProvider from '@/components/shared/toast-provider';
import portfolio from '@/data/portfolio-default.json';
import './globals.css';

const bebasNeue = Bebas_Neue({
  variable: '--font-bebas-neue',
  weight: '400',
  subsets: ['latin'],
});

const firaCode = Fira_Code({
  variable: '--font-fira-code',
  weight: ['400', '500', '600'],
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter-family',
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta-sans',
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin', 'vietnamese'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair-display',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'vietnamese'],
});

// Makes reloads start at the top of the page instead of the previous position.
// - `manual` stops the browser from restoring the scroll position. It must already be
//   set when the page is left; setting it while the page reloads is too late.
// - `auto` is needed from the first click on, so that Back after following an in-page
//   link (#projects, ...) still returns to the previous position.
// - The hash is dropped on reload only, so shared links such as /#projects still work.
const RESET_SCROLL_ON_RELOAD = `
(function () {
  function setRestoration(mode) {
    history.scrollRestoration = mode;
  }
  setRestoration('manual');
  addEventListener('click', function () { setRestoration('auto'); }, true);
  addEventListener('pagehide', function () { setRestoration('manual'); });

  var navigation = performance.getEntriesByType('navigation')[0];
  if (navigation && navigation.type === 'reload' && location.hash) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
})();
`;

const { firstName, lastName, title: jobTitle, introduction } = portfolio.profile;
const siteTitle = `${firstName} ${lastName} — ${jobTitle}`;

export const metadata: Metadata = {
  // Needed for absolute share-image URLs. Vercel deployments work without it.
  ...(process.env.SITE_URL && { metadataBase: new URL(process.env.SITE_URL) }),
  title: siteTitle,
  description: introduction,
  openGraph: { type: 'website', title: siteTitle, description: introduction },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${firaCode.variable} ${inter.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: RESET_SCROLL_ON_RELOAD }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollToTopButton />
        <ToastProvider />
      </body>
    </html>
  );
}
