import React from 'react';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import { useISSData } from './components/ISSTracker/useISSData';
import ISSMap from './components/ISSTracker/ISSMap';
import ISSStats from './components/ISSTracker/ISSStats';
import { useNewsData } from './components/News/useNewsData';
import NewsDashboard from './components/News/NewsDashboard';
import ISSSpeedChart from './components/Charts/ISSSpeedChart';
import Chatbot from './components/Chatbot/Chatbot';

function App() {
  const issData = useISSData();
  const newsData = useNewsData();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-[1600px] w-full mx-auto space-y-6">
        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Top Left: ISS Live Tracking (Stat cards above Map) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
             <div className="border border-border rounded-2xl bg-card shadow-sm">
               <ErrorBoundary>
                 <ISSStats data={issData} />
               </ErrorBoundary>
             </div>
             
             <div className="h-[400px] border border-border rounded-2xl bg-card shadow-sm overflow-hidden relative">
               <ErrorBoundary>
                 <ISSMap lat={issData.currentLat} lng={issData.currentLng} trajectory={issData.trajectory} />
               </ErrorBoundary>
             </div>
          </div>
          
          {/* Top Right: ISS Speed Trend */}
          <div className="lg:col-span-4 border border-border rounded-2xl bg-card shadow-sm p-4 relative flex flex-col">
             <ErrorBoundary>
               <ISSSpeedChart data={issData.speedHistory} />
             </ErrorBoundary>
          </div>
        </div>

        {/* Bottom Row: Breaking News */}
        <div className="border border-border rounded-2xl bg-card shadow-sm min-h-[500px] p-6 flex flex-col relative">
          <ErrorBoundary>
            <NewsDashboard newsData={newsData} />
          </ErrorBoundary>
        </div>
      </main>

      <Chatbot issData={issData} newsData={newsData} />
    </div>
  );
}

export default App;

