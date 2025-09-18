import { useState } from "react";

export interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  file: File | null;
  date: Date | null;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  age?: string;
  file?: string;
  date?: string;
}

export interface FormState extends FormValues {
  errors: FormErrors;
  emailValidationError?: string;
}

export function useFormState() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    age: 8,
    file: null,
    date: null,
    errors: {},
    emailValidationError: undefined,
  });

  const handleChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const setErrors = (errors: FormErrors) => {
    setForm((prev) => ({ ...prev, errors }));
  };

  const setEmailValidationError = (error: string | undefined) => {
    setForm((prev) => ({ ...prev, emailValidationError: error }));
  };

  const clearErrors = () => {
    setForm((prev) => ({ ...prev, errors: {}, emailValidationError: undefined }));
  };

  return {
    form,
    handleChange,
    setErrors,
    setEmailValidationError,
    clearErrors,
  };
}
