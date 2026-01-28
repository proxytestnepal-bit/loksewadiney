import React from 'react';
import { PenTool, Share2, MessageSquare, Bot } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: 'Educators Submit Questions',
      description: 'You upload your GK and IQ questions to the LoksewaDiney dashboard. Define the correct answers and explanations.',
      icon: PenTool,
    },
    {
      id: 2,
      title: 'Platform Publishes Content',
      description: 'Our system automatically schedules and posts your questions to your connected Facebook Pages and Groups at optimal times.',
      icon: Share2,
    },
    {
      id: 3,
      title: 'Users Engage & Comment',
      description: 'Students see the post on their feed and comment their answers directly on the Facebook post.',
      icon: MessageSquare,
    },
    {
      id: 4,
      title: 'Automated Feedback via Messenger',
      description: 'The system detects the comment, evaluates the answer, and sends a private message with the result and detailed explanation.',
      icon: Bot,
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">How LoksewaDiney Works</h1>
          <p className="mt-4 text-xl text-slate-600">A simple 4-step automation flow for effortless education.</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="relative flex flex-col items-center text-center">
                <div className="bg-white p-4 rounded-full border-4 border-blue-50 shadow-xl mb-6 flex items-center justify-center w-24 h-24">
                  <step.icon className="h-10 w-10 text-blue-600" />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm w-full h-full flex flex-col border border-slate-100 hover:border-blue-200 transition-colors">
                  <div className="flex items-center justify-center mb-4">
                    <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Step {step.id}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-blue-700 rounded-2xl shadow-xl overflow-hidden">
          <div className="px-6 py-12 md:p-12 text-center md:text-left md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to automate your teaching?</h3>
              <p className="text-blue-100">Join the platform streamlining education for thousands of students.</p>
            </div>
            <div className="mt-8 md:mt-0">
              <a 
                href="https://m.me/103517251052640"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-blue-700 hover:bg-blue-50 font-bold py-3 px-8 rounded-lg transition-colors shadow-sm"
              >
                Get Started Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;