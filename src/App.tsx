import TextInput from "./components/TextInput";
import AgeSlider from "./components/AgeSlider";
import DatePickerField from "./components/DatePickerField";
import FileUpload from "./components/FilerUpload";
import NotificationContainer from "./components/NotificationContainer";
import { useOptimizedFormState } from "./hooks/useOptimizedFormState";
import { useFormValidation } from "./hooks/useFormValidation";
import { useFormSubmission } from "./hooks/useFormSubmission";
import { useNotifications } from "./hooks/useNotifications";
import { commonClasses } from "./styles/common";
import "@fontsource/inter";

export default function App() {
  const { formValues, errors, emailValidationError, handleChange, setErrors, setEmailValidationError } = useOptimizedFormState();
  const { isFormValid, validate } = useFormValidation({ ...formValues, errors, emailValidationError });
  const { submitForm } = useFormSubmission();
  const { addNotification } = useNotifications();

  const handleSubmit = async () => {
    const { errors: validationErrors, isValid } = validate();
    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    await submitForm(
      { ...formValues, errors, emailValidationError },
      () => addNotification("success", "Form submitted successfully!"),
      () => addNotification("error", "Failed to submit form. Please try again.")
    );
  };

  return (
    <>
      <NotificationContainer />
      <div className="flex justify-center items-center min-h-screen bg-pageBg w-full max-w-[330px] sm:max-w-[426px]">
        <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className={`bg-transparent py-6 px-0 flex flex-col items-left ${commonClasses.formContainer}`}
      >
        <h1 className="text-2xl font-medium mb-4 not-italic">Personal info</h1>
        <TextInput
          label="First Name"
          value={formValues.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          error={errors.firstName}
        />
        <TextInput
          label="Last Name"
          value={formValues.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
          error={errors.lastName}
        />
        <TextInput
          label="Email Address"
          type="email"
          value={formValues.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={errors.email || emailValidationError}
          onValidationChange={setEmailValidationError}
        />

        <AgeSlider
          value={formValues.age}
          onChange={(val) => handleChange("age", val)}
        />
        <FileUpload onFileSelect={(file) => handleChange("file", file)} />

        <h2 className="text-2xl font-medium mb-4">Your workout</h2>
        <DatePickerField
          value={formValues.date}
          onChange={(date) => handleChange("date", date)}
        />
        {errors.date && (
          <span className="text-error text-sm mb-2">{errors.date}</span>
        )}

        <button
          type="submit"
          disabled={!isFormValid}
          className={`${commonClasses.submitButton} ${
            isFormValid
              ? commonClasses.submitButtonEnabled
              : commonClasses.submitButtonDisabled
          }`}
        >
          Send Application
        </button>
        </form>
      </div>
    </>
  );
}
