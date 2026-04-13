import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelectedProject, submitNote, clearNoteError } from '../store/dashboardSlice';
import { X, FileText, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const statusStyles = {
  Completed:     'bg-emerald-500/20 text-emerald-300',
  'In Progress': 'bg-amber-500/20   text-amber-300',
  Pending:       'bg-slate-500/20   text-slate-300',
};

export default function EditorPanel() {
  const dispatch = useDispatch();
  const { selectedProject, notes, loading, error } = useSelector((s) => s.dashboard);

  const [noteText,   setNoteText]   = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Clear textarea & messages when project changes
  useEffect(() => {
    setNoteText('');
    setSuccessMsg('');
    dispatch(clearNoteError());
  }, [selectedProject?.id, dispatch]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') dispatch(clearSelectedProject()); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dispatch]);

  const handleSubmit = useCallback(async () => {
    if (!noteText.trim()) return;

    const result = await dispatch(
      submitNote({
        projectId: selectedProject.id,
        text:      noteText.trim(),
        timestamp: new Date().toISOString(),
      })
    );

    if (submitNote.fulfilled.match(result)) {
      setNoteText('');
      setSuccessMsg('Note submitted successfully!');
      setTimeout(() => setSuccessMsg(''), 3500);
    }
  }, [noteText, selectedProject, dispatch]);

  // Notes for the current project only
  const projectNotes = notes.filter((n) => n.projectId === selectedProject?.id);

  return (
    <AnimatePresence>
      {selectedProject && (
        // ── Overlay ──────────────────────────────────────────────────────────
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) dispatch(clearSelectedProject()); }}
        >
          {/* ── Modal ───────────────────────────────────────────────────────── */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="w-full max-w-lg bg-[#0f172a] border border-emerald-500/30 rounded-3xl p-7 shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-emerald-500/15 rounded-xl flex items-center justify-center">
                  <FileText size={17} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold leading-tight">Project Notes</h3>
                  <p className="text-emerald-400 text-xs mt-0.5">{selectedProject.title}</p>
                </div>
              </div>
              <button
                onClick={() => dispatch(clearSelectedProject())}
                className="text-gray-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Project detail card */}
            <div className="bg-black/30 rounded-2xl p-4 mb-5 space-y-2.5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Status</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusStyles[selectedProject.status] || ''}`}>
                  {selectedProject.status}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">XP Reward</span>
                <span className="font-mono font-bold text-emerald-400">+{selectedProject.xp} XP</span>
              </div>
              <div className="flex justify-between items-start text-sm gap-4">
                <span className="text-gray-400 flex-shrink-0">Description</span>
                <span className="text-xs text-right leading-relaxed text-gray-300">
                  {selectedProject.description}
                </span>
              </div>
            </div>

            {/* Textarea */}
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write your notes or submission here..."
              rows={4}
              className="w-full bg-black/40 border border-white/10 focus:border-emerald-500 rounded-2xl p-4 text-sm text-white placeholder-gray-600 resize-none outline-none transition-colors"
            />

            {/* Error */}
            {error.submitNote && (
              <div className="mt-3 flex items-center gap-2 text-red-400 text-xs bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-2.5">
                <AlertCircle size={14} />
                {error.submitNote}
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={loading.submitNote || !noteText.trim()}
              className="mt-4 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-2.5 rounded-xl text-black font-bold text-sm transition-all"
            >
              {loading.submitNote
                ? <><Loader2 size={14} className="animate-spin" /> Submitting...</>
                : 'Submit Note'
              }
            </button>

            {/* Success */}
            <AnimatePresence>
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 flex items-center gap-2 text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-2.5"
                >
                  <CheckCircle2 size={14} /> {successMsg}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Previous notes */}
            {projectNotes.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <h4 className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                  Previous Notes ({projectNotes.length})
                </h4>
                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {[...projectNotes].reverse().map((note) => (
                    <div key={note.id} className="bg-black/25 border-l-2 border-emerald-500/40 rounded-r-xl px-4 py-2.5">
                      <p className="text-xs text-gray-300 leading-relaxed">{note.text}</p>
                      <p className="text-[10px] text-gray-600 mt-1 font-mono">
                        {new Date(note.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}