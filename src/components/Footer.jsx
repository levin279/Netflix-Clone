import React from 'react';

const Footer = () => {
  return (
    <footer className="text-gray-500 max-w-4xl mx-auto py-10 px-4 mt-8">
      <p className="mb-6 hover:underline cursor-pointer">Questions? Contact us.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-6">
        <ul className="space-y-3">
          <li className="hover:underline cursor-pointer">FAQ</li>
          <li className="hover:underline cursor-pointer">Investor Relations</li>
          <li className="hover:underline cursor-pointer">Ways to Watch</li>
          <li className="hover:underline cursor-pointer">Corporate Information</li>
          <li className="hover:underline cursor-pointer">Netflix Originals</li>
        </ul>
        <ul className="space-y-3">
          <li className="hover:underline cursor-pointer">Help Center</li>
          <li className="hover:underline cursor-pointer">Jobs</li>
          <li className="hover:underline cursor-pointer">Terms of Use</li>
          <li className="hover:underline cursor-pointer">Contact Us</li>
        </ul>
        <ul className="space-y-3">
          <li className="hover:underline cursor-pointer">Account</li>
          <li className="hover:underline cursor-pointer">Redeem Gift Cards</li>
          <li className="hover:underline cursor-pointer">Privacy</li>
          <li className="hover:underline cursor-pointer">Speed Test</li>
        </ul>
        <ul className="space-y-3">
          <li className="hover:underline cursor-pointer">Media Center</li>
          <li className="hover:underline cursor-pointer">Buy Gift Cards</li>
          <li className="hover:underline cursor-pointer">Cookie Preferences</li>
          <li className="hover:underline cursor-pointer">Legal Notices</li>
        </ul>
      </div>
      
      <p className="text-xs">StreamPulse © {new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
