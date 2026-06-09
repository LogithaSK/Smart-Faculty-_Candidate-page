import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, Lock, Mail, RefreshCw, Search, Send, Upload } from "lucide-react";
import "./styles.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";

function generateCaptcha(length = 6) {
  return Array.from({ length }, () => CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]).join("");
}

const VACANCIES = [
  {
    id: "assistant",
    title: "Assistant Professor",
    experience: "Freshers / 0-1 year experience in academics.",
    departments: [
      { dept: "CSE", openings: 12, color: "green" },
      { dept: "CIVIL", openings: 23, color: "blue" },
      { dept: "EEE", openings: 19, color: "blue" },
      { dept: "ECE", openings: 5, color: "red" },
      { dept: "MECH", openings: 8, color: "green" },
      { dept: "Mechatronics", openings: 14, color: "orange" },
      { dept: "Mathematics", openings: 23, color: "green" },
      { dept: "English", openings: 7, color: "red" }
    ],
    jobDetail: {
      position: "Assistant Professor",
      positions: "12",
      qualifications: "Ph.D. or M.E./M.Tech. with First Class from a reputed university.",
      specialization: "As per department requirement",
      salary: "As per revised AICTE VI Pay Scale. Higher pay for deserving applicants.",
      description: [
        "Develop and deliver course material, curricula, and syllabi.",
        "Guide students toward academic excellence.",
        "Participate in faculty and departmental meetings.",
        "Assist with research and departmental activities."
      ]
    }
  },
  {
    id: "associate",
    title: "Associate Professor",
    experience: "6+ years post Ph.D. experience required.",
    departments: [
      { dept: "CSE", openings: 12, color: "green" },
      { dept: "CIVIL", openings: 23, color: "blue" },
      { dept: "EEE", openings: 12, color: "blue" },
      { dept: "ECE", openings: 5, color: "red" },
      { dept: "Mechatronics", openings: 7, color: "purple" },
      { dept: "Mathematics", openings: 10, color: "orange" }
    ],
    jobDetail: {
      position: "Associate Professor",
      positions: "23",
      qualifications: "Ph.D. in appropriate discipline with first class in UG and PG.",
      specialization: "Structural / Geo-Technical / Environmental or as per department need",
      salary: "As per revised AICTE VI Pay Scale. Higher pay for deserving applicants.",
      description: [
        "Deliver course material and publish research papers.",
        "Conduct and attend workshops and conferences.",
        "Mentor teaching assistants and graduate students.",
        "Build lasting relationships with industry partners."
      ]
    }
  },
  {
    id: "professor",
    title: "Professor",
    experience: "10+ years post Ph.D. experience required.",
    departments: [
      { dept: "CSE", openings: 12, color: "green" },
      { dept: "Mechatronics", openings: 16, color: "blue" },
      { dept: "Physics", openings: 15, color: "blue" },
      { dept: "Chemistry", openings: 23, color: "orange" },
      { dept: "Mathematics", openings: 9, color: "purple" },
      { dept: "English", openings: 11, color: "green" }
    ],
    jobDetail: {
      position: "Professor",
      positions: "15",
      qualifications: "Ph.D. in appropriate discipline from a reputed institute.",
      specialization: "As per department requirement",
      salary: "As per revised AICTE VI Pay Scale. Higher pay for deserving applicants.",
      description: [
        "Guide research and supervise Ph.D. scholars.",
        "Lead curriculum planning and academic quality initiatives.",
        "Publish in peer reviewed journals.",
        "Participate in faculty and departmental governance."
      ]
    }
  }
];

const initialForm = {
  personal: {
    firstName: "", lastName: "", email: "", mobileCode: "+91", mobile: "",
    gender: "", nationality: "Indian", dob: "", maritalStatus: "", address: "",
    state: "Tamil Nadu", city: "", zipCode: ""
  },
  professional: {
    highestQualification: "", specialization: "", experienceYears: "",
    currentEmployer: "", currentDesignation: "", expectedSalary: "", noticePeriod: "",
    resumeLink: "", portfolioLink: ""
  },
  finalDetails: {
    workAddress: "", aadhaarNumber: "", tenthMarks: "", twelfthMarks: "",
    ugDetails: "", pgDetails: "", declaration: false
  }
};

function Header({ onHome }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={onHome} type="button" aria-label="Go to vacancy page">
        <Logo />
        <span>
          <strong>Chennai Institute of Technology</strong>
          <small>(Autonomous)</small>
        </span>
      </button>
      <label className="search">
        <Search size={16} />
        <input placeholder="Search" />
      </label>
    </header>
  );
}

