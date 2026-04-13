import { useSelector } from 'react-redux';
import { Trophy } from 'lucide-react';

const medals = ['🥇', '🥈', '🥉'];

export default function Leaderboard() {
  const { leaderboard, loading, error } = useSelector((s) => s.dashboard);

  return (
    <div className="bg-[#0f172a] rounded-3xl p-6 border border-white/10">
      <div className="flex items-center gap-2 mb-6">
        <Trophy size={18} className="text-yellow-400" />
        <h3 className="text-base font-semibold">Leaderboard</h3>
      </div>

      {loading.leaderboard && (
        <div className="flex items-center justify-center py-8 text-gray-500 text-sm gap-2">
          <span className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
          Loading...
        </div>
      )}

      {error.leaderboard && (
        <div className="text-red-400 text-xs p-3 bg-red-500/10 rounded-xl">
          ⚠ {error.leaderboard}
        </div>
      )}

      <div className="space-y-2">
        {leaderboard.map((user, idx) => (
          <div
            key={user.id}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              idx === 0
                ? 'bg-yellow-500/10 border border-yellow-500/20'
                : 'hover:bg-white/5'
            }`}
          >
            <div className="w-7 text-center text-sm">
              {medals[idx] ?? `#${user.rank}`}
            </div>
            <img
              src={user.avatar}
              className="w-8 h-8 rounded-lg object-cover"
              alt={user.name}
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{user.name}</div>
            </div>
            <div className="text-xs font-mono text-emerald-400 font-semibold flex-shrink-0">
              {user.score.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}