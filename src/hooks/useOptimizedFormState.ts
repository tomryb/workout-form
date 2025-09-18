import { useState, useCallback } from "react";
import type { FormValues, FormErrors } from "./useFormState";

export function useOptimizedFormState() {
  // Split state to prevent unnecessary re-renders
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(8);
  const [file, setFile] = useState<File | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [emailValidationError, setEmailValidationError] = useState<string | undefined>();

  // Memoized form values object
  const formValues: FormValues = {
    firstName,
    lastName,
    email,
    age,
    file,
    date,
  };

  // Individual field handlers to prevent unnecessary re-renders
  const handleChange = useCallback(<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    switch (field) {
      case "firstName":
        setFirstName(value as string);
        break;
      case "lastName":
        setLastName(value as string);
        break;
      case "email":
        setEmail(value as string);
        break;
      case "age":
        setAge(value as number);
        break;
      case "file":
        setFile(value as File | null);
        break;
      case "date":
        setDate(value as Date | null);
        break;
    }
  }, []);

  const updateErrors = useCallback((newErrors: FormErrors) => {
    setErrors(newErrors);
  }, []);

  const clearErrors = useCallback(() => {
    setErrors({});
    setEmailValidationError(undefined);
  }, []);

  return {
    formValues,
    errors,
    emailValidationError,
    handleChange,
    setErrors: updateErrors,
    setEmailValidationError,
    clearErrors,
  };
}
