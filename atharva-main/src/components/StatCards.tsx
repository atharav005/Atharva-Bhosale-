import { TrendingUp, Clock, Mountain, Activity } from 'lucide-react';
import { StravaActivity } from '../utils/strava';
import { formatDistance, formatElevation, formatSpeed } from '../utils/formatters';

interface StatCardsProps {
  activities: StravaActivity[];
}

export default function StatCards({ activities = [] }: StatCardsProps) {
  // Calculate stats from activities
  const totalDistance = activities.reduce((acc, curr) => acc + curr.distance, 0);
  const totalElevation = activities.reduce((acc, curr) => acc + curr.total_elevation_gain, 0);
  const movingTime = activities.reduce((acc, curr) => acc + curr.moving_time, 0);
  // Calculate average speed in m/s (Distance / Time)
  const avgSpeed = movingTime > 0 ? (totalDistance / movingTime) : 0;

  const stats = [
    {
      title: 'Recent Distance',
      value: formatDistance(totalDistance),
      icon: Activity,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Avg Speed',
      value: formatSpeed(avgSpeed),
      icon: Clock,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Recent Elevation',
      value: formatElevation(totalElevation),
      icon: Mountain,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      title: 'Recent Activities',
      value: activities.length.toString(),
      icon: TrendingUp,
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="group relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 bg-gradient-to-br ${stat.gradient} rounded-xl shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
