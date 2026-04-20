import react, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10 text-white">

      <div className="max-w-10xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-medium tracking-wide">
          LiveChat
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a onClick={() => {
            document.getElementById("features")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
            className="hover:text-white transition"
          >
            Features</a>
          <a href="/invite" className="hover:text-white transition">Invitation</a>
          <a href="/signin" className="hover:text-white transition">Sign In</a>
          <a href="/signup" className="px-3 py-1 rounded-md bg-white/20 hover:bg-white/30 transition text-white">
            Sign Up
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white/80"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-3 text-sm bg-black/80 backdrop-blur-md border-t border-white/10">

          <a href="/feature" className="block w-full text-left text-white/80 hover:text-white">
            Features
          </a>

          <a href="/invite" className="block w-full text-left text-white/80 hover:text-white">
            Invitation
          </a>

          <a href="/signin" className="block w-full text-left text-white/80 hover:text-white">
            Sign In
          </a>

          <a href="/signup" className="w-full py-2 rounded-md bg-white/20 hover:bg-white/30 transition text-white">
            Sign Up
          </a>

        </div>
      )}
    </nav>
  );
};

export default Navbar;