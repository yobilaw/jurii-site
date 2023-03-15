import { ReactComponent as LogoEmblemSvg } from '../../assets/LogoEmblem.svg'

export const Logo = () =>{

    return(
        <>
            <h2 className="pt-6 text-center text-5xl font-yobii">Yobii: <span className="text-primary">Identity</span></h2>
        </>
    )
};

export const LogoMenu = () =>{

    return(
        <>
            <h2 className="pt-2 text-2xl font-yobii">Yobii<span className="text-primary">: Identity</span></h2>
        </>
    )
};

export const LogoHome = () =>{

    return(
        <>
            <LogoEmblemSvg className="mx-auto h-32 w-auto"/>
            <h2 className="pt-6 text-center text-5xl font-yobii">Yobii: <span className="text-primary">Identity</span></h2>
        </>
    )
};

export const LogoFooter = () =>{

    return(
        <div className="flex justify-center items-center">
            <LogoEmblemSvg className="h-10 pr-1"/>
            <h2 className="pt-3 text-3xl font-yobii">Yobii<span className="text-primary">:</span></h2>
        </div>
    )
};