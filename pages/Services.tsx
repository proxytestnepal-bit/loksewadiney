import React from 'react';
import { Facebook, MessageCircle, CheckSquare, GraduationCap } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Automated Posting',
      description: 'Schedule your entire week of GK and IQ questions in minutes. We handle the publishing to multiple Facebook Pages and Groups simultaneously.',
      icon: Facebook,
    },
    {
      title: 'Comment Evaluation',
      description: 'No need to manually check thousands of comments. Our intelligent system parses user comments to identify correct answers based on your key.',
      icon: CheckSquare,
    },
    {
      title: 'Messenger Automation',
      description: 'Deliver instant value. When a user comments, our bot immediately sends them a private message with their score and further study materials.',
      icon: MessageCircle,
    },
    {
      title: 'Exam Prep Automation',
      description: 'Specialized tools for PSC/Loksewa educators. Organize questions by topic, difficulty, and exam syllabus to create structured learning paths.',
      icon: GraduationCap,
    },
  ];

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase">Our Services</h2>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Software Solutions for Education</h1>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            LoksewaDiney is a comprehensive software platform designed to remove the manual labor from online teaching.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col md:flex-row bg-slate-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-slate-100">
              <div className="md:w-1/3 bg-blue-600 flex items-center justify-center p-8">
                <service.icon className="h-16 w-16 text-white" />
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;