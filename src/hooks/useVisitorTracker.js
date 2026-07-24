import { useEffect, useState } from 'react';
import { getDeviceInfo } from '../lib/deviceInfo';
import { detectRegion } from '../lib/regionDetect';
import { appendVisit, isReturningVisitor } from '../lib/cookieStore';

export function useVisitorTracker() {
  const [returning] = useState(() => isReturningVisitor());

  useEffect(() => {
    async function track() {
      try {
        const deviceInfo = getDeviceInfo();
        const region = await detectRegion();
        const record = {
          deviceInfo,
          timestamp: new Date().toISOString(),
          region,
        };
        appendVisit(record);
      } catch (_) {}
    }
    track();
  }, []);

  return { isReturning: returning };
}
