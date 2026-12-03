import React, { useEffect, useState } from 'react';
import { RefreshCw, WifiOff, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const OfflineBanner: React.FC = () => {
  const [offline, setOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [justRestored, setJustRestored] = useState(false);

  useEffect(() => {
    const onOffline = () => {
      setOffline(true);
      setJustRestored(false);
    };
    const onOnline = () => {
      setOffline(false);
      setJustRestored(true);
      window.setTimeout(() => setJustRestored(false), 3500);
    };
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  if (!offline && !justRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[90] w-[calc(100%-2rem)] max-w-lg rounded-[14px] px-4 py-3 border shadow-floating flex items-center justify-between gap-3 text-xs ${
        offline
          ? 'bg-[#140D20] text-[#FAF8FF] border-[#F59E0B]/40'
          : 'bg-[#090511] text-[#FAF8FF] border-[#10B981]/40'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {offline ? (
          <WifiOff className="w-4 h-4 text-[#F59E0B] shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
        )}
        <div className="min-w-0">
          <div className="font-semibold truncate">
            {offline ? 'Connection interrupted' : 'Connection restored'}
          </div>
          <div className="text-[11px] text-[#C8BEDE] truncate">
            {offline
              ? 'Your local workspace edits remain safely saved in your browser.'
              : 'All modules are synced and ready.'}
          </div>
        </div>
      </div>
      {offline && (
        <Button
          size="sm"
          variant="secondary"
          leftIcon={<RefreshCw className="w-3 h-3" />}
          onClick={() => {
            if (navigator.onLine) {
              setOffline(false);
            } else {
              window.location.reload();
            }
          }}
        >
          Retry
        </Button>
      )}
    </div>
  );
};
