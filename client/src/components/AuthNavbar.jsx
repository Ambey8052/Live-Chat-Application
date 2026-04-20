import { FiLogOut, FiUser } from 'react-icons/fi';


function AuthNavbar({ user, onLogout }) {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/10 text-white">
      
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* LEFT → Username */}
        <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 border border-white/10 text-sm">
          <FiUser className="text-white/80" />
          <span className="font-medium text-white">
            {user?.name || 'User'}
          </span>
        </div>

        {/* RIGHT → Profile + Logout */}
        <div className="flex items-center gap-3 text-sm">
            <div className="text-white/70 hidden sm:block">
            <a href="/invite" className="hover:text-white">
              Invite
            </a>
          </div>
          <div className="text-white/70 hidden sm:block">
            Profile
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 border border-white/10 text-white/80 hover:text-white hover:bg-white/15 transition"
          >
            <FiLogOut />
            <span className="hidden sm:inline">Logout</span>
          </button>
         
        </div>

      </div>
    </nav>
  );
}

export default AuthNavbar;