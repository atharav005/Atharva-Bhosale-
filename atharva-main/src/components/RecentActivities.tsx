import { Activity } from 'lucide-react';
import { StravaActivity } from '../utils/strava';
import { formatDate, formatDistance, formatSpeed, formatElevation } from '../utils/formatters';

interface RecentActivitiesProps {
  activities: StravaActivity[];
}

export default function RecentActivities({ activities = [] }: RecentActivitiesProps) {
  // Use first 5 activities
  const displayActivities = activities.slice(0, 5);

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">Recent Activities</h3>
          <p className="text-gray-400 text-sm mt-1">Your latest rides</p>
        </div>
        <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors font-semibold">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Date</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Activity</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Distance</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Speed</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Elevation</th>
            </tr>
          </thead>
          <tbody>
            {displayActivities.length > 0 ? (
              displayActivities.map((activity) => (
                <tr
                  key={activity.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-300 text-sm">
                    {formatDate(activity.start_date)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                        <Activity className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white font-medium truncate max-w-[150px]">
                        {activity.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-white font-semibold">
                    {formatDistance(activity.distance)}
                  </td>
                  <td className="py-4 px-4 text-gray-300">
                    {formatSpeed(activity.average_speed)}
                  </td>
                  <td className="py-4 px-4 text-gray-300">
                    {formatElevation(activity.total_elevation_gain)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-8 text-center text-gray-500">
                  No activities found. Get running!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
