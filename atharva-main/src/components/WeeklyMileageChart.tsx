import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StravaActivity } from '../utils/strava';

interface WeeklyMileageChartProps {
  activities?: StravaActivity[];
}

export default function WeeklyMileageChart({ activities = [] }: WeeklyMileageChartProps) {
  // Calculate date range for the last 7 days (including today)
  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  // Create map of date string (YYYY-MM-DD) to distance
  const mileageMap = new Map<string, number>();

  activities.forEach(activity => {
    const date = new Date(activity.start_date);
    const dateStr = date.toISOString().split('T')[0];
    const current = mileageMap.get(dateStr) || 0;
    mileageMap.set(dateStr, current + activity.distance);
  });

  // Build chart data
  const data = last7Days.map(date => {
    const dateStr = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const distanceMeters = mileageMap.get(dateStr) || 0;

    return {
      day: dayName,
      km: parseFloat((distanceMeters / 1000).toFixed(1)),
      fullDate: dateStr
    };
  });

  const totalWeeklyDistance = data.reduce((acc, curr) => acc + curr.km, 0);

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">Weekly Mileage</h3>
          <p className="text-gray-400 text-sm mt-1">Last 7 days performance</p>
        </div>
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full px-4 py-2">
          <span className="text-white font-semibold">{totalWeeklyDistance.toFixed(1)} km</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
          <XAxis
            dataKey="day"
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8' }}
            axisLine={{ stroke: '#334155' }}
          />
          <YAxis
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8' }}
            axisLine={{ stroke: '#334155' }}
            label={{ value: 'Distance (km)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '12px',
              color: '#fff',
            }}
            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
            formatter={(value) => [`${value} km`, 'Distance']}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Bar
            dataKey="km"
            fill="url(#barGradient)"
            radius={[8, 8, 0, 0]}
            maxBarSize={50}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
