import { Route, Routes } from 'react-router-dom';
import React from "react";
import Home from "./pages/home/Home";
import Features from "./pages/features/Features";
import About from "./pages/about/About";
import Resources from "./pages/resources/Resources";
import Contact from "./pages/contact/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/about" element={<About />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/contact" element={<Contact />} />
      {/*<Route path="/counter" element={<Counter />} />*/}
      {/*<Route path="/fetch-data" element={<FetchData />} />*/}
      {/*<Route path="/account" element={<Account />}>*/}
      {/*  <Route path="register" element={<Register />} />*/}
      {/*  <Rodauute path="login" element={<Login />} />*/}
      {/*  <Route path="confirmEmail" element={<ConfirmEmail />} />*/}
      {/*</Route>*/}
    </Routes>
  );
};

export default AppRoutes;
