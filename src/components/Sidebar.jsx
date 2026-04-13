import { useDispatch, useSelector } from 'react-redux';
import { setActiveNav } from '../store/dashboardSlice';
import { LogOut, Trophy, Users, FolderOpen, Home, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'projects',  label: 'Projects',  icon: FolderOpen },
  { id: 'tests',     label: 'Tests',     icon: Trophy },
  { id: 'community', label: 'Community', icon: Users },
];

export default function Sidebar() {
  const dispatch = useDispatch();
  const activeNav = useSelector((s) => s.dashboard.activeNav);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0f172a]/95 backdrop-blur-md border-b border-emerald-500/20 z-50 flex items-center px-4 justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-500 rounded-2xl flex items-center justify-center text-xl">
            🚀
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-widest">BACHECAA</h1>
            <p className="text-[10px] text-emerald-400 -mt-1">ALPHA</p>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-white hover:text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-[#0f172a] border-r border-emerald-500/20 flex-col h-screen flex-shrink-0">
        {/* Logo */}
        <div className="px-6 py-8 border-b border-emerald-500/20 flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-500 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
            🚀
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-widest">BACHECAA</h1>
            <p className="text-xs text-emerald-400 tracking-widest">ALPHA</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => dispatch(setActiveNav(id))}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                activeNav === id
                  ? 'bg-emerald-500 text-black'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-emerald-500/20">
          <button
            onClick={() => alert('Logged out!')}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-medium transition-all hover:bg-red-500/20"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0f172a]/95 backdrop-blur-md border-t border-emerald-500/20 z-50">
        <nav className="flex items-center justify-around py-2 px-4">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => dispatch(setActiveNav(id))}
              className={`flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all text-xs ${
                activeNav === id
                  ? 'text-emerald-400'
                  : 'text-gray-400'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Overlay Menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/80 z-[60] pt-16" onClick={() => setIsOpen(false)}>
          <div className="bg-[#0f172a] h-full w-72 ml-auto p-6" onClick={e => e.stopPropagation()}>
            <nav className="space-y-2">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    dispatch(setActiveNav(id));
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-medium transition-all ${
                    activeNav === id
                      ? 'bg-emerald-500 text-black'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={22} />
                  {label}
                </button>
              ))}
            </nav>

            <div className="mt-auto absolute bottom-8 left-6 right-6">
              <button
                onClick={() => alert('Logged out!')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 font-medium"
              >
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}