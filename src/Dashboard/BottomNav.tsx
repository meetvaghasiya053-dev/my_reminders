
import { Link, useLocation } from "react-router-dom";

const BottomNav = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-pink-200 via-purple-200 to-yellow-200 backdrop-blur shadow-2xl py-3 flex justify-around items-center border-t-4 border-pink-300 z-50">
      <Link to="/" className={`flex flex-col items-center gap-1 transition-all hover:scale-110 px-4 py-2 rounded-xl ${isActive('/') ? 'text-pink-600 font-bold bg-white/50' : 'text-purple-600'}`}>
        <span className="text-3xl"></span>
        <span className="text-xs font-semibold">Add</span>
      </Link>
      <Link to="/list" className={`flex flex-col items-center gap-1 transition-all hover:scale-110 px-4 py-2 rounded-xl ${isActive('/list') ? 'text-pink-600 font-bold bg-white/50' : 'text-purple-600'}`}>
        <span className="text-3xl"></span>
        <span className="text-xs font-semibold">List</span>
      </Link>
      <Link to="/settings" className={`flex flex-col items-center gap-1 transition-all hover:scale-110 px-4 py-2 rounded-xl ${isActive('/settings') ? 'text-pink-600 font-bold bg-white/50' : 'text-purple-600'}`}>
        <span className="text-3xl"></span>
        <span className="text-xs font-semibold">Settings</span>
      </Link>
      <Link to="/profile" className={`flex flex-col items-center gap-1 transition-all hover:scale-110 px-4 py-2 rounded-xl ${isActive('/profile') ? 'text-pink-600 font-bold bg-white/50' : 'text-purple-600'}`}>
        <span className="text-3xl"></span>
        <span className="text-xs font-semibold">Profile</span>
      </Link>
    </div>
  );
};

export default BottomNav;
