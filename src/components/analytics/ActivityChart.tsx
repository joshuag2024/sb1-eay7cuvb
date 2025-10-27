import React from 'react';

interface ActivityData {
  date: string;
  deals: number;
  messages: number;
  connections: number;
}

interface ActivityChartProps {
  data: ActivityData[];
  timeframe: 'week' | 'month' | 'year';
}

export function ActivityChart({ data, timeframe }: ActivityChartProps) {
  const maxValue = Math.max(...data.flatMap(d => [d.deals, d.messages, d.connections]));
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold">Activity Overview</h3>
        <select 
          className="p-2 border rounded-lg"
          value={timeframe}
          onChange={(e) => console.log(e.target.value)}
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>
      
      <div className="h-64 flex items-end justify-between gap-2">
        {data.map((day, i) => (
          <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex flex-col gap-1" style={{ height: '200px' }}>
              <div 
                className="w-full bg-blue-500 rounded-t"
                style={{ height: `${(day.deals / maxValue) * 100}%` }}
              />
              <div 
                className="w-full bg-green-500"
                style={{ height: `${(day.messages / maxValue) * 100}%` }}
              />
              <div 
                className="w-full bg-purple-500 rounded-b"
                style={{ height: `${(day.connections / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 mt-2">
              {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center gap-4 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span className="text-sm">Deals</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span className="text-sm">Messages</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-500 rounded" />
          <span className="text-sm">Connections</span>
        </div>
      </div>
    </div>
  );
}