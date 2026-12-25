// Terms & Conditions and Refund & Cancellation Policy, word for word from the client's documents (Dec 2026).
// Names here follow what each document says, not its file name. "PRIVACY POLIC1-myskillsversity.docx" (Privacy Policy
// page) contains terms & conditions; "refund  myskillsversity.docx" (Refund page) and "terms myskillsversity.com.docx"
// (Terms page) contain the same refund policy.
// Each document's closing "Contact Us" is the contact card at the end of the page (src/components/LegalPage.tsx).

/** A paragraph, a bullet list, or a numbered sub-heading ("4.1 …"). */
export type LegalBlock = string | { list: string[] } | { sub: string };
export type LegalSection = { heading: string; body: LegalBlock[] };

export const termsIntro: string[] = [
  "Welcome to Myskillsversity!",
  "Myskillsversity, an initiative of Chiranjivi Business Solutions OPC Private Limited, provides services related to education, skill development, training, internships, WILP programs and employment assistance.",
  "By accessing our website (www.myskillsversity.com) or registering for any of our programs, you agree to the following Terms & Conditions:",
];

export const termsSections: LegalSection[] = [
  {
    heading: "Eligibility",
    body: [
      "Candidates must fulfil the required educational qualifications, age criteria and other eligibility conditions applicable to their selected program.",
    ],
  },
  {
    heading: "Registration & Documentation",
    body: [
      "Candidates must provide accurate personal, academic and professional information. Submission of false or misleading documents may result in cancellation of registration.",
    ],
  },
  {
    heading: "Educational Programs",
    body: [
      "Admission, examinations, certification and degree/diploma awards are subject to the policies and eligibility criteria of the respective university or institution.",
    ],
  },
  {
    heading: "Employment & Placement",
    body: [
      "Myskillsversity facilitates employment, internship and placement opportunities. However, final selection, salary, stipend and employment decisions depend on the respective employer.",
    ],
  },
  {
    heading: "Fees & Payments",
    body: [
      "All applicable program fees and payment schedules will be communicated before enrolment. Candidates must make payments through officially authorized payment channels.",
    ],
  },
  {
    heading: "Refund & Cancellation",
    body: [
      "Refund and cancellation requests will be governed by the applicable program-specific refund policy and terms communicated at the time of enrolment.",
    ],
  },
  {
    heading: "Candidate Responsibilities",
    body: [
      "Candidates must maintain professional conduct, attend required training and academic sessions, and follow the rules of the respective university, employer and organization.",
    ],
  },
  {
    heading: "Privacy Policy",
    body: [
      "Candidate information will be collected and used for registration, educational services, training, employment facilitation and other legitimate purposes in accordance with applicable privacy laws.",
    ],
  },
  {
    heading: "Intellectual Property",
    body: [
      "All website content, logos, designs, text and learning materials are the property of Myskillsversity or their respective owners. Unauthorized use or reproduction is prohibited.",
    ],
  },
  {
    heading: "Changes to Terms",
    body: [
      "Myskillsversity reserves the right to modify its services, programs and these Terms & Conditions whenever necessary, subject to applicable laws.",
    ],
  },
  {
    heading: "Governing Law",
    body: [
      "These Terms & Conditions shall be governed by the laws of India. Applicable disputes shall be subject to the jurisdiction of competent courts in Gautam Buddha Nagar, Uttar Pradesh.",
    ],
  },
];

