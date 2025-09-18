import React from "react";
import errorIcon from "../assets/error-icon.png";
import { commonClasses } from "../styles/common";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  type?: string;
  onValidationChange?: (error: string | undefined) => void;
}

export default function TextInput({ label, error, type, onValidationChange, ...props }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === "email" && onValidationChange) {
      const value = e.target.value;
      const validationError = value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? "Please use correct formatting.\nExample: address@email.com"
        : undefined;
      onValidationChange(validationError);
    }
    props.onChange?.(e);
  };

  return (
    <div className="flex flex-col mb-4">
      <label className={commonClasses.formLabel}>{label}</label>
      <input
        {...props}
        type={type}
        onChange={handleChange}
        className={`${commonClasses.inputField} ${
          error ? commonClasses.inputFieldError : commonClasses.inputFieldNormal
        } ${commonClasses.inputFieldFocus}`}
      />
      {error && (
        <div className="flex mt-1 text-[14px] font-normal leading-[100%] text-black font-inter">
          <img src={errorIcon} alt="error" className="w-4 h-4 mr-1" />
          <div className="flex flex-col">
            {error.split("\n").map((line, idx) => (
              <span key={idx}>{line}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
