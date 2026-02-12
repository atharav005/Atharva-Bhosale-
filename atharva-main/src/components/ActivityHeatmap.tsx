import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { StravaActivity } from '../utils/strava';

interface ActivityHeatmapProps {
  activities?: StravaActivity[];
}

export default function ActivityHeatmap({ activities = [] }: ActivityHeatmapProps) {
  // Process activities into heatmap format
  const processData = () => {
    const map = new Map<string, number>();

    activities.forEach(activity => {
      const date = activity.start_date.split('T')[0];
      const current = map.get(date) || 0;
      map.set(date, current + activity.distance);
    });

    return Array.from(map.entries()).map(([date, meters]) => {
      const km = meters / 1000;
      let count = 0;
      if (km > 0) count = 1;
      if (km > 20) count = 2;
      if (km > 50) count = 3;
      if (km > 100) count = 4;

      return { date, count, km };
    });
  };

  const heatmapData = processData();
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(endDate.getDate() - 365); // Show last year

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">Activity Calendar</h3>
        <p className="text-gray-400 text-sm mt-1">Training intensity (last 365 days)</p>
      </div>

      <div className="activity-heatmap">
        <CalendarHeatmap
          startDate={startDate}
          endDate={endDate}
          values={heatmapData}
          classForValue={(value) => {
            if (!value || value.count === 0) {
              return 'color-empty';
            }
            return `color-scale-${value.count}`;
          }}
          tooltipDataAttrs={(value: any) => {
            if (!value || !value.date) return { 'data-tooltip-id': 'heatmap-tooltip', 'data-tooltip-content': 'No activity' };
            return {
              'data-tooltip-id': 'heatmap-tooltip',
              'data-tooltip-content': `${value.date}: ${value.km.toFixed(1)} km`,
            } as any;
          }}
          showWeekdayLabels={true}
        />
      </div>

      <div className="flex items-center justify-between mt-6">
        <span className="text-gray-400 text-sm">Less</span>
        <div className="flex items-center space-x-1">
          <div className="w-4 h-4 bg-slate-700 rounded-sm"></div>
          <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: '#0e4429' }}></div>
          <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: '#006d32' }}></div>
          <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: '#26a641' }}></div>
          <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: '#39d353' }}></div>
        </div>
        <span className="text-gray-400 text-sm">More</span>
      </div>
    </div>
  );
}
