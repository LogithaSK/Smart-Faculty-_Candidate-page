import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { VACANCIES } from "../data/vacancies";
import type { VacancyCategory, Department } from "../data/vacancies";

export function VacancyPage({
  onSelect,
  submitted,
  bannerMode = false,
}: {
  onSelect: (category: VacancyCategory, department: Department) => void;
  submitted?: boolean;
  bannerMode?: boolean;
}) {
  const [filter, setFilter] = React.useState("");

  return (
    <main className={bannerMode ? "vacancy vacancy-banner" : "vacancy"}>
      {!bannerMode && <h1>Application Dashboard</h1>}
      {submitted && (
        <div className="status">
          <CheckCircle2 size={18} />
          Form has been submitted.
        </div>
      )}
      {!bannerMode && (
        <label className="filter">
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter by fields..."
          />
        </label>
      )}
      {VACANCIES.map((category) => {
        const departments = category.departments.filter((item) =>
          item.dept.toLowerCase().includes(filter.toLowerCase())
        );
        if (!departments.length) return null;
        return (
          <section className="vacancy-section" key={category.id}>
            <h2>{category.title}</h2>
            <p>{category.experience}</p>
            <div className="cards-row">
              {departments.map((department) => (
                <button
                  className="job-card"
                  key={`${category.id}-${department.dept}`}
                  onClick={() => onSelect(category, department)}
                  type="button"
                >
                  <span className={`badge ${department.color}`}>
                    {department.openings} Openings
                  </span>
                  <strong>{department.dept}</strong>
                  <span className="more">
                    More details <ArrowRight size={15} />
                  </span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
