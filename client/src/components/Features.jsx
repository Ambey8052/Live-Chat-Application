import React from "react";
import { FaBolt, FaLock, FaEye, FaComments, FaUserShield } from "react-icons/fa";

const Features = () => {
  return (
    <section id="features" className="w-full bg-black flex justify-center py-16">

      <div className="w-full max-w-6xl px-6">

        {/* Heading */}
        <div className="mb-10 text-white">
          <h1 className="text-xl font-medium text-white/80">
            Features
          </h1>
          <p className="text-sm text-white/60 mt-1">
            Built for simplicity, speed and a distraction-free experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {/* Feature Card */}
          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaComments className="text-blue-200" />
            <h2 className="text-sm font-medium text-white/80">
              Real-time Chat
            </h2>
            <p className="text-xs text-white/60">
              Send and receive messages instantly with zero noticeable delay.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaLock className="text-green-200" />
            <h2 className="text-sm font-medium text-white/80">
              No Data Stored
            </h2>
            <p className="text-xs text-white/60">
              Chats are not saved by default. Your conversations stay temporary and private.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaUserShield className="text-purple-200" />
            <h2 className="text-sm font-medium text-white/80">
              Optional Login
            </h2>
            <p className="text-xs text-white/60">
              Want to store chats? Simply sign in and keep your messages محفوظ (secure).
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaBolt className="text-yellow-200" />
            <h2 className="text-sm font-medium text-white/80">
              Fast Messaging
            </h2>
            <p className="text-xs text-white/60">
              Optimized for quick message sending and instant response handling.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaEye className="text-pink-200" />
            <h2 className="text-sm font-medium text-white/80">
              Eye-Friendly Design
            </h2>
            <p className="text-xs text-white/60">
              Minimal UI with soft colors that feels comfortable even after long usage.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3">
            <FaComments className="text-cyan-200" />
            <h2 className="text-sm font-medium text-white/80">
              Distraction-Free
            </h2>
            <p className="text-xs text-white/60">
              No unnecessary clutter. Just pure conversation, nothing extra.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;