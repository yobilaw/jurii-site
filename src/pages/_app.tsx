import FooterLayout from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import '@/styles/globals.css';
import type { AppProps } from 'next/app';

export default function App({ Component, pageProps }: AppProps) {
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
