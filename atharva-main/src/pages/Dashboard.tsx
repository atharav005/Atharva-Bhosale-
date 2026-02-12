import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, LayoutDashboard, MessageSquare, Settings, LogOut, AlertCircle } from 'lucide-react';
import StatCards from '../components/StatCards';
import WeeklyMileageChart from '../components/WeeklyMileageChart';
import ActivityHeatmap from '../components/ActivityHeatmap';
import RecentActivities from '../components/RecentActivities';
import ChatPanel from '../components/ChatPanel';
import {
  getAccessToken,
  isTokenValid,
  clearTokens,
  getAthlete,
  fetchActivities,
  type StravaActivity
} from '../utils/strava';

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activities, setActivities] = useState<StravaActivity[]>([]);
  const athlete = getAthlete();

  useEffect(() => {
    const checkAuthAndFetchData = async () => {
      // Check if token exists
      const token = getAccessToken();

      if (!token) {
        // No token, redirect to landing
        navigate('/');
        return;
      }

      // Check if token is valid
      if (!isTokenValid()) {
        // Token expired, clear and redirect
        clearTokens();
        navigate('/');
        return;
      }

      // Token is valid, fetch activities
      try {
        setLoading(true);
        setError(null);
        const fetchedActivities = await fetchActivities(1, 30);
        const runActivities = fetchedActivities.filter(activity =>
          ['Run', 'TrailRun', 'Walk', 'Hike', 'Ride', 'VirtualRide'].includes(activity.type)
        );
        setActivities(runActivities);
      } catch (err) {
        console.error('Error fetching activities:', err);
        setError(err instanceof Error ? err.message : 'Failed to load activities');
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndFetchData();
  }, [navigate]);

  const handleLogout = () => {
    clearTokens();
    navigate('/');
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6bS03NiA0MGMwLTYuNjI3IDUuMzczLTEyIDEyLTEyczEyIDUuMzczIDEyIDEyLTUuMzczIDEyLTEyIDEyLTEyLTUuMzczLTEyLTEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>

      <div className="flex h-screen relative z-10">
        <aside className="w-64 bg-slate-800/50 backdrop-blur-xl border-r border-slate-700/50 p-6 flex flex-col">
          <div className="flex items-center space-x-2 mb-12">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">RunAI</span>
          </div>

          <nav className="flex-1 space-y-2">
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/20 rounded-xl text-white font-semibold transition-all"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:bg-slate-700/50 rounded-xl transition-all hover:text-white"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chat</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:bg-slate-700/50 rounded-xl transition-all hover:text-white"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </a>
          </nav>

          <div className="pt-6 border-t border-slate-700">
            <div className="flex items-center space-x-3 mb-4">
              {athlete?.profile ? (
                <img
                  src={athlete.profile}
                  alt={`${athlete.firstname} ${athlete.lastname}`}
                  className="w-10 h-10 rounded-full"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {athlete?.firstname?.[0] || 'U'}{athlete?.lastname?.[0] || 'U'}
                  </span>
                </div>
              )}
              <div>
                <p className="text-white font-semibold text-sm">
                  {athlete ? `${athlete.firstname} ${athlete.lastname}` : 'User'}
                </p>
                <p className="text-gray-400 text-xs">Strava Connected</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors w-full px-4 py-2 hover:bg-slate-700/50 rounded-xl"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Sign Out</span>
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                <p className="text-gray-400">Loading your activities...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Failed to load data</h3>
              <p className="text-gray-400 max-w-md mb-6">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="flex h-full">
              <div className="flex-1 p-8 space-y-8">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">
                    Welcome back, {athlete?.firstname || 'Athlete'}!
                  </h1>
                  <p className="text-gray-400">Here's your cycling performance overview</p>
                </div>

                <StatCards activities={activities} />

                <div className="grid grid-cols-1 gap-8">
                  <WeeklyMileageChart activities={activities} />
                  <ActivityHeatmap activities={activities} />
                  <RecentActivities activities={activities} />
                </div>
              </div>

              <div className="w-[420px] p-6 hidden xl:block">
                <div className="h-full sticky top-6">
                  <ChatPanel activities={activities} />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
