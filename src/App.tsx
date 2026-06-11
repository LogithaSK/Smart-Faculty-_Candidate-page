import React from "react";
import { Header } from "./components/Header";
import { VacancyPage } from "./pages/VacancyPage";
import { JobDescriptionPage } from "./pages/JobDescriptionPage";
import { LoginPage } from "./pages/LoginPage";
import { PersonalDetailsForm } from "./pages/PersonalDetailsForm";
import { ProfessionalDetailsForm } from "./pages/ProfessionalDetailsForm";
import { FinalDetailsForm } from "./pages/FinalDetailsForm";
import { Dashboard } from "./pages/Dashboard";
import { initialForm } from "./data/vacancies";
import type { FormData, VacancyCategory, Department } from "./data/vacancies";
import { signUpOrIn, submitApplication } from "./lib/api";

type Page =
  | "vacancy"
  | "description"
  | "login"
  | "personal"
  | "professional"
  | "final"
  | "dashboard";

function App() {
  const [page, setPage] = React.useState<Page>("vacancy");
  const [selection, setSelection] = React.useState<{
    category: VacancyCategory;
    department: Department;
  } | null>(null);
  const [form, setForm] = React.useState<FormData>(initialForm);
  const [submission, setSubmission] = React.useState<{
    id: string;
    refId: string;
    status: string;
    message: string;
  } | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  function selectVacancy(category: VacancyCategory, department: Department) {
    setSelection({ category, department });
    setPage("description");
  }

  async function handleLogin(email: string, password: string) {
    const result = await signUpOrIn(email, password);
    setForm((current) => ({
      ...current,
      personal: { ...current.personal, email: result.user?.email ?? email },
    }));
    setPage("personal");
  }

  async function handleSubmit() {
    if (!selection) return;
    setSubmitting(true);
    try {
      const data = await submitApplication(selection, form);
      setSubmission(data);
      setPage("dashboard");
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Application submission failed."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Header onHome={() => setPage(submission ? "dashboard" : "vacancy")} />
      {page === "vacancy" && <VacancyPage onSelect={selectVacancy} />}
      {page === "description" && selection && (
        <JobDescriptionPage
          selection={selection}
          onBack={() => setPage("vacancy")}
          onApply={() => setPage("login")}
        />
      )}
      {page === "login" && (
        <LoginPage
          onBack={() => setPage("description")}
          onLogin={handleLogin}
        />
      )}
      {page === "personal" && (
        <PersonalDetailsForm
          form={form}
          setForm={setForm}
          onNext={() => setPage("professional")}
        />
      )}
      {page === "professional" && (
        <ProfessionalDetailsForm
          form={form}
          setForm={setForm}
          onBack={() => setPage("personal")}
          onNext={() => setPage("final")}
        />
      )}
      {page === "final" && (
        <FinalDetailsForm
          form={form}
          setForm={setForm}
          onBack={() => setPage("professional")}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      )}
      {page === "dashboard" && (
        <Dashboard onSelect={selectVacancy} submission={submission} />
      )}
    </>
  );
}

export default App;
