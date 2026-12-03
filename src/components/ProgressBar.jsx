import { useCallback, useEffect, useRef, useState } from 'react';
import { formatTime } from '../utils/formatTime';

export default function ProgressBar({
  currentTime = 0,
  duration = 0,
  onSeek,
  disabled = false,
}) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const displayedTime = isDragging ? dragTime : Math.min(currentTime, safeDuration || currentTime);
  const progressPct =
    safeDuration > 0 ? Math.max(0, Math.min(100, (displayedTime / safeDuration) * 100)) : 0;

  const calculateTimeFromClientX = useCallback(
    (clientX) => {
      const rect = trackRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0 || safeDuration <= 0) return 0;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      return ratio * safeDuration;
    },
    [safeDuration]
  );

  const handlePointerDown = (e) => {
    if (disabled || safeDuration <= 0) return;
    e.preventDefault();
    const newTime = calculateTimeFromClientX(e.clientX);
    setIsDragging(true);
    setDragTime(newTime);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e) => {
      setDragTime(calculateTimeFromClientX(e.clientX));
    };

    const handlePointerUp = (e) => {
      const finalTime = calculateTimeFromClientX(e.clientX);
      setIsDragging(false);
      onSeek?.(finalTime);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [calculateTimeFromClientX, isDragging, onSeek]);

  const handleKeyDown = (e) => {
    if (disabled || safeDuration <= 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSeek?.(Math.min(safeDuration, currentTime + 5));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSeek?.(Math.max(0, currentTime - 5));
    }
  };

  return (
    <div className="w-full select-none">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="Audio playback progress"
        aria-valuemin={0}
        aria-valuemax={Math.floor(safeDuration)}
        aria-valuenow={Math.floor(displayedTime)}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        className={`group relative flex h-10 sm:h-8 w-full items-center touch-none ${
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        }`}
      >
        {/* Background Rail */}
        <div className="relative h-1.5 w-full overflow-visible rounded-full bg-white/20 transition-all group-hover:h-2">
          {/* Filled Track */}
          <div
            className="h-full rounded-full bg-white transition-[width] duration-75"
            style={{ width: `${progressPct}%` }}
          />

          {/* Interactive Thumb */}
          <div
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.55)] transition-transform ${
              isDragging
                ? 'h-4 w-4 scale-115'
                : 'h-3.5 w-3.5 sm:h-3 sm:w-3 sm:scale-90 opacity-95 group-hover:scale-110 group-hover:opacity-100'
            }`}
            style={{ left: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Timestamps */}
      <div className="mt-1 flex items-center justify-between text-xs font-medium tabular-nums text-white/65">
        <span>{formatTime(displayedTime)}</span>
        <span>{formatTime(safeDuration)}</span>
      </div>
    </div>
  );
}
