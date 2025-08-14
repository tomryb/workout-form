import { useState } from "react";
import TextInput from "./components/TextInput";
import AgeSlider from "./components/AgeSlider";
import DatePickerField from "./components/DatePickerField";
import FileUpload from "./components/FilerUpload";
import "@fontsource/inter";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  file: File | null;
  date: Date | null;
  errors: { [key: string]: string };
}

export default function App() {
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    age: 8,
    file: null,
    date: null,
    errors: {},
  });

  const handleChange = <K extends keyof Omit<FormState, "errors">>(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!form.firstName) errs.firstName = "Required";
    if (!form.lastName) errs.lastName = "Required";
    if (!form.email) errs.email = "Required";
    if (!form.date) errs.date = "Required";

    setForm((prev) => ({ ...prev, errors: errs }));
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const dataToSend = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      age: form.age,
      date: form.date ? form.date.toISOString() : null,
      file: form.file ? form.file.name : null,
    };

    console.log("🚀 Sending object:", dataToSend);

    await fetch("http://letsworkout.pl/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    });

    alert("Form sent!");
  };

  const isDateWithTimeSelected =
    form.date !== null && form.date.getHours() + form.date.getMinutes() > 0;

  const isFormValid =
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.email.trim() &&
    isDateWithTimeSelected;

  return (
    <div className="flex justify-center items-center min-h-screen bg-pageBg w-full max-w-[330px] sm:max-w-[426px]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="bg-transparent py-6 px-0 flex flex-col items-left
               w-full max-w-[426px] sm:w-[426px]"
      >
        <h1 className="text-2xl font-medium mb-4 not-italic">Personal info</h1>
        <TextInput
          label="First Name"
          value={form.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          error={form.errors.firstName}
        />
        <TextInput
          label="Last Name"
          value={form.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
          error={form.errors.lastName}
        />
        <TextInput
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={form.errors.email}
        />

        <AgeSlider
          value={form.age}
          onChange={(val) => handleChange("age", val)}
        />
        <FileUpload onFileSelect={(file) => handleChange("file", file)} />

        <h2 className="text-2xl font-medium mb-4">Your workout</h2>
        <DatePickerField
          value={form.date}
          onChange={(date) => handleChange("date", date)}
        />
        {form.errors.date && (
          <span className="text-error text-sm mb-2">{form.errors.date}</span>
        )}

        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full max-w-[426px] h-[45px] rounded text-white font-medium text-lg
    ${
      isFormValid
        ? "bg-primary hover:bg-primary-hover cursor-pointer"
        : "bg-border-default cursor-not-allowed"
    }`}
        >
          Send Application
        </button>
      </form>
    </div>
  );
}
