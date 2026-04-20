import react from 'react';
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-black flex  ">

      <div className="w-full max-w-10xl mx-auto px-6 py-8 rounded-t-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">

        {/* Greeting */}
        <div className="mb-6 text-sm text-white/70">
          <p>
            Thanks for being here. Hope you’re enjoying the chat experience.
          </p>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">

          {/* Contact */}
          <div className="space-y-2">
            <h2 className="text-white/80 font-medium">Contact</h2>

            <div className="flex items-center gap-2 text-white/60">
              <FaPhone size={14} />
              <span>+91 7985387237</span>
            </div>

            <div className="flex items-center gap-2 text-white/60">
              <FaEnvelope size={14} />
              <span>karan2313104@akgec.ac.in</span>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-2">
            <h2 className="text-white/80 font-medium">Connect</h2>

            <div className="flex items-center gap-2 text-white/60 hover:text-white transition cursor-pointer">
              <FaGithub size={14} />
             <a hover:scale-105 transition href="https://github.com/Ambey8052" target="_blank">GitHub</a>

            </div>

            <div className="flex items-center gap-2 text-white/60 hover:text-white transition cursor-pointer">
              <FaLinkedin size={14} />
              <a hover:scale-105 transition href="https://www.linkedin.com/in/karan-kumar-17736632a/" target="_blank">LinkedIn</a>

            </div>
          </div>

          {/* Info */}
          <div className="space-y-2">
            <h2 className="text-white/80 font-medium">About</h2>
            <p className="text-white/60 text-xs leading-relaxed">
              LiveChat is a simple real-time messaging platform built for fast,
              seamless conversations. Clean UI, minimal experience, no clutter.
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/50 flex flex-col md:flex-row justify-between items-center gap-2">
          <p>© 2026 LiveChat. All rights reserved.</p>
          <p>Built with focus & curiosity </p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;