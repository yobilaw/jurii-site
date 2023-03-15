import React from 'react';
import FooterLayout from "./Footer";
import NavbarLayout from "./NavbarLayout";
import Header from "./Header";

const Layout = (props: any) => {
    return (
        <div className="flex flex-col min-h-screen overflow-hidden">
            <Header />
            <main className="grow">
                {props.children}
            </main>
            <FooterLayout />
        </div>
    );
}

export default Layout;
