import React from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from 'react-icons/fa';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className='bg-black/70 text-white w-full px-4 md:px-20 py-12'>
      <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
        {/* Logo + Text */}
        <div>
          <img src='/nav-logo/nav-logo.png' alt='logo' className='w-44 mb-4' />

          <p className='text-gray-300 leading-6 text-lg'>
            Bringing your vision to life with elegance and creativity. From
            intimate gatherings to grand weddings, we make every event magical.
          </p>

          <div className='mt-6'>
            <h3 className='font-semibold text-lg mb-3'>Follow Us</h3>
            <div className='flex gap-4 text-2xl'>
              <FaFacebookF className='cursor-pointer' />
              <FaInstagram className='cursor-pointer' />
              <FaTwitter className='cursor-pointer' />
              <FaLinkedinIn className='cursor-pointer' />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className='font-bold text-xl mb-4'>Quick Links</h3>
          <ul className='space-y-3 text-gray-300 text-lg'>
            <li>
              <Link to='/' className='hover:text-white'>
                Home
              </Link>
            </li>
            <li>
              <Link to='about' className='hover:text-white'>
                About Us
              </Link>
            </li>
            <li>
              <Link to='/gallery' className='hover:text-white'>
                Gallery
              </Link>
            </li>
            <li>
              <Link to='/get-quote' className='hover:text-white'>
                Get Quotes
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className='font-bold text-xl mb-4'>Our Services</h3>
          <ul className='space-y-6 text-lg text-gray-300'>
            <li>
              <Link to='/birthday-decoration'>Birthday Decoration</Link>
            </li>
            <li>
              <Link to='/anniversary-decoration'>Anniversary Decoration</Link>
            </li>
            <li>
              <Link to='/baby-shower-decoration'>Baby Shower Decoration</Link>
            </li>
            <li>
              <Link to='/mehendi-decoration'>Mehendi Decoration</Link>
            </li>
            <li>
              <Link to='/haldi-decoration'>Haldi Decoration</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className='font-bold text-xl mb-4'>Get In Touch</h3>

          <div className='flex items-center gap-3 mb-3'>
            <Phone />
            <p className='text-gray-300 text-lg'>+91 8890586054</p>
          </div>

          <div className='flex items-center text-lg gap-3 mb-3 break-all'>
            <Mail />
            <p className='text-gray-300 text-lg'>
              enquiry@oneclickdecoration.com
            </p>
          </div>

          <div className='flex items-start gap-3'>
            <MapPin />
            <p className='text-gray-300 leading-6 text-lg'>
              Old Shiv Mandir , Sector 49, Noida
              <br />
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
          <div className='flex gap-4'>
            <Link to='#' className='hover:text-white'>
              Privacy Policy
            </Link>
            <span>|</span>
            <Link to='#' className='hover:text-white'>
              Terms & Conditions
            </Link>
            <span>|</span>
            <Link to='#' className='hover:text-white'>
              Cancellation
            </Link>
          </div>

          <p>© 2025 One Click Decoration all Rights Reserved</p>

          <p>Designed by Webralecon India Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  );
}
