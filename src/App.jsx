import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchUser, fetchProjects, fetchLeaderboard } from './store/dashboardSlice';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProgressSection from './components/ProgressSection';
import ProjectList from './components/ProjectList';
import Leaderboard from './components/Leaderboard';
import EditorPanel from './components/EditorPanel';

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUser());
    dispatch(fetchProjects());
    dispatch(fetchLeaderboard());
  }, [dispatch]);

  return (
    <div className="flex h-screen bg-[#0a0f1a] text-white overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto px-6 py-4 gap-10">
        <div>
        <ProgressSection />
</div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-6 mt-6">
            {/* Left column */}
            <div className="flex flex-col h-[450px] md:h-[350px] overflow-y-scroll">
              
              <ProjectList />
            </div>

            {/* Right column */}
            <div className='mb-20 md:mb-0 mt-10 md:mt-0'>
              <Leaderboard />
            </div>
          </div>
        </main>
      </div>

      {/* Modal – renders on top of everything */}
      <EditorPanel />
    </div>
  );
}