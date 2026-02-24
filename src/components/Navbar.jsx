import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';
import { IoMdClose } from 'react-icons/io';
import Marquee from './Marquee';

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // ⭐ NEW

  // ⭐ SCROLL LOGIC
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappMessage = encodeURIComponent('I am interested in your service');
  const whatsappLink = `https://wa.me/918890586054?text=${whatsappMessage}`;

  const menu = [
    { label: 'Birthday Decoration', link: '/birthday-decoration' },
    { label: 'Anniversary Decoration', link: '/anniversary-decoration' },
    { label: 'Baby Shower Decoration', link: '/baby-shower-decoration' },
    { label: 'Haldi Decoration', link: '/haldi-decoration' },
    { label: 'Mehendi Decoration', link: '/mehendi-decoration' },
  ];

  return (
    <header
      className={`w-full font-mono bg-white fixed top-0 left-0 z-50 shadow transition-all duration-300
      ${isScrolled ? 'py-2' : 'py-2'}`} // ⭐ SHRINK NAV HEIGHT
    >
      <Marquee />

      <div className='max-w-8xl mx-auto flex items-center justify-between px-4 lg:px-20 transition-all duration-300'>
        {/* ⭐ LOGO SECTION */}
        <div className='flex flex-col gap-2 transition-all duration-300'>
          <img
            src='/nav-logo/nav-logo.png'
            alt='Logo'
            className={`object-contain transition-all duration-300
              ${isScrolled ? 'h-20' : 'h-30'}`}
          />
          {/* <p
            className={`text-pink-400 font-bold transition-all duration-300
            ${isScrolled ? 'text-xl' : 'text-2xl'}`} // ⭐ SHRINK NUMBER
          >
            +91-8890586054
          </p> */}
        </div>

        {/* Desktop Menu */}
        <nav className='hidden md:flex items-center gap-8 font-medium text-gray-800'>
          <Link to='/' className='hover:text-pink-600 text-2xl transition'>
            Home
          </Link>
          <Link to='/about' className='hover:text-pink-600 text-2xl transition'>
            About
          </Link>

          {/* Dropdown */}
          <div
            className='relative cursor-pointer'
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}
          >
            <div className='flex items-center gap-1 text-2xl hover:text-pink-600 transition'>
              Decorations <IoIosArrowDown />
            </div>

            {dropdown && (
              <ul className='absolute bg-white shadow-lg rounded-md w-70 py-2'>
                {menu.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={item.link}
                      className='block px-4 py-2 text-xl hover:bg-pink-100'
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            to='/gallery'
            className='hover:text-pink-600 text-2xl transition'
          >
            Gallery
          </Link>
          <Link
            to='/testimonials'
            className='hover:text-pink-600 text-2xl transition'
          >
            Testimonials
          </Link>
          <Link
            to='/get-quote'
            className='hover:text-pink-600 text-2xl transition'
          >
            Get-Quote
          </Link>
        </nav>

        {/* Desktop WhatsApp Button */}
        <a
          href={whatsappLink}
          target='_blank'
          rel='noopener noreferrer'
          className='hidden md:flex items-center gap-2 bg-pink-500 text-white px-5 py-2 rounded-full text-lg font-semibold shadow hover:bg-pink-600 transition'
        >
          <FaWhatsapp /> Instant Reply
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className='md:hidden focus:outline-none text-3xl'
        >
          {mobileMenu ? (
            <IoMdClose /> // ❌ CROSS BUTTON
          ) : (
            <div className='flex flex-col gap-1'>
              <span className='w-7 h-1 bg-black rounded'></span>
              <span className='w-7 h-1 bg-black rounded'></span>
              <span className='w-7 h-1 bg-black rounded'></span>
            </div>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div
          className='md:hidden bg-pink-100 w-full shadow px-4 py-4 space-y-4 text-gray-800 text-lg font-medium 
          max-h-[60vh] overflow-y-scroll'
        >
          <Link to='/' onClick={() => setMobileMenu(false)} className='block'>
            Home
          </Link>

          <Link
            to='/about'
            onClick={() => setMobileMenu(false)}
            className='block'
          >
            About
          </Link>

          {/* Mobile Dropdown */}
          <div>
            <div
              className='flex items-center justify-between cursor-pointer'
              onClick={() => setDropdown(!dropdown)}
            >
              Decorations <IoIosArrowDown />
            </div>

            {dropdown && (
              <div className='ml-4 mt-2 space-y-2'>
                {menu.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    onClick={() => setMobileMenu(false)}
                    className='block text-md'
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to='/gallery'
            onClick={() => setMobileMenu(false)}
            className='block'
          >
            Gallery
          </Link>

          <Link
            to='/testimonials'
            onClick={() => setMobileMenu(false)}
            className='block'
          >
            Testimonials
          </Link>
          <Link
            to='/get-quote'
            onClick={() => setMobileMenu(false)}
            className='block'
          >
            Get-Quote
          </Link>

          {/* Mobile WhatsApp Button */}
          <a
            href={whatsappLink}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-2 bg-pink-500 text-white px-5 py-2 rounded-full text-lg font-semibold shadow w-max'
          >
            <FaWhatsapp /> Instant Reply
          </a>
        </div>
      )}
    </header>
  );
}
