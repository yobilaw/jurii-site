import FooterLayout from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;
import AOS from 'aos';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import 'aos/dist/aos.css';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    AOS.init({
      once: true,
      disable: 'phone',
      duration: 500,
      easing: 'ease-out-cubic',
    });
  });

  useEffect(() => {
    let documentPossibleNull = document.querySelector('html');
    if (documentPossibleNull !== null) documentPossibleNull.style.scrollBehavior = 'auto';
    window.scroll({ top: 0 });
    if (documentPossibleNull !== null) documentPossibleNull.style.scrollBehavior = '';
  }, [router.pathname]); // triggered on route change

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <Header />
      <main className="grow">
        {/* {props.children} */}
        <Component {...pageProps} />
      </main>
      <FooterLayout />
    </div>
    // <Layout></Layout>
  );
}
