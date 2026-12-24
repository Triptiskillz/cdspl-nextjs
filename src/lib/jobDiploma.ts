// "Job + Diploma Program" copy for Polytechnic course pages, from elect.docx and mechanical.docx (Dec 2026).
// Keyed by "category/course", like `courseDocs` in jobDegree.ts. A course listed here gets the
// Job + Diploma layout (components/JobDiplomaSections.tsx) instead of the sample outcomes/syllabus.
import type { Step } from "./jobDegree";

export type DiplomaDoc = {
  eyebrow: string;
  motto: string;
  /** Hero title: plain lead + highlighted tail. */
  heroTitle: [string, string];
  heroIntro: string;
  intro: string[];
  callout: string;
  about: string[];
  overview: [label: string, value: string][];
  /** Shown in the sidebar card. */
  earnings: string;
  stepsIntro: string;
  steps: Step[];
  why: Step[];
  training: { title: [string, string]; intro: string[]; areas: string[]; note: string };
  jobs: { intro: string; roles: string[]; sectors: string[]; note: string };
  partners: { title: string; text: string[]; listTitle: string; points: string[] }[];
  eligibility: { intro: string; points: string[]; note: string };
  faqs: { q: string; a: string }[];
  closing: { title: string; question: string; text: string };
};

export const diplomaDocs: Record<string, DiplomaDoc> = {
  "polytechnic/diploma-in-electrical-engineering": {
    eyebrow: "Job + Diploma Program",
    motto: "Earn While You Learn | Work While You Study | Build Your Future",
    heroTitle: ["Diploma in Electrical Engineering —", "Earn While You Learn"],
    heroIntro: "Start your electrical engineering career with a job and a diploma together!",
    intro: [
      "MySkillsversity brings you an opportunity to pursue a 3-year Diploma in Electrical Engineering through an industry-integrated Work Integrated Learning Program (WILP).",
      "Our Job + Diploma Program is specially designed for candidates who want to continue their technical education while gaining practical industrial experience and earning a monthly stipend/salary from Day 1 of joining.",
      "Through our collaborations with UGC-Recognized University Partners and Industry Partners, candidates get an opportunity to combine academic learning with real-world workplace experience.",
      "Under this integrated learning model, candidates can work in an industry, receive a monthly stipend/salary, and pursue their Diploma in Electrical Engineering simultaneously. Candidates can also manage their course fees through their monthly earnings, making technical education more financially manageable.",
    ],
    callout: "Don't just study for a job. Start working while you study!",
    about: [
      "The Job + Diploma Program in Electrical Engineering is an integrated education and employment initiative that connects academic learning with practical industry exposure. It allows candidates to pursue a three-year Polytechnic Diploma in Electrical Engineering while working with our associated Industry Partners.",
      "Our University Partners facilitate the academic pathway for the diploma program, while Industry Partners provide opportunities for practical training, workplace learning, and professional development.",
      "Candidates get an opportunity to understand electrical systems, industrial equipment, power distribution, electrical maintenance, and various industrial operations through practical workplace exposure.",
      "Unlike the traditional education model, where students focus only on classroom learning, this program provides an opportunity to learn, work, and earn simultaneously.",
    ],
    overview: [
      ["Program Name", "Job + Diploma Program"],
      ["Course", "Polytechnic – Diploma in Electrical Engineering"],
      ["Program Duration", "3 Years"],
      ["Program Model", "Work Integrated Learning Program (WILP)"],
      ["Academic Partners", "UGC-Recognized University Partners"],
      ["Industry Partners", "Associated Industrial Organizations"],
      ["Employment", "Industry-Based Job / Practical Training"],
      ["Monthly Earnings", "₹15,000 – ₹20,000 per month"],
      ["Earning Start", "From Day 1 of Joining"],
      ["Course Fee", "Can be managed through monthly earnings"],
      ["Learning Approach", "Academic + Practical Industry Exposure"],
    ],
    earnings: "₹15,000 – ₹20,000 / month",
    stepsIntro:
      "The program follows an integrated learning model where candidates pursue academic education alongside industry employment and practical training.",
    steps: [
      {
        title: "Registration & Career Counselling",
        text: "Interested candidates register with MySkillsversity. Our team provides complete information about the program, eligibility criteria, academic partners, industry opportunities, and admission process.",
      },
      {
        title: "Selection & Documentation",
        text: "Candidates participate in the applicable screening and selection process. Selected candidates complete the required academic and employment documentation.",
      },
      {
        title: "Job Joining with Industry Partners",
        text: "After selection, candidates get an opportunity to join our associated Industry Partners in relevant electrical engineering and industrial operations-related roles.",
      },
      {
        title: "Start Earning from Day 1",
        text: "Candidates receive a monthly stipend/salary from the date of joining, as per the employment structure and applicable terms of the respective Industry Partner.",
      },
      {
        title: "Start Your Diploma Program",
        text: "Alongside their job, candidates pursue a three-year Diploma in Electrical Engineering through the designated academic partner.",
      },
      {
        title: "Pay Course Fees Through Your Earnings",
        text: "Candidates can utilize their monthly stipend/salary to manage their diploma course fees according to the applicable fee structure and payment schedule.",
      },
      {
        title: "Academic Learning + Practical Experience",
        text: "Candidates continue their academic studies while gaining practical exposure to electrical systems, industrial equipment, power distribution, electrical maintenance, and workplace practices.",
      },
      {
        title: "Complete Your Diploma & Gain Industry Experience",
        text: "After fulfilling the academic requirements, candidates receive their diploma qualification from the respective awarding institution and build their professional profile with relevant industry experience.",
      },
    ],
    why: [
      {
        title: "Earn While You Learn",
        text: "Start earning from Day 1 of joining while continuing your technical education. Candidates receive a monthly stipend/salary as per applicable employment terms.",
      },
      {
        title: "Job + Education Together",
        text: "No need to choose between education and work. The program provides an opportunity to pursue a Diploma in Electrical Engineering alongside employment.",
      },
      {
        title: "UGC-Recognized University Partners",
        text: "Academic opportunities are facilitated through our UGC-Recognized University Partners, subject to the specific institution's applicable recognition, authorization, and program eligibility.",
      },
      {
        title: "Practical Industry Exposure",
        text: "Get an opportunity to work with associated Industry Partners and understand real industrial electrical systems, equipment, maintenance, and technical operations.",
      },
      {
        title: "Manage Course Fees Through Salary",
        text: "Candidates can use their monthly earnings to pay their course fees, helping reduce financial dependency on their families.",
      },
      {
        title: "Industry-Oriented Learning",
        text: "Develop technical knowledge and practical skills relevant to electrical engineering, power systems, manufacturing, and industrial operations.",
      },
      {
        title: "Professional Development",
        text: "Along with technical education, candidates develop communication, teamwork, discipline, workplace management, and problem-solving skills.",
      },
    ],
    training: {
      title: ["Learn electrical engineering.", "Experience real industrial operations."],
      intro: [
        "One of the key advantages of this program is the opportunity to gain practical experience through our associated Industry Partners. Candidates get exposure to real industrial environments and learn how electrical engineering concepts are applied in day-to-day operations.",
        "Depending on the assigned role and industry, practical exposure may include:",
      ],
      areas: [
        "Electrical Equipment Operations",
        "Industrial Electrical Maintenance",
        "Electrical Panel Installation",
        "Motor Operations and Maintenance",
        "Electrical Wiring and Installation",
        "Power Distribution Systems",
        "Electrical Troubleshooting",
        "Electrical Testing and Inspection",
        "Industrial Automation",
        "Control Panel Operations",
        "Preventive Maintenance",
        "Industrial Safety Practices",
        "Energy Management",
        "Electrical Equipment Monitoring",
      ],
      note: "This practical exposure helps candidates understand electrical systems and develop job-related technical competencies.",
    },
    jobs: {
      intro:
        "Through our Industry Partner network, candidates may get opportunities in different electrical engineering and technical departments.",
      roles: [
        "Electrical Trainee",
        "Electrical Technician",
        "Maintenance Technician",
        "Electrical Panel Technician",
        "Production Technician",
        "Electrical Maintenance Trainee",
        "Industrial Electrician Trainee",
        "Quality Inspection Trainee",
        "Electrical Operations Trainee",
        "Plant Maintenance Trainee",
        "Technical Support Trainee",
        "Utility Operations Trainee",
      ],
      sectors: [
        "Electrical Manufacturing",
        "Electronics Manufacturing",
        "Automobile Manufacturing",
        "Power & Energy",
        "Electrical Equipment Manufacturing",
        "Industrial Automation",
        "Manufacturing Industries",
        "Engineering & Fabrication",
        "Infrastructure & Construction",
        "Renewable Energy",
        "Industrial Maintenance",
        "Electrical Components Manufacturing",
      ],
      note: "Job roles, industry allocation, location, and employment terms depend on candidate eligibility, selection, and employer requirements.",
    },
    partners: [
      {
        title: "Academic Partners – University Partners",
        text: [
          "MySkillsversity collaborates with UGC-Recognized University Partners to facilitate academic learning opportunities for eligible candidates.",
          "Our academic partnership model focuses on providing candidates with access to structured diploma education alongside their professional journey.",
        ],
        listTitle: "Responsibilities may include",
        points: [
          "Academic Program Delivery",
          "Admission & Enrolment",
          "Curriculum & Study Materials",
          "Academic Assessments",
          "Examination Process",
          "Diploma Awarding, subject to successful completion",
        ],
      },
      {
        title: "Industry Partners – Practical Learning & Employment",
        text: [
          "Our Industry Partners provide opportunities for candidates to gain practical workplace exposure and develop industry-relevant electrical engineering skills.",
        ],
        listTitle: "Responsibilities may include",
        points: [
          "Job Opportunities",
          "Practical Industrial Training",
          "Workplace Learning",
          "Technical Skill Development",
          "Industry Exposure",
          "Professional Work Environment",
          "Monthly Stipend/Salary, as per applicable employment terms",
        ],
      },
      {
        title: "MySkillsversity – Program Facilitation & Career Support",
        text: ["MySkillsversity acts as a bridge between candidates, academic partners, and industry partners."],
        listTitle: "Our role includes",
        points: [
          "Candidate Registration & Counselling",
          "Academic and Career Guidance",
          "Admission Coordination",
          "Industry Opportunity Coordination",
          "Documentation Support",
          "Program Coordination",
          "Candidate Assistance During the Program",
        ],
      },
    ],
    eligibility: {
      intro:
        "Candidates interested in the Job + Diploma Program in Electrical Engineering should meet the eligibility requirements prescribed by the respective academic and industry partners.",
      points: [
        "Candidates who have completed Class 10th/12th.",
        "Candidates with an ITI qualification may also be eligible, subject to applicable admission criteria.",
        "Candidates should have an interest in Electrical Engineering.",
        "Candidates should be willing to work and study simultaneously.",
        "Candidates should be comfortable working in an industrial environment.",
        "Candidates should be willing to work at the designated industry location.",
      ],
      note: "Final eligibility, admission, and employment selection will be subject to the applicable norms of the respective academic institution and industry partner.",
    },
    faqs: [
      {
        q: "What is the Job + Diploma Program in Electrical Engineering?",
        a: "The Job + Diploma Program is an integrated learning opportunity where candidates can pursue a three-year Diploma in Electrical Engineering while working with an associated Industry Partner.",
      },
      {
        q: "What is the duration of the program?",
        a: "The Diploma in Electrical Engineering program is for three years, subject to the academic institution's regulations.",
      },
      {
        q: "Will candidates receive a salary or stipend during the program?",
        a: "Yes. Selected candidates receive a monthly stipend/salary from Day 1 of joining, as per the applicable employment terms of the respective Industry Partner.",
      },
      {
        q: "Can candidates study and work simultaneously?",
        a: "Yes. The program is designed to combine academic learning with practical industrial experience.",
      },
      {
        q: "How will candidates pay their course fees?",
        a: "Candidates can manage their course fees through their monthly stipend/salary according to the applicable fee payment schedule.",
      },
      {
        q: "Who provides the Diploma qualification?",
        a: "The diploma qualification is provided by the respective academic awarding institution, subject to successful completion of all academic requirements.",
      },
      {
        q: "Are practical training opportunities provided?",
        a: "Yes. Associated Industry Partners provide opportunities for practical training and workplace exposure as per the assigned role and program structure.",
      },
      {
        q: "What is the benefit of this program compared to a regular diploma?",
        a: "Candidates get an opportunity to combine academic education, monthly earnings, and practical industry experience instead of focusing only on classroom education.",
      },
      {
        q: "Can 10th-pass students apply?",
        a: "Yes, candidates who have completed Class 10th may apply, subject to the admission eligibility criteria of the respective academic partner.",
      },
      {
        q: "Will candidates get a job after completing the diploma?",
        a: "Candidates gain relevant work experience during the program. Further career opportunities depend on their performance, skills, experience, employer requirements, and selection process.",
      },
    ],
    closing: {
      title: "Your Education. Your Job. Your Career.",
      question: "Ready to start your electrical engineering career?",
      text: "Start your electrical engineering career with MySkillsversity. Talk to our counsellors about eligibility, industry opportunities and admission.",
    },
  },
  // Copied from Electrical (mechanical.docx). Training areas, roles and sectors are a draft: verify with the academic team.
  "polytechnic/diploma-in-mechanical-engineering": {
    eyebrow: "Job + Diploma Program",
    motto: "Earn While You Learn | Work While You Study | Build Your Future",
    heroTitle: ["Diploma in Mechanical Engineering —", "Earn While You Learn"],
    heroIntro: "Start your mechanical engineering career with a job and a diploma together!",
    intro: [
      "MySkillsversity brings you an opportunity to pursue a 3-year Diploma in Mechanical Engineering through an industry-integrated Work Integrated Learning Program (WILP).",
      "Our Job + Diploma Program is specially designed for candidates who want to continue their technical education while gaining practical industrial experience and earning a monthly stipend/salary from Day 1 of joining.",
      "Through our collaborations with UGC-Recognized University Partners and Industry Partners, candidates get an opportunity to combine academic learning with real-world workplace experience.",
      "Under this integrated learning model, candidates can work in an industry, receive a monthly stipend/salary, and pursue their Diploma in Mechanical Engineering simultaneously. Candidates can also manage their course fees through their monthly earnings, making technical education more financially manageable.",
    ],
    callout: "Don't just study for a job. Start working while you study!",
    about: [
      "The Job + Diploma Program in Mechanical Engineering is an integrated education and employment initiative that connects academic learning with practical industry exposure. It allows candidates to pursue a three-year Polytechnic Diploma in Mechanical Engineering while working with our associated Industry Partners.",
      "Our University Partners facilitate the academic pathway for the diploma program, while Industry Partners provide opportunities for practical training, workplace learning, and professional development.",
      "Candidates get an opportunity to understand mechanical systems, industrial machinery, manufacturing processes, machine maintenance, and various industrial operations through practical workplace exposure.",
      "Unlike the traditional education model, where students focus only on classroom learning, this program provides an opportunity to learn, work, and earn simultaneously.",
    ],
    overview: [
      ["Program Name", "Job + Diploma Program"],
      ["Course", "Polytechnic – Diploma in Mechanical Engineering"],
      ["Program Duration", "3 Years"],
      ["Program Model", "Work Integrated Learning Program (WILP)"],
      ["Academic Partners", "UGC-Recognized University Partners"],
      ["Industry Partners", "Associated Industrial Organizations"],
      ["Employment", "Industry-Based Job / Practical Training"],
      ["Monthly Earnings", "₹15,000 – ₹20,000 per month"],
      ["Earning Start", "From Day 1 of Joining"],
      ["Course Fee", "Can be managed through monthly earnings"],
      ["Learning Approach", "Academic + Practical Industry Exposure"],
    ],
    earnings: "₹15,000 – ₹20,000 / month",
    stepsIntro:
      "The program follows an integrated learning model where candidates pursue academic education alongside industry employment and practical training.",
    steps: [
      {
        title: "Registration & Career Counselling",
        text: "Interested candidates register with MySkillsversity. Our team provides complete information about the program, eligibility criteria, academic partners, industry opportunities, and admission process.",
      },
      {
        title: "Selection & Documentation",
        text: "Candidates participate in the applicable screening and selection process. Selected candidates complete the required academic and employment documentation.",
      },
      {
        title: "Job Joining with Industry Partners",
        text: "After selection, candidates get an opportunity to join our associated Industry Partners in relevant mechanical engineering and industrial operations-related roles.",
      },
      {
        title: "Start Earning from Day 1",
        text: "Candidates receive a monthly stipend/salary from the date of joining, as per the employment structure and applicable terms of the respective Industry Partner.",
      },
      {
        title: "Start Your Diploma Program",
        text: "Alongside their job, candidates pursue a three-year Diploma in Mechanical Engineering through the designated academic partner.",
      },
      {
        title: "Pay Course Fees Through Your Earnings",
        text: "Candidates can utilize their monthly stipend/salary to manage their diploma course fees according to the applicable fee structure and payment schedule.",
      },
      {
        title: "Academic Learning + Practical Experience",
        text: "Candidates continue their academic studies while gaining practical exposure to mechanical systems, industrial machinery, manufacturing processes, machine maintenance, and workplace practices.",
      },
      {
        title: "Complete Your Diploma & Gain Industry Experience",
        text: "After fulfilling the academic requirements, candidates receive their diploma qualification from the respective awarding institution and build their professional profile with relevant industry experience.",
      },
    ],
    why: [
      {
        title: "Earn While You Learn",
        text: "Start earning from Day 1 of joining while continuing your technical education. Candidates receive a monthly stipend/salary as per applicable employment terms.",
      },
      {
        title: "Job + Education Together",
        text: "No need to choose between education and work. The program provides an opportunity to pursue a Diploma in Mechanical Engineering alongside employment.",
      },
      {
        title: "UGC-Recognized University Partners",
        text: "Academic opportunities are facilitated through our UGC-Recognized University Partners, subject to the specific institution's applicable recognition, authorization, and program eligibility.",
      },
      {
        title: "Practical Industry Exposure",
        text: "Get an opportunity to work with associated Industry Partners and understand real industrial machinery, equipment, maintenance, and technical operations.",
      },
      {
        title: "Manage Course Fees Through Salary",
        text: "Candidates can use their monthly earnings to pay their course fees, helping reduce financial dependency on their families.",
      },
      {
        title: "Industry-Oriented Learning",
        text: "Develop technical knowledge and practical skills relevant to mechanical engineering, machine design, manufacturing, and industrial operations.",
      },
      {
        title: "Professional Development",
        text: "Along with technical education, candidates develop communication, teamwork, discipline, workplace management, and problem-solving skills.",
      },
    ],
    training: {
      title: ["Learn mechanical engineering.", "Experience real industrial operations."],
      intro: [
        "One of the key advantages of this program is the opportunity to gain practical experience through our associated Industry Partners. Candidates get exposure to real industrial environments and learn how mechanical engineering concepts are applied in day-to-day operations.",
        "Depending on the assigned role and industry, practical exposure may include:",
      ],
      areas: [
        "Machine Operations",
        "Industrial Mechanical Maintenance",
        "Machine Installation and Assembly",
        "Pump and Compressor Maintenance",
        "Welding and Fabrication",
        "Lathe, Milling and Drilling Operations",
        "Mechanical Troubleshooting",
        "Quality Testing and Inspection",
        "Industrial Automation",
        "CNC Machine Operations",
        "Preventive Maintenance",
        "Industrial Safety Practices",
        "Tool and Equipment Handling",
        "Machine Condition Monitoring",
      ],
      note: "This practical exposure helps candidates understand mechanical systems and develop job-related technical competencies.",
    },
    jobs: {
      intro:
        "Through our Industry Partner network, candidates may get opportunities in different mechanical engineering and technical departments.",
      roles: [
        "Mechanical Trainee",
        "Mechanical Technician",
        "Maintenance Technician",
        "Machine Operator Trainee",
        "Production Technician",
        "Mechanical Maintenance Trainee",
        "CNC Operator Trainee",
        "Quality Inspection Trainee",
        "Assembly Line Trainee",
        "Plant Maintenance Trainee",
        "Technical Support Trainee",
        "Utility Operations Trainee",
      ],
      sectors: [
        "Mechanical Components Manufacturing",
        "Heavy Machinery Manufacturing",
        "Automobile Manufacturing",
        "Power & Energy",
        "Industrial Equipment Manufacturing",
        "Industrial Automation",
        "Manufacturing Industries",
        "Engineering & Fabrication",
        "Infrastructure & Construction",
        "Steel & Metal Processing",
        "Industrial Maintenance",
        "Auto Components Manufacturing",
      ],
      note: "Job roles, industry allocation, location, and employment terms depend on candidate eligibility, selection, and employer requirements.",
    },
    partners: [
      {
        title: "Academic Partners – University Partners",
        text: [
          "MySkillsversity collaborates with UGC-Recognized University Partners to facilitate academic learning opportunities for eligible candidates.",
          "Our academic partnership model focuses on providing candidates with access to structured diploma education alongside their professional journey.",
        ],
        listTitle: "Responsibilities may include",
        points: [
          "Academic Program Delivery",
          "Admission & Enrolment",
          "Curriculum & Study Materials",
          "Academic Assessments",
          "Examination Process",
          "Diploma Awarding, subject to successful completion",
        ],
      },
      {
        title: "Industry Partners – Practical Learning & Employment",
        text: [
          "Our Industry Partners provide opportunities for candidates to gain practical workplace exposure and develop industry-relevant mechanical engineering skills.",
        ],
        listTitle: "Responsibilities may include",
        points: [
          "Job Opportunities",
          "Practical Industrial Training",
          "Workplace Learning",
          "Technical Skill Development",
          "Industry Exposure",
          "Professional Work Environment",
          "Monthly Stipend/Salary, as per applicable employment terms",
        ],
      },
      {
        title: "MySkillsversity – Program Facilitation & Career Support",
        text: ["MySkillsversity acts as a bridge between candidates, academic partners, and industry partners."],
        listTitle: "Our role includes",
        points: [
          "Candidate Registration & Counselling",
          "Academic and Career Guidance",
          "Admission Coordination",
          "Industry Opportunity Coordination",
          "Documentation Support",
          "Program Coordination",
          "Candidate Assistance During the Program",
        ],
      },
    ],
    eligibility: {
      intro:
        "Candidates interested in the Job + Diploma Program in Mechanical Engineering should meet the eligibility requirements prescribed by the respective academic and industry partners.",
      points: [
        "Candidates who have completed Class 10th/12th.",
        "Candidates with an ITI qualification may also be eligible, subject to applicable admission criteria.",
        "Candidates should have an interest in Mechanical Engineering.",
        "Candidates should be willing to work and study simultaneously.",
        "Candidates should be comfortable working in an industrial environment.",
        "Candidates should be willing to work at the designated industry location.",
      ],
      note: "Final eligibility, admission, and employment selection will be subject to the applicable norms of the respective academic institution and industry partner.",
    },
    faqs: [
      {
        q: "What is the Job + Diploma Program in Mechanical Engineering?",
        a: "The Job + Diploma Program is an integrated learning opportunity where candidates can pursue a three-year Diploma in Mechanical Engineering while working with an associated Industry Partner.",
      },
      {
        q: "What is the duration of the program?",
        a: "The Diploma in Mechanical Engineering program is for three years, subject to the academic institution's regulations.",
      },
      {
        q: "Will candidates receive a salary or stipend during the program?",
        a: "Yes. Selected candidates receive a monthly stipend/salary from Day 1 of joining, as per the applicable employment terms of the respective Industry Partner.",
      },
      {
        q: "Can candidates study and work simultaneously?",
        a: "Yes. The program is designed to combine academic learning with practical industrial experience.",
      },
      {
        q: "How will candidates pay their course fees?",
        a: "Candidates can manage their course fees through their monthly stipend/salary according to the applicable fee payment schedule.",
      },
      {
        q: "Who provides the Diploma qualification?",
        a: "The diploma qualification is provided by the respective academic awarding institution, subject to successful completion of all academic requirements.",
      },
      {
        q: "Are practical training opportunities provided?",
        a: "Yes. Associated Industry Partners provide opportunities for practical training and workplace exposure as per the assigned role and program structure.",
      },
      {
        q: "What is the benefit of this program compared to a regular diploma?",
        a: "Candidates get an opportunity to combine academic education, monthly earnings, and practical industry experience instead of focusing only on classroom education.",
      },
      {
        q: "Can 10th-pass students apply?",
        a: "Yes, candidates who have completed Class 10th may apply, subject to the admission eligibility criteria of the respective academic partner.",
      },
      {
        q: "Will candidates get a job after completing the diploma?",
        a: "Candidates gain relevant work experience during the program. Further career opportunities depend on their performance, skills, experience, employer requirements, and selection process.",
      },
    ],
    closing: {
      title: "Your Education. Your Job. Your Career.",
      question: "Ready to start your mechanical engineering career?",
      text: "Start your mechanical engineering career with MySkillsversity. Talk to our counsellors about eligibility, industry opportunities and admission.",
    },
  },
};

export const getDiplomaDoc = (category: string, course: string) => diplomaDocs[`${category}/${course}`];
