import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Building2, User, Mail, MessageSquare } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    gender: 'male',
    inquiry: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // GANTI URL INI DENGAN TEST URL WEBHOOK n8n KAMU
      const webhookUrl = 'http://localhost:5678/webhook/new-b2b-lead'; 
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', gender: 'male', inquiry: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      {/* Main Card */}
      <div className="bg-white max-w-5xl w-full rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row overflow-hidden border border-slate-100">
        
        {/* Left Side - Cute Illustration & Greeting */}
        <div className="md:w-5/12 bg-[#F8FAFC] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-indigo-400"></div>
          
          {/* Menggunakan avatar beruang lucu dari DiceBear sebagai placeholder */}
          <img 
            src="https://api.dicebear.com/7.x/fun-emoji/svg?seed=Bear&backgroundColor=transparent" 
            alt="Cute Bear" 
            className="w-48 h-48 mb-6 drop-shadow-md"
          />
          
          <h2 className="text-3xl font-bold text-slate-800 mb-3">Hi, Welcome!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Ready to upgrade your business? Let's connect and build something amazing together.
          </p>

          <div className="flex gap-4 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1.5 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100"><CheckCircle size={16} className="text-green-500"/> Fast Response</span>
            <span className="flex items-center gap-1.5 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100"><CheckCircle size={16} className="text-blue-500"/> AI Powered</span>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-7/12 p-10 lg:p-14">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800">Business Inquiry</h3>
            <p className="text-slate-500 text-sm mt-1">Fill out the form below and our automated system will process it instantly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-slate-400" />
                  </div>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange}
                    className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder="Michael Smith" />
                </div>
              </div>

              {/* Gender Field */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">Title</label>
                <select name="gender" value={formData.gender} onChange={handleChange}
                  className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none">
                  <option value="male">Mr. (Male)</option>
                  <option value="female">Ms. (Female)</option>
                </select>
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <input required type="email" name="email" value={formData.email} onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  placeholder="msmith@company.com" />
              </div>
            </div>

            {/* Company Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">Company Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Building2 size={18} className="text-slate-400" />
                </div>
                <input required type="text" name="company" value={formData.company} onChange={handleChange}
                  className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                  placeholder="MegaBuild Constructors" />
              </div>
            </div>

            {/* Inquiry Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 ml-1">How can we help you?</label>
              <div className="relative">
                <div className="absolute top-3.5 left-0 pl-4 pointer-events-none">
                  <MessageSquare size={18} className="text-slate-400" />
                </div>
                <textarea required name="inquiry" value={formData.inquiry} onChange={handleChange} rows="4"
                  className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none resize-none"
                  placeholder="Tell us about your project needs..." />
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" disabled={status === 'loading'}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-4 rounded-2xl shadow-[0_4px_14px_0_rgb(37,99,235,0.39)] transition-all flex items-center justify-center gap-2 disabled:opacity-70">
              {status === 'loading' ? (
                <span className="animate-pulse">Sending to Automation...</span>
              ) : (
                <>Send Request <Send size={18} /></>
              )}
            </button>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="p-4 bg-green-50 text-green-700 rounded-2xl flex items-center gap-3 border border-green-100 mt-4">
                <CheckCircle size={20} />
                <span className="text-sm font-medium">Success! Your inquiry has been sent to our automated system.</span>
              </div>
            )}
            
            {status === 'error' && (
              <div className="p-4 bg-red-50 text-red-700 rounded-2xl flex items-center gap-3 border border-red-100 mt-4">
                <AlertCircle size={20} />
                <span className="text-sm font-medium">Oops! Make sure n8n webhook is listening and CORS is allowed.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}