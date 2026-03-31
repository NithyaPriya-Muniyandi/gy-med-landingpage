import React, { useState, useRef } from "react";

const Form = () => {
  const [showMembers, setShowMembers] = useState(false);

  // Member 1 states
  const [member1File, setMember1File] = useState(null);
  const [member1FileName, setMember1FileName] = useState("Upload Photo");
  const fileInputRef1 = useRef(null);

  // Member 2 states
  const [member2File, setMember2File] = useState(null);
  const [member2FileName, setMember2FileName] = useState("Upload Photo");
  const fileInputRef2 = useRef(null);

  const handleClick1 = () => fileInputRef1.current.click();
  const handleClick2 = () => fileInputRef2.current.click();

  const handleMember1FileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setMember1FileName(file.name);
      setMember1File(file);
    } else {
      setMember1FileName("Upload Photo");
      alert("Please upload a valid image");
    }
  };

  const handleMember2FileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setMember2FileName(file.name);
      setMember2File(file);
    } else {
      setMember2FileName("Upload Photo");
      alert("Please upload a valid image");
    }
  };

  return (
    <section className="bg-gradient-to-b from-[#F4F8FC] to-white py-10 md:py-16">
      <form id="apply-form">
        <div className="max-w-6xl mx-auto px-4">
          <div className="overflow-hidden rounded-[28px] border border-[#D9E2EC] bg-white shadow-[0_10px_40px_rgba(15,76,129,0.08)]">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0D0E3A] to-[#202162] px-6 md:px-10 py-8">
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                Quiz Registration Form
              </h2>
              <p className="text-white/90 text-sm md:text-base mt-3 max-w-3xl">
                Each participating school must register one team of two pupils.
                Please complete all required details carefully.
              </p>
            </div>

            <div className="p-6 md:p-10">
              <div className="space-y-8">

                {/* School Details */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 md:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-bold">1</div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-[#0F172A]">School Details</h3>
                      <p className="text-sm text-[#64748B]">Enter your school’s official information</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" placeholder="School Name *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <input type="text" placeholder="Province *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <input type="text" placeholder="District *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <input type="tel" placeholder="School Contact Number *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <textarea rows="3" placeholder="Physical Address *" className="md:col-span-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none"></textarea>
                    <input type="email" placeholder="School Email Address *" className="md:col-span-2 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                  </div>
                </div>

                {/* School Representative */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 md:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-bold">2</div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-[#0F172A]">School Representative</h3>
                      <p className="text-sm text-[#64748B]">Teacher / Coordinator details</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" placeholder="Full Name *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <select className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none">
                      <option>Select position</option>
                      <option>Teacher</option>
                      <option>Head of Department</option>
                      <option>School Administrator</option>
                    </select>
                    <input type="tel" placeholder="Contact Number *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                    <input type="email" placeholder="Email Address *" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm outline-none" />
                  </div>
                </div>

                {/* Add Team Members Button */}
                {!showMembers && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowMembers(true)}
                      className="rounded-xl bg-[#2563EB] px-6 py-3 text-sm md:text-base font-semibold text-white shadow-md transition hover:bg-[#1D4ED8]"
                    >
                      Add Team Members
                    </button>
                  </div>
                )}

                {/* Team Members Section - Both appear together */}
                {showMembers && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Team Member 1 */}
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 md:p-6 shadow-sm">
                      <h3 className="text-lg md:text-xl font-bold text-[#0F172A] mb-1">Team Member 1</h3>
                      <p className="text-sm text-[#64748B] mb-5">First participant details</p>

                      <div className="space-y-4">
                        <input type="text" placeholder="Full Name *" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />
                        <select className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none">
                          <option>Select gender</option>
                          <option>Male</option>
                          <option>Female</option>
                        </select>
                        <select className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none">
                          <option>Select grade</option>
                          <option>11</option>
                          <option>12</option>
                        </select>
                        <input type="text" placeholder="NRC / School ID Number *" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />
                        <input type="date" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />

                        {/* Photo Upload - Member 1 */}
                        <div
                          onClick={handleClick1}
                          className="w-full cursor-pointer rounded-xl border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 py-3 text-sm text-gray-600 flex items-center justify-between hover:bg-[#F1F5F9]"
                        >
                          <span>
                            {member1FileName === "Upload Photo" ? "📷 Upload Photo" : member1FileName}
                          </span>
                          <span className="text-xs text-gray-400">Browse</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef1}
                          onChange={handleMember1FileChange}
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Team Member 2 */}
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 md:p-6 shadow-sm">
                      <h3 className="text-lg md:text-xl font-bold text-[#0F172A] mb-1">Team Member 2</h3>
                      <p className="text-sm text-[#64748B] mb-5">Second participant details</p>

                      <div className="space-y-4">
                        <input type="text" placeholder="Full Name *" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />
                        <select className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none">
                          <option>Select gender</option>
                          <option>Male</option>
                          <option>Female</option>
                        </select>
                        <select className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none">
                          <option>Select grade</option>
                          <option>11</option>
                          <option>12</option>
                        </select>
                        <input type="text" placeholder="NRC / School ID Number *" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />
                        <input type="date" className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm outline-none" />

                        {/* Photo Upload - Member 2 */}
                        <div
                          onClick={handleClick2}
                          className="w-full cursor-pointer rounded-xl border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 py-3 text-sm text-gray-600 flex items-center justify-between hover:bg-[#F1F5F9]"
                        >
                          <span>
                            {member2FileName === "Upload Photo" ? "📷 Upload Photo" : member2FileName}
                          </span>
                          <span className="text-xs text-gray-400">Browse</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef2}
                          onChange={handleMember2FileChange}
                          className="hidden"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer */}
                <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <p className="text-sm text-[#1E3A8A] leading-6">
                    Please ensure all information is accurate before submitting the form.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-8 py-3 text-sm md:text-base font-semibold text-white shadow-md transition hover:bg-[#1D4ED8]"
                  >
                    Submit Registration
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
};

export default Form;