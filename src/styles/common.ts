// Common CSS classes used throughout the application
export const commonClasses = {
  // Form container
  formContainer: "w-full max-w-[426px] sm:w-[426px]",

  // Input fields
  inputField: "w-full max-w-[426px] h-12 rounded-lg px-3 border",
  inputFieldError: "border-2 border-error bg-error-bg",
  inputFieldNormal: "border border-border-default bg-white",
  inputFieldFocus: "focus:border-2 focus:border-primary outline-none",

  // Button styles
  submitButton:
    "w-full max-w-[426px] h-[45px] rounded text-white font-medium text-lg",
  submitButtonEnabled: "bg-primary hover:bg-primary-hover cursor-pointer",
  submitButtonDisabled: "bg-border-default cursor-not-allowed",

  // Time picker buttons
  timeButton:
    "w-[76px] h-10 rounded-lg flex items-center justify-center text-sm border bg-white",
  timeButtonSelected: "border-primary border-2",
  timeButtonNormal: "border-border-default",

  // File upload area
  fileUploadArea:
    "w-full max-w-[426px] h-[96px] rounded-lg flex items-center justify-center border px-3 cursor-pointer bg-white relative",
  fileUploadAreaDragOver: "border-2 border-primary",
  fileUploadAreaNormal: "border border-border-default",

  // Labels
  formLabel: "mb-1 text-base font-normal",

  // Date picker
  datePicker:
    "w-full max-w-[326px] rounded-lg border border-border-default min-h-[312px]",
} as const;
