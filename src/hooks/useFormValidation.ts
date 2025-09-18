import { useMemo } from "react";
import type { FormState, FormErrors } from "./useFormState";

export function useFormValidation(form: FormState) {
  const isDateWithTimeSelected = useMemo(
    () =>
      form.date !== null && form.date.getHours() + form.date.getMinutes() > 0,
    [form.date]
  );

  const isFormValid = useMemo(
    () =>
      form.firstName.trim() &&
      form.lastName.trim() &&
      form.email.trim() &&
      !form.emailValidationError &&
      isDateWithTimeSelected,
    [
      form.firstName,
      form.lastName,
      form.email,
      form.emailValidationError,
      isDateWithTimeSelected,
    ]
  );

  const validate = () => {
    const errors: FormErrors = {};

    if (!form.firstName.trim()) {
      errors.firstName = "Required";
    }
    if (!form.lastName.trim()) {
      errors.lastName = "Required";
    }
    if (!form.email.trim()) {
      errors.email = "Required";
    } else if (form.emailValidationError) {
      errors.email = form.emailValidationError;
    }
    if (!form.date) {
      errors.date = "Required";
    } else if (!isDateWithTimeSelected) {
      errors.date = "Please select a time for your workout";
    }

    return { errors, isValid: Object.keys(errors).length === 0 };
  };

  return {
    isFormValid,
    validate,
    isDateWithTimeSelected,
  };
}
