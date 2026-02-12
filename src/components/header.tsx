import { SignOutButton } from "@clerk/clerk-react";
import { LayoutDashboard, LogOut } from "lucide-react";

type HeaderProps = {
  username: string;
};

const Header = ({ username }: HeaderProps) => {
  return (
    <div>
      <nav className="bg-white px-6 py-4 shadow-sm border-b border-slate-200 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md drop-shadow-lg">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="w-6 h-6 text-blue-600" />
          <span className="font-bold text-slate-800 text-lg">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-400 font-bold uppercase">
              Player
            </div>
            <div className="text-sm font-bold text-slate-800">{username}</div>
          </div>
          <button
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Keluar"
          >
            <SignOutButton>
              <LogOut className="w-6 h-6" />
            </SignOutButton>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
