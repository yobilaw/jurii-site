import Head from 'next/head';
import HeroHome from '@/components/partials/HeroHome';
import HomeWhat from '@/components/partials/home/HomeWhat';
import HomeWhy from '@/components/partials/home/HomeWhy';

export default function Home() {
  return (
    <>
      <Head>
        <title>Jurii</title>
        <meta name="description" content="Jurii" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <HeroHome />
      <HomeWhat />
      <HomeWhy />
      {/* <FeaturesBlocks /> */}
      {/* <FeaturesHome /> */}
      {/* <FeaturesHome02 /> */}
      {/* <FeaturesHome03 /> */}
      {/* <Target /> */}
      {/* <PricingSection /> */}
      {/* <Cta /> */}
    </>
  );
}