function Logo() {
  return (
    <span className="brand-logo">
      <span>CHENNAI</span>
      <span>INSTITUTE OF</span>
      <span>TECHNOLOGY</span>
    </span>
  );
}

function VacancyPage({ onSelect, submitted, bannerMode = false }) {
  const [filter, setFilter] = React.useState("");
  return (
    <main className={bannerMode ? "vacancy vacancy-banner" : "vacancy"}>
      {!bannerMode && <h1>Application Dashboard</h1>}
      {submitted && <div className="status"><CheckCircle2 size={18} />Form has been submitted.</div>}
      {!bannerMode && (
        <label className="filter">
          <input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Filter by fields..." />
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
                <button className="job-card" key={`${category.id}-${department.dept}`} onClick={() => onSelect(category, department)} type="button">
                  <span className={`badge ${department.color}`}>{department.openings} Openings</span>
                  <strong>{department.dept}</strong>
                  <span className="more">More details <ArrowRight size={15} /></span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}

function JobDescriptionPage({ selection, onBack, onApply }) {
  const detail = selection?.category?.jobDetail || VACANCIES[0].jobDetail;
  const department = selection?.department?.dept || "CSE";
  return (
    <main className="job-detail-screen">
      <button className="back-corner" onClick={onBack} type="button" aria-label="Back to vacancies"><ArrowLeft size={16} /></button>
      <section className="job-detail-sheet">
        <h1>Job Details</h1>
        <div className="detail-table">
          <Detail label="Name of the position" value={detail.position} />
          <Detail label="Department" value={department} />
          <Detail label="Experience" value={selection?.category?.experience || "As per role"} />
          <Detail label="No of positions available" value={detail.positions} />
          <Detail label="Qualifications" value={detail.qualifications} />
          <Detail label="Specialization" value={detail.specialization} />
          <Detail label="Job description" value={<ul>{detail.description.map((item) => <li key={item}>{item}</li>)}</ul>} />
          <Detail label="Salary" value={detail.salary} />
        </div>
        <div className="attachment-note">
          <strong>BEFORE APPLYING THE JOB, Kindly keep the following attachments ready</strong>
          <ul>
            <li>Personal Details</li>
            <li>Resume containing the Education Qualification details including details of Ph.D(if applicable)</li>
            <li>10th Mark Statement</li>
            <li>12th/Diploma Mark Statement</li>
            <li>Aadhaar Card</li>
            <li>Address proof</li>
            <li>Mark sheet of PG, consolidated and Provisional</li>
            <li>Mark sheet of UG, consolidated and Provisional</li>
          </ul>
        </div>
        <div className="center-actions">
          <button className="primary" onClick={onApply} type="button">Apply</button>
        </div>
      </section>
    </main>
  );
}

function LoginPage({ onBack, onLogin }) {
  const [email, setEmail] = React.useState("");
  const [captcha, setCaptcha] = React.useState(() => generateCaptcha());
  const [captchaInput, setCaptchaInput] = React.useState("");
  const [error, setError] = React.useState("");
  async function submit(event) {
    event.preventDefault();
    setError("");
    if (captchaInput.trim() !== captcha) {
      setError("Invalid captcha.");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      return;
    }
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (!response.ok) throw new Error("Unable to login. Check backend connection.");
      onLogin(await response.json());
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="login-aside">
          <Logo />
          <div className="candidate-copy">
            <strong>Dear Candidate,</strong>
            <p>Welcome to CIT CAREERS</p>
            <strong>New Users:</strong>
            <p>Login with your personal email id for new registration</p>
            <strong>Existing Users:</strong>
            <p>Login with username(Email ID)</p>
          </div>
        </div>
        <div className="login-form">
          <div className="login-title">Login</div>
          <label>Email ID
            <span className="icon-input"><Mail size={14} /><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter Email ID" /></span>
          </label>
          <label>Captcha<span className="required">*</span>
            <span className="icon-input"><Lock size={14} /><input required value={captchaInput} onChange={(event) => setCaptchaInput(event.target.value)} placeholder="Enter below captcha" /></span>
          </label>
          <div className="captcha-row">
            <strong>{captcha}</strong>
            <button type="button" onClick={() => setCaptcha(generateCaptcha())} aria-label="Refresh captcha"><RefreshCw size={14} /></button>
          </div>
          {error && <p className="error">{error}</p>}
          <button className="primary login-submit" type="submit"><Lock size={13} />Login</button>
          <button className="link-muted" onClick={onBack} type="button">Back</button>
        </div>
      </form>
    </main>
  );
}

function PersonalDetailsForm({ form, setForm, onNext }) {
  const personal = form.personal;
  const update = (key, value) => setForm((current) => ({ ...current, personal: { ...current.personal, [key]: value } }));
  return (
    <FormStep title="" step={1} onSubmit={onNext} screenClass="candidate-form-screen personal-screen">
      <div className="photo-box"><Camera size={28} /><span>Supported<br />formats:<br />PNG,JPEG</span></div>
      <div className="form-grid personal-grid">
        <Input label="" placeholder="First Name" value={personal.firstName} onChange={(v) => update("firstName", v)} required />
        <Input label="" placeholder="Last Name" value={personal.lastName} onChange={(v) => update("lastName", v)} required />
        <Input label="" placeholder="Mobile Number" value={personal.mobile} onChange={(v) => update("mobile", v)} required />
        <Input label="" placeholder="Email Address" type="email" value={personal.email} onChange={(v) => update("email", v)} required />
        <Select label="" placeholder="Gender" value={personal.gender} onChange={(v) => update("gender", v)} options={["Male", "Female", "Prefer Not to Say"]} required />
        <Input label="" placeholder="Nationality" value={personal.nationality} onChange={(v) => update("nationality", v)} required />
        <Input label="" placeholder="Date of Birth" type="date" value={personal.dob} onChange={(v) => update("dob", v)} required />
        <Select label="" placeholder="Marital Status" value={personal.maritalStatus} onChange={(v) => update("maritalStatus", v)} options={["Married", "Unmarried", "Prefer Not to Say"]} required />
        <Textarea label="" placeholder="Address" value={personal.address} onChange={(v) => update("address", v)} />
        <Input label="" placeholder="State" value={personal.state} onChange={(v) => update("state", v)} />
        <Input label="" placeholder="City" value={personal.city} onChange={(v) => update("city", v)} />
        <Input label="" placeholder="ZIP Code" value={personal.zipCode} onChange={(v) => update("zipCode", v)} />
      </div>
    </FormStep>
  );
}

function ProfessionalDetailsForm({ form, setForm, onBack, onNext }) {
  const professional = form.professional;
  const update = (key, value) => setForm((current) => ({ ...current, professional: { ...current.professional, [key]: value } }));
  return (
    <FormStep title="" step={2} onSubmit={onNext} onBack={onBack} screenClass="candidate-form-screen upload-screen">
      <DocumentUploadLayout />
      <div className="professional-strip">
        <Input label="" placeholder="Highest Qualification" value={professional.highestQualification} onChange={(v) => update("highestQualification", v)} required />
        <Input label="" placeholder="Specialization" value={professional.specialization} onChange={(v) => update("specialization", v)} required />
        <Input label="" placeholder="Experience Years" type="number" value={professional.experienceYears} onChange={(v) => update("experienceYears", v)} required />
        <Input label="" placeholder="Current Employer" value={professional.currentEmployer} onChange={(v) => update("currentEmployer", v)} />
        <Input label="" placeholder="Current Designation" value={professional.currentDesignation} onChange={(v) => update("currentDesignation", v)} />
        <Input label="" placeholder="Expected Salary" value={professional.expectedSalary} onChange={(v) => update("expectedSalary", v)} />
      </div>
    </FormStep>
  );
}

function DocumentUploadLayout() {
  const docs = [
    ["RESUME", true],
    ["10th Mark Statement"],
    ["12th Mark Statement"],
    ["Aadhaar Card"],
    ["Mark sheet of UG.consolidated and Provisional"],
    ["ID Card"],
    ["Mark sheet of PG.consolidated and Provisional"]
  ];
  return (
    <div className="upload-layout">
      {docs.map(([label, full]) => (
        <div className={full ? "upload-item full" : "upload-item"} key={label}>
          <p>{label}</p>
          <label className="drop-zone">
            <input type="file" multiple />
            <span><Upload size={18} /></span>
            <strong>Drag &amp; Drop or <em>choose file{label === "ID Card" ? "s" : ""}</em> to upload</strong>
            <small>Supported formats : Jpeg, pdf</small>
          </label>
        </div>
      ))}
    </div>
  );
}

function FinalDetailsForm({ form, setForm, onBack, onSubmit, submitting }) {
  const details = form.finalDetails;
  const update = (key, value) => setForm((current) => ({ ...current, finalDetails: { ...current.finalDetails, [key]: value } }));
  return (
    <FormStep title="Pls Fill out the rest of the details" step={3} onSubmit={onSubmit} onBack={onBack} submitText={submitting ? "Submitting..." : "Submit"} screenClass="candidate-form-screen final-screen">
      <div className="form-grid final-grid">
        <Textarea label="" placeholder="Work place address 2" value={details.workAddress} onChange={(v) => update("workAddress", v)} required />
        <Input label="" placeholder="Aadhaar Number" value={details.aadhaarNumber} onChange={(v) => update("aadhaarNumber", v)} required />
        <Input label="" placeholder="10th Mark Statement Details" value={details.tenthMarks} onChange={(v) => update("tenthMarks", v)} />
        <Input label="" placeholder="12th / Diploma Mark Statement Details" value={details.twelfthMarks} onChange={(v) => update("twelfthMarks", v)} />
        <Textarea label="" placeholder="UG consolidated and provisional details" value={details.ugDetails} onChange={(v) => update("ugDetails", v)} />
        <Textarea label="" placeholder="PG consolidated and provisional details" value={details.pgDetails} onChange={(v) => update("pgDetails", v)} />
      </div>
      <label className="check-row">
        <input type="checkbox" checked={details.declaration} onChange={(event) => update("declaration", event.target.checked)} required />
        I declare that all details provided are true to the best of my knowledge.
      </label>
    </FormStep>
  );
}

function Dashboard({ onSelect, submission }) {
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

function FormStep({ title, children, onSubmit, onBack, submitText = "Next", screenClass = "page-shell" }) {
  return (
    <main className={screenClass}>
      <section className="panel">
        {title && <h1>{title}</h1>}
        <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
          {children}
          <div className="actions">
            {onBack && <button className="secondary" onClick={onBack} type="button"><ArrowLeft size={16} />Back</button>}
            <button className="primary" type="submit">{submitText} {submitText === "Submit" ? <Send size={16} /> : <ArrowRight size={16} />}</button>
          </div>
        </form>
      </section>
    </main>
  );
}

function Detail({ label, value, wide }) {
  return <div className={wide ? "detail wide" : "detail"}><span>{label}</span><b>:</b><strong>{value}</strong></div>;
}

function Input({ label, value, onChange, type = "text", required = false, placeholder }) {
  return <label>{label}<input required={required} type={type} value={value} placeholder={placeholder || label} onChange={(event) => onChange(event.target.value)} /></label>;
}

function Textarea({ label, value, onChange, required = false, placeholder }) {
  return <label className="wide-field">{label}<textarea required={required} value={value} placeholder={placeholder || label} onChange={(event) => onChange(event.target.value)} /></label>;
}

function Select({ label, value, onChange, options, required, placeholder }) {
  return (
    <label>{label}
      <select required={required} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{placeholder || "Select"}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function App() {
  const [page, setPage] = React.useState("vacancy");
  const [selection, setSelection] = React.useState(null);
  const [session, setSession] = React.useState(null);
  const [form, setForm] = React.useState(initialForm);
  const [submission, setSubmission] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(false);

  function selectVacancy(category, department) {
    setSelection({ category, department });
    setPage("description");
  }

  async function submitApplication() {
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE}/api/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.token || ""}`
        },
        body: JSON.stringify({
          vacancy: {
            categoryId: selection.category.id,
            position: selection.category.title,
            department: selection.department.dept
          },
          ...form
        })
      });
      if (!response.ok) throw new Error("Application submission failed.");
      const data = await response.json();
      setSubmission(data);
      setPage("dashboard");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Header onHome={() => setPage(submission ? "dashboard" : "vacancy")} />
      {page === "vacancy" && <VacancyPage onSelect={selectVacancy} />}
      {page === "description" && <JobDescriptionPage selection={selection} onBack={() => setPage("vacancy")} onApply={() => setPage("login")} />}
      {page === "login" && <LoginPage onBack={() => setPage("description")} onLogin={(data) => { setSession(data); setForm((current) => ({ ...current, personal: { ...current.personal, email: data.user.email } })); setPage("personal"); }} />}
      {page === "personal" && <PersonalDetailsForm form={form} setForm={setForm} onNext={() => setPage("professional")} />}
      {page === "professional" && <ProfessionalDetailsForm form={form} setForm={setForm} onBack={() => setPage("personal")} onNext={() => setPage("final")} />}
      {page === "final" && <FinalDetailsForm form={form} setForm={setForm} onBack={() => setPage("professional")} onSubmit={submitApplication} submitting={submitting} />}
      {page === "dashboard" && <Dashboard onSelect={selectVacancy} submission={submission} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
