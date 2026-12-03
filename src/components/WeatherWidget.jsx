"use client";
import React, { useState, useEffect } from 'react';
import { Sun, CloudRain, Cloud, CloudFog, Radio } from 'lucide-react';
import { useNexus } from '@/context/NexusContext';

const WEATHER_ICONS = {
  SUNNY: <Sun size={16} className="text-[#FF6600]" />,
  RAINY: <CloudRain size={16} className="text-sky-500 animate-bounce" />,
  FOGGY: <CloudFog size={16} className="text-amber-600" />,
  CLOUDY: <Cloud size={16} className="text-slate-500" />,
};

export default function WeatherWidget() {
  const { weather, cycleWeather } = useNexus();
  const [dateStr, setDateStr] = useState('');
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      const month = now.getMonth() + 1;
      const date = now.getDate();
      const day = days[now.getDay()];

      setDateStr(`${month}/${date} [${day}]`);
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 flex-shrink-0 select-none">
      {/* Interactive Atmospheric Telemetry Box */}
      <button
        type="button"
        data-cursor="WEATHER"
        onClick={cycleWeather}
        title={`Weather: ${weather.desc} (Click to change live canvas atmosphere)`}
        className="group text-left focus:outline-none"
      >
        <div
          className="p4-skew border-2 px-2.5 sm:px-3 py-1 transition-all"
          style={{
            backgroundColor: 'var(--nx-surface)',
            color: 'var(--nx-highlight)',
            borderColor: 'var(--nx-border)',
            boxShadow: '3px 3px 0px var(--nx-shadow)',
          }}
        >
          <div className="p4-skew-reverse flex items-center gap-1.5 sm:gap-2">
            <div className="p-0.5 sm:p-1 bg-white text-black rounded-sm">
              {WEATHER_ICONS[weather.id]}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-p4-display text-xs sm:text-sm tracking-wider leading-none text-white">
                  {dateStr || '--/--'}
                </span>
                <span
                  className="font-mono text-[8px] px-1 font-black hidden xl:inline-block"
                  style={{
                    backgroundColor: 'var(--nx-accent)',
                    color: 'var(--nx-accent-contrast)',
                  }}
                >
                  LIVE
                </span>
              </div>
              <span
                className="font-mono text-[8px] sm:text-[9px] block tracking-widest uppercase mt-0.5 font-bold"
                style={{ color: 'var(--nx-highlight)' }}
              >
                ENV // {weather.label}
              </span>
            </div>
          </div>
        </div>
      </button>

      {/* Digital Clock */}
      <div
        className="p4-skew bg-white text-black border-2 px-2.5 sm:px-3 py-1 hidden xl:block"
        style={{
          borderColor: 'var(--nx-border)',
          boxShadow: '3px 3px 0px var(--nx-shadow)',
        }}
      >
        <div className="p4-skew-reverse flex items-center gap-2">
          <Radio size={14} style={{ color: 'var(--nx-accent)' }} />
          <div>
            <span className="font-mono text-[8px] text-gray-500 font-bold block leading-none">
              SYS CLOCK
            </span>
            <span className="font-mono font-bold text-[11px] tracking-wider text-black leading-tight block mt-0.5">
              {timeStr || '--:--:--'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
