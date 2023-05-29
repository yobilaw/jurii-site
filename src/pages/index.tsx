import Head from 'next/head';
import HeroHome from '@/components/partials/HeroHome';
import HomeWhat from '@/components/partials/home/HomeWhat';
import HomeWhy from '@/components/partials/home/HomeWhy';
import HomeWho from '@/components/partials/home/HomeWho';
import HomeHow from '@/components/partials/home/HomeHow';
import HomeCta from '@/components/partials/home/HomeCta';
import SeoGenerator from '@/components/utils/SeoGenerator';
import HomeSeoImage from '../assets/images/stock/istockphoto-1127447341.jpg';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Jurii: Connect, Choose & Collaborate</title>
        <meta name="description" content="Jurii" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <SeoGenerator
          title="Jurii: Connect, Choose & Collaborate"
          description="Embrace the future: a faster, smarter way to connect with the right lawyers. Join Our Global Legal Network and Start Building Stronger Relationships Today"
          url={router.pathname}
          imageUrl={HomeSeoImage.src}
        />
      </Head>
      <HeroHome />
      <HomeWhat />
      <HomeWhy />
      <HomeWho />
      <HomeHow />
      <HomeCta />
    </>
  );
}
