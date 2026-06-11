import { ArrowLeft } from "lucide-react";
import { Detail } from "../components/ui";
import { VACANCIES } from "../data/vacancies";
import type { VacancyCategory, Department } from "../data/vacancies";

export function JobDescriptionPage({
  selection,
  onBack,
  onApply,
}: {
  selection: { category: VacancyCategory; department: Department } | null;
  onBack: () => void;
  onApply: () => void;
}) {
  const detail = selection?.category?.jobDetail || VACANCIES[0].jobDetail;
  const department = selection?.department?.dept || "CSE";

  return (
    <main className="job-detail-screen">
      <button
        className="back-corner"
        onClick={onBack}
        type="button"
        aria-label="Back to vacancies"
      >
        <ArrowLeft size={16} />
      </button>
      <section className="job-detail-sheet">
        <h1>Job Details</h1>
        <div className="detail-table">
          <Detail label="Name of the position" value={detail.position} />
          <Detail label="Department" value={department} />
          <Detail
            label="Experience"
            value={selection?.category?.experience || "As per role"}
          />
          <Detail label="No of positions available" value={detail.positions} />
          <Detail label="Qualifications" value={detail.qualifications} />
          <Detail label="Specialization" value={detail.specialization} />
          <Detail
            label="Job description"
            value={
              <ul>
                {detail.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            }
          />
          <Detail label="Salary" value={detail.salary} />
        </div>

        <div className="attachment-note">
          <strong>
            BEFORE APPLYING THE JOB, Kindly keep the following attachments ready
          </strong>
          <ul>
            <li>Personal Details</li>
            <li>
              Resume containing the Education Qualification details including
              details of Ph.D(if applicable)
            </li>
            <li>10th Mark Statement</li>
            <li>12th/Diploma Mark Statement</li>
            <li>Aadhaar Card</li>
            <li>Address proof</li>
            <li>Mark sheet of PG, consolidated and Provisional</li>
            <li>Mark sheet of UG, consolidated and Provisional</li>
          </ul>
        </div>

        <div className="center-actions">
          <button className="primary" onClick={onApply} type="button">
            Apply
          </button>
        </div>
      </section>
    </main>
  );
}
