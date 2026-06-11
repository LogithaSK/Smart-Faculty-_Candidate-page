import { Upload } from "lucide-react";
import { FormStep, Input } from "../components/ui";
import type { FormData } from "../data/vacancies";

function DocumentUploadLayout() {
  const docs: [string, boolean?][] = [
    ["RESUME", true],
    ["10th Mark Statement"],
    ["12th Mark Statement"],
    ["Aadhaar Card"],
    ["Mark sheet of UG.consolidated and Provisional"],
    ["ID Card"],
    ["Mark sheet of PG.consolidated and Provisional"],
  ];

  return (
    <div className="upload-layout">
      {docs.map(([label, full]) => (
        <div className={full ? "upload-item full" : "upload-item"} key={label}>
          <p>{label}</p>
          <label className="drop-zone">
            <input type="file" multiple />
            <span>
              <Upload size={18} />
            </span>
            <strong>
              Drag & Drop or{" "}
              <em>choose file{label === "ID Card" ? "s" : ""}</em> to upload
            </strong>
            <small>Supported formats : Jpeg, pdf</small>
          </label>
        </div>
      ))}
    </div>
  );
}

export function ProfessionalDetailsForm({
  form,
  setForm,
  onBack,
  onNext,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
  onBack: () => void;
  onNext: () => void;
}) {
  const professional = form.professional;
  const update = (key: string, value: string) =>
    setForm((current) => ({
      ...current,
      professional: { ...current.professional, [key]: value },
    }));

  return (
    <FormStep
      title=""
      onSubmit={onNext}
      onBack={onBack}
      screenClass="candidate-form-screen upload-screen"
    >
      <DocumentUploadLayout />
      <div className="professional-strip">
        <Input
          label=""
          placeholder="Highest Qualification"
          value={professional.highestQualification}
          onChange={(v) => update("highestQualification", v)}
          required
        />
        <Input
          label=""
          placeholder="Specialization"
          value={professional.specialization}
          onChange={(v) => update("specialization", v)}
          required
        />
        <Input
          label=""
          placeholder="Experience Years"
          type="number"
          value={professional.experienceYears}
          onChange={(v) => update("experienceYears", v)}
          required
        />
        <Input
          label=""
          placeholder="Current Employer"
          value={professional.currentEmployer}
          onChange={(v) => update("currentEmployer", v)}
        />
        <Input
          label=""
          placeholder="Current Designation"
          value={professional.currentDesignation}
          onChange={(v) => update("currentDesignation", v)}
        />
        <Input
          label=""
          placeholder="Expected Salary"
          value={professional.expectedSalary}
          onChange={(v) => update("expectedSalary", v)}
        />
      </div>
    </FormStep>
  );
}
