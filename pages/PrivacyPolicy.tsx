import React from 'react';
import { ShieldCheck } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-8">
          <ShieldCheck className="h-10 w-10 text-blue-600" />
          <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        </div>
        
        <div className="prose prose-blue max-w-none text-slate-600">
          <p className="text-lg mb-8">
            At LoksewaDiney, we value your privacy and are committed to protecting your data. This policy outlines what information we collect, how we use it, and how we safeguard it.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Data Collection</h2>
          <p className="mb-4">
            Our platform operates with strict data limitations. We explicitly <strong>do not</strong> collect personal profile information such as names, email addresses, phone numbers, or photos from your Facebook profile unless explicitly provided by you for account registration.
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>
              <strong>Page-Scoped User IDs (PSID):</strong> When you interact with our chatbots via Messenger, we receive a Page-Scoped User ID. This ID is unique to the specific Facebook Page you are interacting with and cannot be used to identify you across other pages or on the open web.
            </li>
            <li>
              <strong>Quiz Progress Data:</strong> We store data related to your interaction with our educational content, such as answers submitted, scores achieved, and topics completed. This allows us to provide personalized feedback and track your learning progress.
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Use of Information</h2>
          <p className="mb-4">
            The data we collect is used strictly for the purpose of delivering automated educational responses.
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>To evaluate your answers to GK and IQ questions.</li>
            <li>To send automated feedback and explanations via Messenger.</li>
            <li>To generate anonymous aggregate statistics for educators (e.g., "50% of students answered Question A correctly").</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Data Sharing & Selling</h2>
          <p className="mb-4 font-semibold text-slate-800">
            We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.
          </p>
          <p className="mb-4">
            Your interaction data stays within the LoksewaDiney ecosystem and is accessible only to the administrators of the specific educational page you are interacting with.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Data Security</h2>
          <p className="mb-8">
            We implement a variety of security measures to maintain the safety of your information. All data is encrypted in transit and at rest.
          </p>

          <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-blue-600 mt-8">
            <p className="text-sm">
              If you have any questions regarding this privacy policy, you may contact us using the information on our Contact page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;