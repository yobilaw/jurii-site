import React from 'react';
import PageIllustration from "../../components/partials/PageIllustration";
import HeroHome from "../../components/partials/HeroHome";
import Process from "../../components/partials/Process";
import FeaturesHome from "../../components/partials/FeaturesHome";
import Tabs from "../../components/partials/Tabs";
import Newsletter from "../../components/partials/Newsletter";
import News from "../../components/partials/News";
import Target from "../../components/partials/Target";
import HeroFeatures from "../../components/partials/HeroFeatures";

const Home = () => {

    return (
        <>
            {/*<div className="relative max-w-6xl mx-auto h-0 pointer-events-none" aria-hidden="true">*/}
            {/*    <PageIllustration/>*/}
            {/*</div>*/}

            {/*  Page sections */}
            <HeroHome/>
            <Process/>
            {/*<FeaturesHome />*/}
            {/*<Tabs />*/}
            {/*<Target />*/}
            {/*<News />*/}
            <Newsletter />
        </>
    );
}

export default Home;