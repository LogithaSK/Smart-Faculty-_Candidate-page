import { Camera } from "lucide-react";
import { FormStep, Input, Select, Textarea } from "../components/ui";
import type { FormData } from "../data/vacancies";

export function PersonalDetailsForm({
  form,
  setForm,
  onNext,
}: {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
}) {
  const personal = form.personal;
  const update = (key: string, value: string) =>
    setForm((current) => ({
      ...current,
      personal: { ...current.personal, [key]: value },
    }));

  return (
    <FormStep
      title=""
      onSubmit={onNext}
      screenClass="candidate-form-screen personal-screen"
    >
      <div className="photo-box">
        <Camera size={28} />
        <span>
          Supported
          <br />
          formats:
          <br />
          PNG,JPEG
        </span>
      </div>
      <div className="form-grid personal-grid">
        <Input
          label=""
          placeholder="First Name"
          value={personal.firstName}
          onChange={(v) => update("firstName", v)}
          required
        />
        <Input
          label=""
          placeholder="Last Name"
          value={personal.lastName}
          onChange={(v) => update("lastName", v)}
          required
        />
        <Input
          label=""
          placeholder="Mobile Number"
          value={personal.mobile}
          onChange={(v) => update("mobile", v)}
          required
        />
        <Input
          label=""
          placeholder="Email Address"
          type="email"
          value={personal.email}
          onChange={(v) => update("email", v)}
          required
        />
        <Select
          label=""
          placeholder="Gender"
          value={personal.gender}
          onChange={(v) => update("gender", v)}
          options={["Male", "Female", "Prefer Not to Say"]}
          required
        />
        <Input
          label=""
          placeholder="Nationality"
          value={personal.nationality}
          onChange={(v) => update("nationality", v)}
          required
        />
        <Input
          label=""
          placeholder="Date of Birth"
          type="date"
          value={personal.dob}
          onChange={(v) => update("dob", v)}
          required
        />
        <Select
          label=""
          placeholder="Marital Status"
          value={personal.maritalStatus}
          onChange={(v) => update("maritalStatus", v)}
          options={["Married", "Unmarried", "Prefer Not to Say"]}
          required
        />
        <Textarea
          label=""
          placeholder="Address"
          value={personal.address}
          onChange={(v) => update("address", v)}
        />
        <Input
          label=""
          placeholder="State"
          value={personal.state}
          onChange={(v) => update("state", v)}
        />
        <Input
          label=""
          placeholder="City"
          value={personal.city}
          onChange={(v) => update("city", v)}
        />
        <Input
          label=""
          placeholder="ZIP Code"
          value={personal.zipCode}
          onChange={(v) => update("zipCode", v)}
        />
      </div>
    </FormStep>
  );
}
