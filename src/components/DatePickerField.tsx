import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import type { Holiday } from "../types";
import { fetchHolidays } from "../api/holiday";
import infoIcon from "../assets/info-icon.png";
import TimePicker from "./TimePicker";
import { commonClasses } from "../styles/common";

interface Props {
  value: Date | null;
  onChange: (date: Date | null) => void;
  showTimePicker?: boolean;
  timeOptions?: string[];
}

export default function DatePickerField({
  value,
  onChange,
  showTimePicker = true,
  timeOptions,
}: Props) {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [holidayInfo, setHolidayInfo] = useState<string | null>(null);
  const [holidayError, setHolidayError] = useState<string | null>(null);

  useEffect(() => {
    fetchHolidays()
      .then(setHolidays)
      .catch((error) => {
        console.warn("Failed to fetch holidays:", error.message);
        setHolidayError(error.message);
      });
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

    // Only check holidays if we successfully fetched them
    if (holidays.length > 0) {
      const dateStr = toLocalYMD(date);
      const holiday = holidays.find((h) => h.date === dateStr);
      return holiday?.type === "NATIONAL_HOLIDAY";
    }

    return false;
  };

  const handleChange = (date: Date | null) => {
    onChange(date);
    if (!date) {
      setHolidayInfo(null);
      return;
    }

    // Only show holiday info if we successfully fetched holidays
    if (holidays.length > 0) {
      const dateStr = toLocalYMD(date);
      const holiday = holidays.find((h) => h.date === dateStr);
      setHolidayInfo(holiday?.type === "OBSERVANCE" ? holiday.name : null);
    }
  };

  const handleTimeSelect = (time: string) => {
    if (!value) return;
    const [hours, minutes] = time.split(":").map(Number);
    const newDate = new Date(value);
    newDate.setHours(hours, minutes);
    onChange(newDate);
  };

  const getSelectedTime = () => {
    if (!value) return undefined;
    const hours = String(value.getHours()).padStart(2, "0");
    const minutes = String(value.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  return (
    <div className="flex flex-col sm:flex-row mb-10">
      <div className="w-full max-w-[326px]">
        <label className={commonClasses.formLabel}>Date</label>
        <DatePicker
          selected={value}
          onChange={handleChange}
          filterDate={(date) => !isDisabled(date)}
          inline
          isClearable
          calendarClassName={commonClasses.datePicker}
        />
        {holidayInfo && (
          <div className="flex items-center gap-2 mt-1">
            <img src={infoIcon} alt="info" className="w-4 h-4" />
            <span className="text-sm text-black">It is {holidayInfo}</span>
          </div>
        )}
        {holidayError && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-yellow-600">⚠️ {holidayError}</span>
          </div>
        )}
      </div>

      {value && showTimePicker && (
        <TimePicker
          selectedTime={getSelectedTime()}
          onTimeSelect={handleTimeSelect}
          timeOptions={timeOptions}
        />
      )}
    </div>
  );
}
