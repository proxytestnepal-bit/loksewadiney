import React from 'react';
import { Mail, MapPin, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-blue-600 px-8 py-12 text-center">
            <h1 className="text-3xl font-extrabold text-white">Get in Touch</h1>
            <p className="mt-4 text-blue-100 text-lg">
              Have questions about our educational automation software? We're here to help.
            </p>
          </div>
          
          <div className="px-8 py-12">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium text-slate-900">Business Inquiries</h3>
                  <p className="mt-2 text-slate-600">
                    For educators and institutions looking to integrate LoksewaDiney.
                  </p>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-medium text-slate-900">Email Us</p>
                    <a href="mailto:loksewadinedeshbikasgarney@gmail.com" className="text-blue-600 hover:text-blue-700 break-all">
                      loksewadinedeshbikasgarney@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Website</p>
                    <p className="text-slate-600">www.loksewadiney.com</p>
                  </div>
                </div>

                 <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Headquarters</p>
                    <p className="text-slate-600">Kathmandu, Nepal</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">About LoksewaDiney</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  LoksewaDiney is a premier educational automation software provider. We specialize in creating tools that bridge the gap between social media engagement and effective learning for public service examinees.
                </p>
                <p className="text-sm text-slate-500 italic">
                  Note: We are a software platform provider, not a tuition center.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;