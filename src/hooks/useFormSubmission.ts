import { useCallback } from "react";
import axios from "axios";
import type { FormState } from "./useFormState";

interface SubmissionResult {
  success: boolean;
  error?: unknown;
}

export function useFormSubmission() {
  const submitForm = useCallback(
    async (
      form: FormState,
      onSuccess?: (data: unknown) => void,
      onError?: (error: unknown) => void
    ): Promise<SubmissionResult> => {
      const dataToSend = {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        age: form.age,
        date: form.date ? form.date.toISOString() : null,
        file: form.file ? form.file.name : null,
      };

      try {
        const submissionUrl = import.meta.env.VITE_FORM_SUBMISSION_URL || "http://letsworkout.pl/submit";
        
        const response = await axios.post(
          submissionUrl,
          dataToSend,
          {
            headers: { "Content-Type": "application/json" },
            timeout: 15000, // 15 second timeout
          }
        );

        onSuccess?.(response.data);
        return { success: true };
      } catch (error) {
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            onError?.(new Error("Authentication failed. Please check your credentials."));
          } else if (error.response?.status === 403) {
            onError?.(new Error("Access forbidden. You don't have permission to submit this form."));
          } else if (error.response?.status === 422) {
            onError?.(new Error("Invalid form data. Please check your inputs and try again."));
          } else if (error.response && error.response.status >= 500) {
            onError?.(new Error("Server error. Please try again later."));
          } else if (error.code === 'ECONNABORTED') {
            onError?.(new Error("Request timeout. Please check your internet connection and try again."));
          } else if (error.code === 'NETWORK_ERROR') {
            onError?.(new Error("Network error. Please check your internet connection and try again."));
          } else {
            onError?.(new Error("Failed to submit form. Please try again."));
          }
        } else {
          onError?.(new Error("An unexpected error occurred. Please try again."));
        }
        return { success: false, error };
      }
    },
    []
  );

  return { submitForm };
}
