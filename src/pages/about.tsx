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
import SeoGenerator from '@/components/utils/SeoGenerator';
import AboutSeoImage from '../assets/images/stock/istockphoto-1363105030.jpg';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Jurii: About</title>
        <meta name="description" content="Jurii" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <SeoGenerator
          title="Jurii: Connect, Choose & Collaborate"
          description="Embrace the future: a faster, smarter way to connect with the right lawyers. Join Our Global Legal Network and Start Building Stronger Relationships Today"
          url={router.pathname}
          imageUrl={AboutSeoImage.src}
        />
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
