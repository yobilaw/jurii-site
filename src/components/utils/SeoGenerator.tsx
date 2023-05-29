import { FC } from 'react';

interface SeoGeneratorProps {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
}

const SeoGenerator: FC<SeoGeneratorProps> = ({ title, description, url, imageUrl }) => {
  return (
    <>
      <meta name="description" content={description} />
      <meta name="og:type" content="website" />
      <meta name="og:title" content={title} />
      <meta name="og:image" content={imageUrl} />
      <meta name="og:url" content={url} />
      <meta name="og:description" content={description} />
      <meta name="og:site_name" content={title} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={url} />
    </>
  );
};

export default SeoGenerator;
