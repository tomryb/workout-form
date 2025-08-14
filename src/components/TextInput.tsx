import React, { useState, useEffect } from "react";
import errorIcon from "../assets/error-icon.png";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  type?: string;
}

export default function TextInput({ label, error, type, ...props }: Props) {
  const [localError, setLocalError] = useState<string | undefined>(error);

  useEffect(() => {
    setLocalError(error);
  }, [error]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === "email") {
      const value = e.target.value;
      setLocalError(
        value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "Please use correct formatting.\nExample: address@email.com"
          : undefined
      );
    }
    props.onChange?.(e);
  };

  return (
    <div className="flex flex-col mb-4">
      <label className="mb-1 text-base font-normal">{label}</label>
      <input
        {...props}
        type={type}
        onChange={handleChange}
        className={`w-full max-w-[426px] h-12 rounded-lg px-3 border
          ${
            localError
              ? "border-2 border-error bg-error-bg"
              : "border border-border-default bg-white"
          }
          focus:border-2 focus:border-primary outline-none`}
      />
      {localError && (
        <div className="flex mt-1 text-[14px] font-normal leading-[100%] text-black font-inter">
          <img src={errorIcon} alt="error" className="w-4 h-4 mr-1" />
          <div className="flex flex-col">
            {localError.split("\n").map((line, idx) => (
              <span key={idx}>{line}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
