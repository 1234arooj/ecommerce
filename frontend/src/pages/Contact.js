import React, { useState } from 'react';
import { 
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiClock,
  FiSend,
  FiMessageCircle,
  FiCheckCircle
} from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* 📍 HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/4482900/pexels-photo-4482900.jpeg" 
            alt="Contact Us" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Get in <span className="text-pink-300">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl opacity-95 max-w-2xl mx-auto">
            We'd love to hear from you! Reach out with any questions or feedback.
          </p>
        </div>
      </section>

      {/* 📞 CONTACT INFO CARDS */}
      <section className="py-20 bg-gradient-to-b from-pink-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 -mt-32 relative z-20">
            
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center group hover:shadow-2xl transition-all duration-300">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-pink-600 transition-all">
                <FiMapPin className="text-pink-600 text-2xl group-hover:text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Main Street, Gulberg<br/>Lahore, Pakistan</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center group hover:shadow-2xl transition-all duration-300">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-all">
                <FiPhone className="text-purple-600 text-2xl group-hover:text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Call Us</h3>
              <p className="text-gray-600">+92 300 123 4567<br/>+92 42 123 4567</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center group hover:shadow-2xl transition-all duration-300">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 transition-all">
                <FiMail className="text-green-600 text-2xl group-hover:text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Email Us</h3>
              <p className="text-gray-600">info@aroojbrad.com<br/>support@aroojbrad.com</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center group hover:shadow-2xl transition-all duration-300">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-600 transition-all">
                <FiClock className="text-yellow-600 text-2xl group-hover:text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Working Hours</h3>
              <p className="text-gray-600">Mon-Fri: 9am-6pm<br/>Sat: 10am-4pm</p>
            </div>
          </div>
        </div>
      </section>

      {/* 📝 CONTACT FORM & MAP */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold mb-4 text-gray-800">Send us a Message</h2>
              <p className="text-gray-600 mb-8">
                Have questions about our products? Need skincare advice? We're here to help!
              </p>
              
              {submitted && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center">
                  <FiCheckCircle className="text-green-600 text-2xl mr-3" />
                  <p className="text-green-700">
                    Thank you for contacting us! We'll get back to you within 24 hours.
                  </p>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name <span className="text-pink-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Arooj Fatima"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Email <span className="text-pink-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="arooj@example.com"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="+92 300 123 4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject <span className="text-pink-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Product Inquiry, Support, etc."
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message <span className="text-pink-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <FiSend />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
            
            {/* Map & Additional Info */}
            <div>
              <div className="bg-pink-50 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Quick Connect</h3>
                
                <div className="space-y-4">
                  <a 
                    href="https://wa.me/923001234567" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 bg-white p-4 rounded-xl hover:shadow-md transition-all"
                  >
                    <div className="bg-green-100 p-3 rounded-full">
                      <FaWhatsapp className="text-green-600 text-2xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Chat on WhatsApp</p>
                      <p className="font-semibold">+92 300 123 4567</p>
                    </div>
                  </a>
                  
                  <a 
                    href="https://m.me/aroojbrad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-4 bg-white p-4 rounded-xl hover:shadow-md transition-all"
                  >
                    <div className="bg-blue-100 p-3 rounded-full">
                      <FiMessageCircle className="text-blue-600 text-2xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Messenger</p>
                      <p className="font-semibold">@aroojbrad</p>
                    </div>
                  </a>
                </div>
              </div>
              
              {/* Social Media Links */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Follow Us</h3>
                <p className="text-gray-600 mb-6">
                  Stay connected for skincare tips, new product launches, and exclusive offers!
                </p>
                
                <div className="flex space-x-4">
                  <a 
                    href="https://facebook.com/aroojbrad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
                  >
                    <FaFacebook size={20} />
                  </a>
                  <a 
                    href="https://instagram.com/aroojbrad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-pink-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-pink-700 transition-all hover:scale-110"
                  >
                    <FaInstagram size={20} />
                  </a>
                  <a 
                    href="https://twitter.com/aroojbrad" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-400 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-500 transition-all hover:scale-110"
                  >
                    <FaTwitter size={20} />
                  </a>
                  <a 
                    href="https://wa.me/923001234567" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-green-700 transition-all hover:scale-110"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="mt-8 bg-gray-200 rounded-2xl overflow-hidden h-64">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.529786441514!2d74.3456789!3d31.5498765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107b9%3A0x33c5d8c1f3b8c9b!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="Arooj Brand Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ❓ FAQ SECTION */}
      <section className="py-20 bg-gradient-to-b from-white to-pink-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Frequently Asked Questions</h2>
          <p className="text-center text-gray-600 mb-12">
            Quick answers to common questions
          </p>
          
          <div className="space-y-4">
            <details className="bg-white rounded-lg p-6 cursor-pointer">
              <summary className="font-semibold text-lg">How long does shipping take?</summary>
              <p className="mt-4 text-gray-600 pl-4">
                Domestic orders typically arrive within 3-5 business days. International shipping takes 7-14 business days.
              </p>
            </details>
            
            <details className="bg-white rounded-lg p-6 cursor-pointer">
              <summary className="font-semibold text-lg">What is your return policy?</summary>
              <p className="mt-4 text-gray-600 pl-4">
                We offer 30-day hassle-free returns. If you're not satisfied, contact us for a full refund.
              </p>
            </details>
            
            <details className="bg-white rounded-lg p-6 cursor-pointer">
              <summary className="font-semibold text-lg">Are your products cruelty-free?</summary>
              <p className="mt-4 text-gray-600 pl-4">
                Yes! All Arooj Brand products are 100% cruelty-free and never tested on animals.
              </p>
            </details>
            
            <details className="bg-white rounded-lg p-6 cursor-pointer">
              <summary className="font-semibold text-lg">Do you ship internationally?</summary>
              <p className="mt-4 text-gray-600 pl-4">
                Yes, we ship to over 50 countries worldwide. Shipping costs are calculated at checkout.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;