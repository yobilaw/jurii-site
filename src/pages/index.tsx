import Head from 'next/head';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import styles from '@/styles/Home.module.css';
import HeroHome from '@/components/partials/HeroHome';

const inter = Inter({ subsets: ['latin'] });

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
