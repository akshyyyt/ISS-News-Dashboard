import { useState, useEffect, useCallback, useRef } from 'react';
import { calculateDistance } from '../../utils/haversine';
import { useToast } from '../../context/ToastContext';

export function useISSData() {
  const [data, setData] = useState({
    currentLat: 0,
    currentLng: 0,
    trajectory: [], // array of { lat, lng }
    speed: 0,
    speedHistory: [], // array of { time, speed }
    locationName: 'Loading...',
    totalPositions: 0,
    astronauts: [],
    astrosCount: 0,
    isLoading: true,
    lastUpdated: null,
  });
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const { addToast } = useToast();
  const isFirstLoad = useRef(true);

  const fetchISSLocation = useCallback(async () => {
    try {
      const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
      if (!res.ok) throw new Error('Failed to fetch ISS location');
      const json = await res.json();
      
      const lat = parseFloat(json.latitude);
      const lng = parseFloat(json.longitude);
      
      setData((prev) => {
        let newSpeed = 0;
        let newSpeedHistory = [...prev.speedHistory];
        
        if (prev.trajectory.length > 0) {
          const lastPos = prev.trajectory[prev.trajectory.length - 1];
          // Distance in km
          const dist = calculateDistance(lastPos.lat, lastPos.lng, lat, lng);
          // Time elapsed is roughly 15s (0.00416667 hours)
          newSpeed = Math.round(dist / (15 / 3600));
          
          if (newSpeed > 0 && newSpeed < 40000) { // filter out unrealistic jumps
            const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
            newSpeedHistory.push({ time: timeStr, speed: newSpeed });
            if (newSpeedHistory.length > 30) {
              newSpeedHistory = newSpeedHistory.slice(-30);
            }
          } else {
             newSpeed = prev.speed;
          }
        } else {
          newSpeed = 27600; // approximate default if first load
        }

        const newTrajectory = [...prev.trajectory, { lat, lng }];
        if (newTrajectory.length > 15) {
          newTrajectory.shift();
        }

        return {
          ...prev,
          currentLat: lat,
          currentLng: lng,
          trajectory: newTrajectory,
          speed: newSpeed,
          speedHistory: newSpeedHistory,
          totalPositions: prev.totalPositions + 1,
          isLoading: false,
          lastUpdated: new Date()
        };
      });

      // Reverse geocode
      try {
        const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`);
        const geoJson = await geoRes.json();
        
        setData(prev => ({
          ...prev,
          locationName: geoJson.error ? 'Over an Ocean' : (geoJson.address?.city || geoJson.address?.town || geoJson.address?.state || geoJson.address?.country || 'Unknown')
        }));
      } catch (e) {
         setData(prev => ({ ...prev, locationName: 'Over an Ocean (or API limit)' }));
      }

    } catch (err) {
      console.error(err);
      addToast('Failed to fetch ISS data', 'error');
    }
  }, [addToast]);

  const fetchAstronauts = useCallback(async () => {
    try {
      const res = await fetch('https://api.allorigins.win/raw?url=http://api.open-notify.org/astros.json');
      if (!res.ok) throw new Error('Failed to fetch astronauts');
      const json = await res.json();
      const inSpace = json.people.filter(p => p.craft === 'ISS');
      setData(prev => ({
        ...prev,
        astronauts: inSpace,
        astrosCount: inSpace.length
      }));
    } catch (err) {
      console.error(err);
      addToast('Failed to fetch astronauts', 'error');
    }
  }, [addToast]);

  useEffect(() => {
    if (isFirstLoad.current) {
      fetchISSLocation();
      fetchAstronauts();
      isFirstLoad.current = false;
    }
    
    let locationInterval;
    if (isAutoRefresh) {
      locationInterval = setInterval(() => {
        fetchISSLocation();
      }, 15000);
    }

    return () => {
      if (locationInterval) clearInterval(locationInterval);
    };
  }, [fetchISSLocation, fetchAstronauts, isAutoRefresh]);

  const refreshISS = () => {
    setData(prev => ({ ...prev, isLoading: true }));
    fetchISSLocation();
    addToast('ISS location refreshed manually', 'info');
  };

  const toggleAutoRefresh = () => {
    setIsAutoRefresh(prev => !prev);
  };

  return { ...data, refreshISS, isAutoRefresh, toggleAutoRefresh };
}
