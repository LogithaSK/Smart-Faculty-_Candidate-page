export interface Department {
  dept: string;
  openings: number;
  color: string;
}

export interface JobDetail {
  position: string;
  positions: string;
  qualifications: string;
  specialization: string;
  salary: string;
  description: string[];
}

export interface VacancyCategory {
  id: string;
  title: string;
  experience: string;
  departments: Department[];
  jobDetail: JobDetail;
}

export const VACANCIES: VacancyCategory[] = [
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
      { dept: "English", openings: 7, color: "red" },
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
        "Assist with research and departmental activities.",
      ],
    },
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
      { dept: "Mathematics", openings: 10, color: "orange" },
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
        "Build lasting relationships with industry partners.",
      ],
    },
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
      { dept: "English", openings: 11, color: "green" },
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
        "Participate in faculty and departmental governance.",
      ],
    },
  },
];

export interface PersonalData {
  firstName: string;
  lastName: string;
  email: string;
  mobileCode: string;
  mobile: string;
  gender: string;
  nationality: string;
  dob: string;
  maritalStatus: string;
  address: string;
  state: string;
  city: string;
  zipCode: string;
}

export interface ProfessionalData {
  highestQualification: string;
  specialization: string;
  experienceYears: string;
  currentEmployer: string;
  currentDesignation: string;
  expectedSalary: string;
  noticePeriod: string;
  resumeLink: string;
  portfolioLink: string;
}

export interface FinalDetailsData {
  workAddress: string;
  aadhaarNumber: string;
  tenthMarks: string;
  twelfthMarks: string;
  ugDetails: string;
  pgDetails: string;
  declaration: boolean;
}

export interface FormData {
  personal: PersonalData;
  professional: ProfessionalData;
  finalDetails: FinalDetailsData;
}

export const initialForm: FormData = {
  personal: {
    firstName: "",
    lastName: "",
    email: "",
    mobileCode: "+91",
    mobile: "",
    gender: "",
    nationality: "Indian",
    dob: "",
    maritalStatus: "",
    address: "",
    state: "Tamil Nadu",
    city: "",
    zipCode: "",
  },
  professional: {
    highestQualification: "",
    specialization: "",
    experienceYears: "",
    currentEmployer: "",
    currentDesignation: "",
    expectedSalary: "",
    noticePeriod: "",
    resumeLink: "",
    portfolioLink: "",
  },
  finalDetails: {
    workAddress: "",
    aadhaarNumber: "",
    tenthMarks: "",
    twelfthMarks: "",
    ugDetails: "",
    pgDetails: "",
    declaration: false,
  },
};
