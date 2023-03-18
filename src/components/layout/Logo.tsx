import Image from 'next/image';

import LogoEmblemSvg from '../../assets/LogoEmblem.svg';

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
      <h2 className="pt-2 text-2xl font-yobii">
        jurii
        {/* <span className="text-primary">: Identity</span> */}
      </h2>
    </>
  );
};

export const LogoHome = () => {
  return (
    <>
      <Image
        src={LogoEmblemSvg}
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
          src={LogoEmblemSvg}
          alt="Picture of the author"
          className="h-10 pr-1 w-auto"
          // width={500} automatically provided
          // height={500} automatically provided
          // blurDataURL="data:..." automatically provided
          // placeholder="blur" // Optional blur-up while loading
        />
      </div>
      <h2 className="pt-3 text-3xl font-yobii">
        jurii
        {/* <span className="text-primary">:</span> */}
      </h2>
    </div>
  );
};
