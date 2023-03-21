import Head from 'next/head';
import HomeWhat from '@/components/partials/home/HomeWhat';
import HomeWhy from '@/components/partials/home/HomeWhy';
import HomeWho from '@/components/partials/home/HomeWho';
import HomeHow from '@/components/partials/home/HomeHow';
import HomeCta from '@/components/partials/home/HomeCta';
import AboutHero from '@/components/partials/AboutHero';
import AboutStats02 from '@/components/partials/about/AboutStats02';
import AboutContent from '@/components/partials/AboutContent';
import AboutCta from '@/components/partials/about/AboutCta';

export default function Home() {
  return (
    <>
      <Head>
        <title>Jurii: about</title>
        <meta name="description" content="Jurii" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AboutHero />
      <AboutStats02 />
      <AboutContent />
      {/* <Team /> */}
      {/* <TeamMembers /> */}
      {/* <Clients02 /> */}
      <AboutCta />
    </>
  );
}
