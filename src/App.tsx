import React, {useEffect} from 'react';
import Layout from "./components/layout/Layout";
import AppRoutes from "./AppRoutes";
import {useLocation} from "react-router-dom";

import AOS from 'aos';
import 'aos/dist/aos.css';

const App = () => {
    const location = useLocation();

    useEffect(() => {
        AOS.init({
            once: true,
            disable: 'phone',
            duration: 600,
            easing: 'ease-out-sine',
        });
        AOS.refresh();
    },[]);

    useEffect(() => {
        // @ts-ignore
        document.querySelector('html').style.scrollBehavior = 'auto'
        window.scroll({ top: 0 })
        // @ts-ignore
        document.querySelector('html').style.scrollBehavior = ''
    }, [location.pathname]); // triggered on route change
  
    return (
      <Layout>
        <AppRoutes />
      </Layout>
  );
}

export default App;
