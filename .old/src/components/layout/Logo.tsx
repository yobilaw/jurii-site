import Image from 'next/image';

import LogoWhiteSvg from '../../assets/logos/juriilogo_light.svg';
import LogoSvg from '../../assets/logos/juriilogo_dark.svg';

export const Logo = () => {
  return (
    <>
      <h2 className="pt-6 text-center text-5xl font-yobii">
        jurii
        {/* <span className="text-primary">: Identity</span> */}
      </h2>
    </>
  );
};

export const LogoMenu = () => {
  return (
    <>
      <Image
        src={LogoWhiteSvg}
        alt="Picture of the author"
        className="mx-auto h-10 w-auto"
        // width={500} automatically provided
        // height={500} automatically provided
        // blurDataURL="data:..." automatically provided
        // placeholder="blur" // Optional blur-up while loading
      />
    </>
  );
};

export const LogoHome = () => {
  return (
    <>
      <Image
        src={LogoSvg}
        alt="Picture of the author"
        className="mx-auto h-32 w-auto"
        // width={500} automatically provided
        // height={500} automatically provided
        // blurDataURL="data:..." automatically provided
        // placeholder="blur" // Optional blur-up while loading
      />
      <h2 className="pt-6 text-center text-5xl font-yobii">
        jurii
        {/* <span className="text-primary">Identity</span> */}
      </h2>
    </>
  );
};

export const LogoFooter = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="h-10 pr-1">
        <Image
          src={LogoSvg}
          alt="Picture of the author"
          className="h-10 pr-1 w-auto"
          // width={500} automatically provided
          // height={500} automatically provided
          // blurDataURL="data:..." automatically provided
          // placeholder="blur" // Optional blur-up while loading
        />
      </div>
    </div>
  );
};
