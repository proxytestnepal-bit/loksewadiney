import React from 'react';
import { Users, Presentation, Library } from 'lucide-react';

const WhoUsesIt: React.FC = () => {
  const users = [
    {
      title: 'Exam Preparation Pages',
      description: 'Facebook pages dedicated to Public Service Commission (Loksewa) preparation. These pages use our software to keep their audience engaged daily without manual posting.',
      icon: Library,
    },
    {
      title: 'Educators & Content Creators',
      description: 'Individual teachers who want to build a personal brand and community. LoksewaDiney allows them to scale their reach without hiring support staff.',
      icon: Presentation,
    },
    {
      title: 'Learning Communities',
      description: 'Groups focused on General Knowledge (GK) and IQ improvement. Community managers use our tools to foster active participation and competitive learning.',
      icon: Users,
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Who Uses LoksewaDiney?</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
            Our platform is trusted by those who are serious about delivering quality education at scale on social media.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {users.map((user, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                <user.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{user.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {user.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhoUsesIt;