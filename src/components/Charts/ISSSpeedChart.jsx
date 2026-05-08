import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Activity } from 'lucide-react';

export default function ISSSpeedChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground animate-pulse">
        <Activity className="w-8 h-8 mb-2 opacity-50" />
        <p>Awaiting speed data...</p>
      </div>
    );
  }

  const minSpeed = Math.min(...data.map(d => d.speed));
  const maxSpeed = Math.max(...data.map(d => d.speed));
  const domain = [Math.max(0, minSpeed - 500), maxSpeed + 500];

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-red-500" /> Speed Trend (km/h)
      </h3>
      <div className="flex-1 min-h-0 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%" minHeight={250}>
          <AreaChart data={data} margin={{ top: 5, right: 20, bottom: 20, left: 0 }}>
            <defs>
              <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="var(--muted-foreground)" 
              fontSize={11} 
              tickMargin={10}
              tick={{ fill: 'var(--muted-foreground)' }}
              angle={-45}
              textAnchor="end"
            />
            <YAxis 
              domain={domain} 
              stroke="var(--muted-foreground)" 
              fontSize={12} 
              tickFormatter={(val) => `${(val / 1000).toFixed(1)}k`}
              tick={{ fill: 'var(--muted-foreground)' }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--foreground)' }}
              labelStyle={{ color: 'var(--muted-foreground)', marginBottom: '4px' }}
            />
            <Area 
              type="monotone" 
              dataKey="speed" 
              stroke="#dc2626" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorSpeed)"
              activeDot={{ r: 6, fill: '#dc2626', stroke: 'var(--card)', strokeWidth: 2 }}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
