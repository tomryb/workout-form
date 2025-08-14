import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import type { Holiday } from "../types";
import { fetchHolidays } from "../api/holiday";
import infoIcon from "../assets/info-icon.png";

interface Props {
  value: Date | null;
  onChange: (date: Date | null) => void;
}

export default function DatePickerField({ value, onChange }: Props) {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [holidayInfo, setHolidayInfo] = useState<string | null>(null);

  useEffect(() => {
    fetchHolidays().then(setHolidays);
  }, []);

  const toLocalYMD = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const isDisabled = (date: Date) => {
    const day = date.getDay();
    if (day === 0) return true;
    const dateStr = toLocalYMD(date);
    const holiday = holidays.find((h) => h.date === dateStr);
    return holiday?.type === "NATIONAL_HOLIDAY";
  };

  const handleChange = (date: Date | null) => {
    onChange(date);
    if (!date) {
      setHolidayInfo(null);
      return;
    }
    const dateStr = toLocalYMD(date);
    const holiday = holidays.find((h) => h.date === dateStr);
    setHolidayInfo(holiday?.type === "OBSERVANCE" ? holiday.name : null);
  };

  const timeOptions = ["12:00", "14:00", "16:30", "18:30", "20:00"];

  const handleTimeClick = (time: string) => {
    if (!value) return;
    const [hours, minutes] = time.split(":").map(Number);
    const newDate = new Date(value);
    newDate.setHours(hours, minutes);
    onChange(newDate);
  };

  const isSelectedTime = (time: string) => {
    if (!value) return false;
    const [hours, minutes] = time.split(":").map(Number);
    return value.getHours() === hours && value.getMinutes() === minutes;
  };

  return (
    <div className="flex flex-col sm:flex-row mb-10">
      <div className="w-full max-w-[326px]">
        <label className="mb-1 text-base font-normal">Date</label>
        <DatePicker
          selected={value}
          onChange={handleChange}
          filterDate={(date) => !isDisabled(date)}
          inline
          isClearable
          calendarClassName="w-full max-w-[326px] rounded-lg border border-border-default min-h-[312px]"
        />
        {holidayInfo && (
          <div className="flex items-center gap-2 mt-1">
            <img src={infoIcon} alt="info" className="w-4 h-4" />
            <span className="text-sm text-black">It is {holidayInfo}</span>
          </div>
        )}
      </div>

      {value && (
        <div className="w-full sm:w-[76px] sm:ml-[24px] flex flex-col mt-4 sm:mt-0">
          <label className="mb-1 text-base font-normal">Time</label>
          <div className="flex flex-row flex-wrap sm:flex-col gap-2">
            {timeOptions.map((time) => (
              <button
                type="button"
                key={time}
          className={`w-[76px] h-10 rounded-lg flex items-center justify-center text-sm border bg-white ${
                  isSelectedTime(time)
                    ? "border-primary border-2"
                    : "border-border-default"
                }`}
                onClick={() => handleTimeClick(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
