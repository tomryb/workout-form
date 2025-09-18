import { commonClasses } from "../styles/common";

interface Props {
  selectedTime?: string;
  onTimeSelect: (time: string) => void;
  timeOptions?: string[];
}

export default function TimePicker({
  selectedTime,
  onTimeSelect,
  timeOptions = ["12:00", "14:00", "16:30", "18:30", "20:00"],
}: Props) {
  return (
    <div className="w-full sm:w-[76px] sm:ml-[24px] flex flex-col mt-4 sm:mt-0">
      <label className={commonClasses.formLabel}>Time</label>
      <div className="flex flex-row flex-wrap sm:flex-col gap-2">
        {timeOptions.map((time) => (
          <button
            type="button"
            key={time}
            className={`${commonClasses.timeButton} ${
              selectedTime === time
                ? commonClasses.timeButtonSelected
                : commonClasses.timeButtonNormal
            }`}
            onClick={() => onTimeSelect(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
}
