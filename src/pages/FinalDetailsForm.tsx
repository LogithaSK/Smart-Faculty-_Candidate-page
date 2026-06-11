import { FormStep, Input, Textarea } from "../components/ui";
import type { FormData } from "../data/vacancies";

export function FinalDetailsForm({
  form,
  setForm,
  onBack,
  onSubmit,
  submitting,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
  onBack: () => void;
  onSubmit: () => void;
  submitting: boolean;
}) {
  const details = form.finalDetails;
  const update = (key: string, value: string | boolean) =>
    setForm((current) => ({
      ...current,
      finalDetails: { ...current.finalDetails, [key]: value },
    }));

  return (
    <FormStep
      title="Pls Fill out the rest of the details"
      onSubmit={onSubmit}
      onBack={onBack}
      submitText={submitting ? "Submitting..." : "Submit"}
      screenClass="candidate-form-screen final-screen"
    >
      <div className="form-grid final-grid">
        <Textarea
          label=""
          placeholder="Work place address 2"
          value={details.workAddress}
          onChange={(v) => update("workAddress", v)}
          required
        />
        <Input
          label=""
          placeholder="Aadhaar Number"
          value={details.aadhaarNumber}
          onChange={(v) => update("aadhaarNumber", v)}
          required
        />
        <Input
          label=""
          placeholder="10th Mark Statement Details"
          value={details.tenthMarks}
          onChange={(v) => update("tenthMarks", v)}
        />
        <Input
          label=""
          placeholder="12th / Diploma Mark Statement Details"
          value={details.twelfthMarks}
          onChange={(v) => update("twelfthMarks", v)}
        />
        <Textarea
          label=""
          placeholder="UG consolidated and provisional details"
          value={details.ugDetails}
          onChange={(v) => update("ugDetails", v)}
        />
        <Textarea
          label=""
          placeholder="PG consolidated and provisional details"
          value={details.pgDetails}
          onChange={(v) => update("pgDetails", v)}
        />
      </div>
      <label className="check-row">
        <input
          type="checkbox"
          checked={details.declaration}
          onChange={(e) => update("declaration", e.target.checked)}
          required
        />
        I declare that all details provided are true to the best of my knowledge.
      </label>
    </FormStep>
  );
}
