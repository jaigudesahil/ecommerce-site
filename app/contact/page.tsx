// app/contact/page.tsx
'use client';

import { FC, useState } from 'react';
import Navbar from '../../components/Navbar';
import Link from 'next/link';

const ContactPage: FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gray-50 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-200 opacity-30 rounded-l-full transform translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 tracking-tight">Contact Page</h1>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;