"use client";
import React, { useState } from "react";
import ContactField from "./ContactField";

const ContactForm = () => {
  const [formData] = useState({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="cardBackground w-full rounded-xl p-8 md:p-10 shadow-2xl shadow-neutral-900/50">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">
        Get Your Cybersecurity or Compliance Quote Now
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactField id="fullName" placeholder="Full Name*" />
          <ContactField id="companyName" placeholder="Company Name*" />
        </div>

        {/* Row 2 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactField id="email" placeholder="Email Address*" type="email" />
          <ContactField id="telNo" placeholder="Phone Number*" type="tel" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white text-sm font-medium">Required Service*</label>
          <div className="relative">
            <select
              id="requiredService"
              className="w-full bg-neutral-900 text-gray-400 border border-neutral-800 rounded-md px-4 py-3 appearance-none focus:outline-none focus:border-red-600"
              required
            >
              <option value="">Select a service</option>
              <option value="pentesting">Penetration Testing</option>
              <option value="audit">Security Audit</option>
              <option value="compliance">Compliance</option>
              <option value="consulting">Consulting</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <textarea
          id="details"
          placeholder="Security needs, scoping details, etc*"
          rows={5}
          className="w-full bg-neutral-900 text-white border border-neutral-800 
                     focus:border-red-600 focus:outline-none rounded-md px-4 py-3 
                     text-base placeholder-neutral-500 transition-colors duration-200 
                     resize-none"
          required
        ></textarea>

        <button
          type="submit"
          className="buttonstyles py-2 px-4 
                     rounded-md transition-colors duration-200 shadow-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