export const refundSections: LegalSection[] = [
  {
    heading: "Introduction",
    body: [
      "Welcome to Myskillsversity, a part of Chiranjivi Business Solutions OPC Private Limited.",
      "At Myskillsversity, we are committed to providing quality education, skill development, career-oriented training, and employment-linked learning opportunities.",
      "This Refund & Cancellation Policy outlines the terms and conditions governing payments, admission cancellations, and refund requests made by students, candidates, or learners enrolling in our programs through our website or authorized representatives.",
      "By enrolling in any program and making a payment, you acknowledge that you have read, understood, and agreed to this policy.",
    ],
  },
  {
    heading: "Programs Covered Under This Policy",
    body: [
      "Myskillsversity offers various educational and career-oriented programs, including but not limited to:",
      {
        list: [
          "Work Integrated Learning Programs (WILP)",
          "Job + Degree Programs",
          "Job + Diploma Programs",
          "Polytechnic Diploma Programs",
          "Skill Development and Employability Programs",
          "Internship and Training Programs",
          "Online and Professional Certification Courses",
        ],
      },
      "This policy applies to payments made towards the above programs, subject to the specific terms and conditions of the respective program and university.",
    ],
  },
  {
    heading: "Program Fees and Payments",
    body: [
      "Candidates are required to pay applicable registration fees, admission fees, course fees, training fees, or other charges as communicated during the admission process.",
      "All payments must be made through authorized payment channels available on the Myskillsversity platform.",
      "Candidates are advised to carefully review the program details, eligibility criteria, fee structure, payment schedule, and applicable terms before completing their admission.",
    ],
  },
  {
    heading: "Refund Eligibility",
    body: [
      "Refund requests may be considered under the following circumstances:",
      {
        sub: "4.1 Duplicate Payment",
      },
      "If a candidate accidentally makes a duplicate payment for the same program, the additional payment may be refunded after successful verification.",
      {
        sub: "4.2 Payment Failure",
      },
      "If an amount is deducted from the candidate's bank account but the transaction is not successfully recorded in our system, the payment will be verified and refunded if received by Myskillsversity.",
      {
        sub: "4.3 Program Cancellation by Myskillsversity",
      },
      "If Myskillsversity cancels a program before its commencement, the eligible fee paid by the candidate may be refunded, subject to applicable terms and conditions.",
      {
        sub: "4.4 Admission Rejection",
      },
      "If a candidate's admission is rejected by the relevant university or authorized institution, the eligible refundable amount will be considered according to the respective university's refund policy.",
      {
        sub: "4.5 Exceptional Circumstances",
      },
      "Genuine refund requests may be reviewed on a case-by-case basis, subject to management approval and applicable laws.",
    ],
  },
  {
    heading: "Non-Refundable Fees",
    body: [
      "The following charges shall generally be non-refundable, subject to applicable laws and specific program terms:",
      {
        list: [
          "Admission Registration Fee.",
          "Application and administrative processing charges, where applicable.",
          "Fees for services, training, or academic facilities already provided.",
          "Fees for online courses, digital learning materials, or services already accessed.",
          "Examination and university charges already paid or incurred with third parties, where non-refundable.",
          "Any other charges specifically communicated as non-refundable before payment.",
        ],
      },
      "Important: The admission registration fee paid by a candidate is non-refundable, including in cases where the candidate voluntarily cancels their admission after completing the registration process, subject to applicable laws.",
    ],
  },
  {
    heading: "Admission Cancellation After eNACH Registration",
    body: [
      "In cases where a candidate completes the admission process and activates an eNACH (Electronic National Automated Clearing House) mandate but subsequently decides to cancel their admission, the following conditions will apply:",
      {
        sub: "6.1 Cancellation Within 2 Days",
      },
      "If a candidate requests admission cancellation within 2 days from the date of successful admission and eNACH registration, the eligible refund amount will be processed after deducting the following applicable charges:",
      {
        list: [
          "eNACH registration or mandate-related charges.",
          "Payment gateway transaction and processing charges.",
          "Applicable banking or other payment processing charges, where permissible.",
        ],
      },
      {
        sub: "6.2 Non-Refundable Admission Registration Fee",
      },
      "The admission registration fee paid by the candidate will not be refunded under any circumstances, subject to applicable laws.",
      {
        sub: "6.3 Refund After Applicable Deductions",
      },
      "The final refundable amount will be calculated after deducting the non-refundable registration fee and applicable eNACH, payment gateway, and other permissible processing charges from the total eligible amount paid by the candidate.",
      {
        sub: "6.4 Cancellation Request",
      },
      "Candidates must submit a formal cancellation request through the official communication channels of Myskillsversity within the applicable cancellation period.",
      {
        sub: "6.5 Refund Processing Timeline",
      },
      "Once the cancellation request has been reviewed and approved, the eligible refund amount will generally be processed within 15–20 working days.",
      "The actual time taken for the amount to reflect in the candidate's bank account may depend on the bank, payment gateway, or financial institution.",
      {
        sub: "6.6 eNACH Mandate Cancellation",
      },
      "Upon approval of the cancellation request, the eNACH mandate cancellation process will be initiated through the applicable banking or payment service provider.",
      "Candidates should note that the cancellation of admission and cancellation of the eNACH mandate may involve separate processing procedures. Any future debit prevention will be subject to successful mandate cancellation.",
    ],
  },
  {
    heading: "Job + Degree / WILP Program Refund Policy",
    body: [
      "For candidates enrolled in Job + Degree, Job + Diploma, or Work Integrated Learning Programs (WILP), the following conditions will apply:",
      {
        list: [
          "Candidates are advised to carefully review the program structure, eligibility criteria, fee details, employment terms, and university-related conditions before enrollment.",
          "University admission fees and other third-party charges will be governed by the respective university's refund policy.",
          "Fees paid towards services, training, or academic facilities already provided may not be refundable.",
          "Any refund related to university admission or academic fees will be subject to the applicable university rules and regulations.",
          "Employment, staffing, stipend, or salary-related arrangements will be governed by their respective agreements and shall be treated separately from academic fee refunds.",
        ],
      },
    ],
  },
  {
    heading: "Cancellation Policy",
    body: [
      "Candidates who wish to cancel their enrollment must submit a written cancellation request through the official communication channels of Myskillsversity.",
      "The cancellation request should include:",
      {
        list: [
          "Candidate's Full Name",
          "Registered Mobile Number",
          "Registered Email ID",
          "Program Name",
          "Payment Transaction ID",
          "Admission or Registration ID, if applicable",
          "Reason for Cancellation",
        ],
      },
      "Cancellation requests will be reviewed and processed according to the applicable program terms and refund eligibility.",
    ],
  },
  {
    heading: "Refund Request Process",
    body: [
      "To request a refund, candidates must contact the Myskillsversity support team through the official contact details provided on our website.",
      "All refund requests must include valid payment proof and relevant supporting documents.",
      "Our team will review the request and communicate the decision to the candidate through the registered email address or mobile number.",
      "Refunds will be initiated only after successful verification and approval.",
    ],
  },
  {
    heading: "Refund Processing Timeline",
    body: [
      {
        list: [
          "Refund requests will be reviewed after receiving all required information and supporting documents.",
          "Approved refunds will generally be processed within 15–20 working days.",
          "The actual time taken for the refund amount to reflect in the candidate's bank account may depend on the bank, payment gateway, or financial institution.",
          "Refunds will ordinarily be processed through the original payment method used by the candidate.",
          "Candidates may be required to provide additional information or documents for refund verification.",
        ],
      },
    ],
  },
  {
    heading: "Third-Party Payment Gateway Charges",
    body: [
      "Payments made through third-party payment gateways may be subject to applicable transaction or processing charges.",
      "Where applicable and legally permissible, non-refundable payment gateway charges, eNACH charges, and banking charges may be deducted from the approved refund amount, provided such charges were disclosed to the candidate.",
    ],
  },
  {
    heading: "Important Terms and Conditions",
    body: [
      {
        list: [
          "Candidates are responsible for providing accurate personal and payment information.",
          "Myskillsversity reserves the right to verify all refund requests before approval.",
          "Submission of a refund request does not automatically guarantee approval.",
          "The admission registration fee is non-refundable, subject to applicable laws.",
          "Refunds will be processed only after verification and approval.",
          "Any university-specific refund conditions will remain subject to the respective university's rules and regulations.",
          "eNACH mandate cancellation and admission cancellation may require separate procedures.",
          "Myskillsversity reserves the right to update this policy in accordance with applicable laws and regulatory requirements.",
        ],
      },
    ],
  },
  {
    heading: "Acknowledgement and Acceptance",
    body: [
      "By completing the admission process, making the applicable payment, and authorizing the eNACH mandate, the candidate acknowledges that they have read, understood, and accepted the terms and conditions of this Refund & Cancellation Policy.",
      "The candidate specifically acknowledges:",
      {
        list: [
          "The admission registration fee is non-refundable, subject to applicable laws.",
          "Cancellation requested within 2 days of successful admission and eNACH registration will be subject to applicable eNACH and payment gateway deductions.",
          "Eligible refunds will generally be processed within 15–20 working days after approval.",
          "University-specific fees and third-party charges will be governed by their respective policies and applicable terms.",
        ],
      },
    ],
  },
];

export const refundContact = "For any questions, concerns, or refund-related assistance, please contact us.";
