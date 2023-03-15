import React, {useState, useRef, useEffect, RefObject} from 'react';
import { Link } from 'react-router-dom';
import Dropdown from "../common/utils/Dropdown";
import {LogoMenu} from "./Logo";

const Header = () => {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    const trigger : RefObject<HTMLButtonElement> = useRef<HTMLButtonElement>(null);
    const mobileNav : RefObject<HTMLElement> = useRef<HTMLElement>(null);

    // close the mobile menu on click outside
    useEffect(() => {
        const clickHandler = ({ target } :any) => {
            if (!mobileNav.current || !trigger.current) return;
            if (!mobileNavOpen || mobileNav.current.contains(target) || trigger.current.contains(target)) return;
            setMobileNavOpen(false);
        };
        document.addEventListener('click', clickHandler);
        return () => document.removeEventListener('click', clickHandler);
    });

    // close the mobile menu if the esc key is pressed
    useEffect(() => {
        const keyHandler = ({ keyCode }:any) => {
            if (!mobileNavOpen || keyCode !== 27) return;
            setMobileNavOpen(false);
        };
        document.addEventListener('keydown', keyHandler);
        return () => document.removeEventListener('keydown', keyHandler);
    });

    return (
        <header className="absolute w-full z-30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-20">

                    {/* Site branding */}
                    <div className="shrink-0 mr-4">
                        {/* Logo */}
                        <Link to="/" className="block text-neutral-content" aria-label="Jurii">
                            <LogoMenu />
                        </Link>
                    </div>

                    {/* Desktop navigation */}
                    <nav className="hidden md:flex ">

                        {/* Desktop menu links */}
                        <ul className="flex justify-end flex-wrap items-center pr-4">
                            <li>
                                <Link to="/features" className="text-neutral-content hover:text-primary px-4 py-2 flex items-center transition duration-150 ease-in-out">
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-neutral-content hover:text-primary px-4 py-2 flex items-center transition duration-150 ease-in-out">About</Link>
                            </li>
                            <li>
                                <Link to="/resources" className="text-neutral-content hover:text-primary px-4 py-2 flex items-center transition duration-150 ease-in-out">Resources</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-neutral-content hover:text-primary px-4 py-2 flex items-center transition duration-150 ease-in-out">Contact</Link>
                            </li>
                            {/*<Dropdown title="Docs & Resources">
                                <li>
                                    <Link to="/contact" className="font-medium text-sm text-neutral hover:text-primary flex py-2 px-4 leading-tight">Documentation</Link>
                                </li>
                                <li>
                                    <Link to="/help" className="font-medium text-sm text-neutral hover:text-primary flex py-2 px-4 leading-tight">Help center</Link>
                                </li>
                                <li>
                                    <Link to="/404" className="font-medium text-sm text-neutral hover:text-primary flex py-2 px-4 leading-tight">404</Link>
                                </li>
                            </Dropdown>*/}
                        </ul>

                        <ul className="flex  justify-end flex-wrap items-center">
                            <li>
                                <Link to="/signin" className="btn btn-outline btn-secondary transition duration-150 ease-in-out">Sign in</Link>
                            </li>
                            <li>
                                <Link to="/signup" className="btn btn-primary ml-3">Sign up</Link>
                            </li>
                        </ul>

                    </nav>

                    {/* Mobile menu */}
                    <div className="md:hidden">

                        {/* Hamburger button */}
                        <button ref={trigger} className={`hamburger ${mobileNavOpen && 'active'}`} aria-controls="mobile-nav" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(!mobileNavOpen)}>
                            <span className="sr-only">Menu</span>
                            <svg className="w-6 h-6 fill-current text-neutral-content hover:text-gray-200 transition duration-150 ease-in-out" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <rect y="4" width="24" height="2" rx="1" />
                                <rect y="11" width="24" height="2" rx="1" />
                                <rect y="18" width="24" height="2" rx="1" />
                            </svg>
                        </button>

                        {/*Mobile navigation */}
                        <nav id="mobile-nav" ref={mobileNav} className="absolute top-full z-20 left-0 w-full px-4 sm:px-6 overflow-hidden transition-all duration-300 ease-in-out" style={mobileNavOpen ? { maxHeight: mobileNav.current?.scrollHeight, opacity: 1 } : { maxHeight: 0, opacity: .8 } }>
                            <ul className="bg-neutral-content px-4 py-2">
                                <li>
                                    <Link to="/features" className="flex text-neutral hover:text-primary py-2">Features</Link>
                                </li>
                                <li>
                                    <Link to="/about" className="flex text-neutral hover:text-primary py-2">About</Link>
                                </li>
                                <li>
                                    <Link to="/resources" className="flex text-neutral hover:text-primary py-2">Resources</Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="flex text-neutral hover:text-primary py-2">Contact</Link>
                                </li>

                                {/*<li className="py-2 my-2 border-t border-b border-gray-700">
                                    <span className="flex text-neutral-content py-2">Support</span>
                                    <ul className="pl-4">
                                        <li>
                                            <Link to="/contact" className="text-sm flex font-medium text-gray-400 hover:text-primary py-2">Contact us</Link>
                                        </li>
                                        <li>
                                            <Link to="/help" className="text-sm flex font-medium text-gray-400 hover:text-primary py-2">Help center</Link>
                                        </li>
                                        <li>
                                            <Link to="/404" className="text-sm flex font-medium text-gray-400 hover:text-primary py-2">404</Link>
                                        </li>
                                    </ul>
                                </li>*/}
                                <li>
                                    <Link to="/signin" className="flex font-medium w-full text-accent hover:text-primary py-3 justify-center">Sign in</Link>
                                </li>
                                <li>
                                    <Link to="/signup" className="btn btn-primary w-full inline-flex items-center justify-center transition duration-150 ease-in-out">Sign up</Link>
                                </li>
                            </ul>
                        </nav>

                    </div>

                </div>
            </div>
        </header>
    );
}

export default Header;