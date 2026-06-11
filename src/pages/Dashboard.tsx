import { VacancyPage } from "./VacancyPage";
import type { VacancyCategory, Department } from "../data/vacancies";

export function Dashboard({
  onSelect,
  submission,
}: {
  onSelect: (category: VacancyCategory, department: Department) => void;
  submission: { refId?: string } | null;
}) {
  return (
    <main>
      <div className="dashboard-heading">
        <h1>Application Dashboard</h1>
        {submission?.refId && <span>Reference ID: {submission.refId}</span>}
      </div>
      <VacancyPage onSelect={onSelect} submitted bannerMode />
    </main>
  );
}
