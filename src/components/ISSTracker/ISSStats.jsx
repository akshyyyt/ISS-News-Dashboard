import React from 'react';
import { RefreshCw, Users, MapPin, Gauge, Orbit, Play, Pause } from 'lucide-react';

export default function ISSStats({ data }) {
  const { 
    currentLat, 
    currentLng, 
    speed, 
    locationName, 
    totalPositions, 
    astronauts, 
    astrosCount, 
    isLoading, 
    refreshISS,
    isAutoRefresh,
    toggleAutoRefresh
  } = data;

  return (
    <div className="w-full h-full flex flex-col p-6 space-y-6 overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
          <Orbit className="text-blue-500 w-6 h-6" /> Live Stats
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleAutoRefresh}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${isAutoRefresh ? 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400'}`}
          >
            {isAutoRefresh ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            Auto-Refresh: {isAutoRefresh ? 'ON' : 'OFF'}
          </button>
          <button 
            onClick={refreshISS}
            disabled={isLoading}
            title="Refresh Now"
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors disabled:opacity-50 border border-transparent hover:border-border"
          >
            <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-muted/50 p-4 rounded-lg flex flex-col gap-1">
          <span className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="w-4 h-4"/> Coordinates</span>
          <span className="font-mono font-medium">{currentLat.toFixed(4)}°, {currentLng.toFixed(4)}°</span>
        </div>
        <div className="bg-muted/50 p-4 rounded-lg flex flex-col gap-1">
          <span className="text-sm text-muted-foreground flex items-center gap-1"><Gauge className="w-4 h-4"/> Speed</span>
          <span className="font-mono font-medium">{speed.toLocaleString()} km/h</span>
        </div>
        <div className="col-span-2 bg-muted/50 p-4 rounded-lg flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Nearest Location</span>
          <span className="font-medium">{locationName}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-indigo-500" /> Astronauts on ISS ({astrosCount})
        </h3>
        <ul className="space-y-2">
          {astronauts.map((astro, idx) => (
            <li key={idx} className="flex items-center gap-3 p-2 bg-card border border-border rounded-md shadow-sm">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-bold text-sm">
                {astro.name.charAt(0)}
              </div>
              <span className="font-medium text-sm">{astro.name}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="mt-auto pt-4 text-xs text-muted-foreground flex justify-between">
        <span>Updates every 15s</span>
        <span>Positions tracked: {totalPositions}</span>
      </div>
    </div>
  );
}
