import { useSelector } from 'react-redux';

export default function Header() {
  const { user, loading } = useSelector((s) => s.dashboard);

  return (
    <header className="h-16 lg:h-20 bg-[#0f172a]/90 backdrop-blur-md border-b border-white/10 px-4 lg:px-8 flex items-center justify-between flex-shrink-0 mt-16 lg:mt-0">
      <div className="flex-1 min-w-0">
        <h2 className="text-lg lg:text-xl font-semibold truncate">
          Hello, {loading.user ? '...' : user.name} 👋
        </h2>
        <p className="text-xs text-gray-400 hidden sm:block">
          Let's crush today's challenges
        </p>
      </div>

      <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
        <div className="bg-emerald-500/10 text-emerald-300 px-3 lg:px-4 py-1.5 rounded-xl flex items-center gap-2 text-sm font-semibold">
          🏆 <span className="hidden sm:inline">XP</span> {user.points.toLocaleString()}
        </div>
        <img
          src={user.avatar || 'https://i.pravatar.cc/150?u=64'}
          alt="avatar"
          className="w-9 h-9 lg:w-10 lg:h-10 rounded-2xl ring-2 ring-emerald-500 object-cover"
        />
      </div>
    </header>
  );
}