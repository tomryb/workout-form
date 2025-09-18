import { useRef, useEffect, useState, useCallback } from "react";
import { commonClasses } from "../styles/common";

interface Props {
  value: number;
  onChange: (val: number) => void;
}

export default function AgeSlider({ value, onChange }: Props) {
  const min = 8;
  const max = 100;
  const sliderRef = useRef<HTMLInputElement>(null);
  const [tooltipLeft, setTooltipLeft] = useState(0);

  const updateTooltipPosition = useCallback(() => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const percent = (value - min) / (max - min);
    const sliderWidth = slider.offsetWidth;
    const thumbWidth = 16;
    const left = percent * (sliderWidth - thumbWidth) + thumbWidth / 2;

    setTooltipLeft(left);
  }, [value, min, max]);

  useEffect(() => {
    updateTooltipPosition();
  }, [updateTooltipPosition]);

  useEffect(() => {
    const handleResize = () => {
      updateTooltipPosition();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateTooltipPosition]);

  return (
    <div className="flex flex-col mb-6">
      <label className={commonClasses.formLabel}>Age</label>
      <div className="relative w-full max-w-[426px]">
        <div className="flex justify-between mb-1 text-sm font-medium text-gray-700 px-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>
        <input
          type="range"
          ref={sliderRef}
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <div
          className="absolute -bottom-[21px] transform -translate-x-1/2 flex flex-col items-center"
          style={{ left: tooltipLeft }}
        >
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-white"></div>
          <span className="text-xs bg-white px-3 py-0.5 rounded shadow">
            {value}
          </span>
        </div>
      </div>
    </div>
  );
}
