import { useDispatch, useSelector } from 'react-redux';
import { setSelectedProject } from '../store/dashboardSlice';
import { motion } from 'framer-motion';

const statusStyles = {
  Completed:   'bg-emerald-500/20 text-emerald-300',
  'In Progress': 'bg-amber-500/20   text-amber-300',
  Pending:     'bg-slate-500/20   text-slate-300',
};

export default function ProjectList() {
  const dispatch = useDispatch();
  const { projects, loading, error, selectedProject } = useSelector((s) => s.dashboard);

  if (loading.projects) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-500 text-sm gap-2">
        <span className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
        Fetching projects...
      </div>
    );
  }

  if (error.projects) {
    return (
      <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl p-4 text-sm">
        ⚠ {error.projects}
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
        📋 Active Projects
      </h3>

      <div className="space-y-3">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0  }}
            transition={{ delay: index * 0.08 }}
            onClick={() => dispatch(setSelectedProject(project))}
            className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
              selectedProject?.id === project.id
                ? 'border-emerald-500 bg-emerald-900/20'
                : 'border-white/10 hover:border-emerald-500/40 hover:bg-white/[0.02]'
            }`}
          >
            <div className="flex justify-between items-start gap-3">
              <h4 className="font-semibold text-sm">{project.title}</h4>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusStyles[project.status] || ''}`}>
                  {project.status}
                </span>
                {/* Open modal button */}
                <button
                  onClick={(e) => { e.stopPropagation(); dispatch(setSelectedProject(project)); }}
                  className="text-xs px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all opacity-0 group-hover:opacity-100"
                >
                  + Note
                </button>
              </div>
            </div>
            <p className="text-gray-400 mt-2 text-xs leading-relaxed line-clamp-2">
              {project.description}
            </p>
            <div className="mt-3 text-emerald-400 text-xs font-mono font-semibold">
              +{project.xp} XP
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}