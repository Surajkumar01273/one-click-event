import React, { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendToWhatsApp = () => {
    const { name, email, phone, message } = form;

    const text = `New Contact Request:
    
Full Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}`;

    const url = `https://wa.me/8890586054?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');
  };

  return (
    <div className='w-full flex flex-col md:flex-row items-center justify-center px-4 md:px-14 py-10'>
      {/* LEFT IMAGE */}
      <div className='w-full md:w-1/2 flex justify-center mb-8 md:mb-0'>
        <img
          src='/home-img/contact.jpg'
          alt='Contact Support'
          className='w-full max-w-lg object-contain'
        />
      </div>

      {/* RIGHT FORM */}
      <div className='w-full md:w-1/2'>
        <h1 className='text-4xl font-bold text-pink-500 mb-2'>Contact Us</h1>
        <p className='text-gray-600 text-lg mb-8'>
          Planning an event? Let's make it unforgettable together!
        </p>

        {/* FORM */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div>
            <label className='font-semibold'>Full Name</label>
            <input
              type='text'
              name='name'
              className='w-full border rounded-lg px-4 py-3 mt-1'
              placeholder='Name...'
              onChange={handleChange}
            />
          </div>

          <div>
            <label className='font-semibold'>Email Address</label>
            <input
              type='email'
              name='email'
              className='w-full border rounded-lg px-4 py-3 mt-1'
              placeholder='Email...'
              onChange={handleChange}
            />
          </div>
        </div>

        <div className='mt-5'>
          <label className='font-semibold'>Phone Number</label>
          <input
            type='text'
            name='phone'
            className='w-full border rounded-lg px-4 py-3 mt-1'
            placeholder='Number...'
            onChange={handleChange}
          />
        </div>

        <div className='mt-5'>
          <label className='font-semibold'>Your Message</label>
          <textarea
            name='message'
            className='w-full border rounded-lg px-4 py-3 mt-1 h-32'
            placeholder='Tell us about your upcoming event...'
            onChange={handleChange}
          ></textarea>
        </div>

        <button
          onClick={sendToWhatsApp}
          className='w-full bg-pink-500 text-white py-4 rounded-lg text-lg font-semibold mt-7 hover:bg-pink-600 transition'
        >
          Send Message
        </button>
      </div>
    </div>
  );
}
