window.PULSELEARN_MODULES = [
  {
    "id": "module-1",
    "title": "Module 1 - Introduction",
    "duration": "5 mins",
    "content": {
      "welcome": "Welcome to Healthcare Data Standards. In this module, we will explore how biological and clinical data is harmonized to drive medical research and ensure patient safety.",
      "video": "/assets/videos/module_1_intro.mp4",
      "objectives": [
        "Understand the fundamental purpose of healthcare data standards.",
        "Identify the role of standards in the pharmaceutical lifecycle.",
        "Recognize the impact of standardized data on interoperability."
      ],
      "importance": "Without standards, the immense volume of multi-omics data, clinical trial results, and electronic health records would remain siloed. Standards transform fragmented data into actionable insights for drug discovery and patient care.",
      "lifecycle_position": "Data standards are applied across the entire pharmaceutical lifecycle, from early-stage biomarker identification to clinical trial data tabulation (SDTM) and post-market pharmacovigilance."
    },
    "gamification": {
      "type": "flashcard",
      "question": "What is the primary goal of applying data standards in life sciences?",
      "options": [
        "To encrypt patient data",
        "To ensure data interoperability and uniform analysis",
        "To reduce the cost of clinical trials"
      ],
      "answer": 1
    }
  },
  {
    "id": "module-2",
    "title": "Module 2 - Business Overview",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_2_video.mp4",
      "function_definition": "Healthcare Data Standardization is the business function dedicated to establishing consistent protocols for formatting, storing, and exchanging medical data.",
      "reason_for_existence": "It exists to overcome system interoperability barriers, ensuring that disparate systems (like hospital EMRs and clinical trial databases) can seamlessly communicate and share critical health information.",
      "objectives": [
        "Accelerate clinical trial timelines.",
        "Ensure compliance with global regulatory agencies (e.g., FDA, EMA).",
        "Maintain high data integrity through principles like ALCOA+."
      ],
      "real_world_relevance": "During a global health crisis, standardized data allows researchers worldwide to rapidly aggregate patient outcomes, significantly accelerating the development and approval of new therapeutics.",
      "knowledge_checks": [
        {
          "id": "kc-2-1",
          "question": "What is the primary business goal of Healthcare Data Standards?",
          "options": [
            "To reduce hospital staff workload",
            "To ensure consistent, interoperable, and compliant data exchange across systems",
            "To replace manual data entry with AI",
            "To manage pharmaceutical pricing globally"
          ],
          "answer": 1,
          "explanation": "Healthcare Data Standards exist to create a common language so that data can flow reliably between systems, organizations, and countries."
        }
      ]
    },
    "gamification": {
      "type": "scenario",
      "text": "A regulatory agency requests your clinical trial data for a new oncology drug. Which framework ensures the data is trustworthy?",
      "options": [
        "HIPAA",
        "ALCOA+",
        "FHIR"
      ],
      "answer": 1
    }
  },
  {
    "id": "module-3",
    "title": "Module 3 - End-to-End Process",
    "duration": "7 mins",
    "content": {
      "video": "/assets/videos/module_3_video.mp4",
      "workflow_description": "The data standardization process involves capturing raw biological or clinical data, mapping it to universal standards, and validating it for submission or analysis.",
      "workflow_image": "diagrams/module3-workflow.png",
      "inputs": [
        "Raw Electronic Health Records (EHR)",
        "Lab instrument readouts",
        "Electronic Data Capture (EDC) inputs"
      ],
      "outputs": [
        "CDISC compliant datasets (SDTM/ADaM)",
        "Standardized safety reports",
        "Interoperable FHIR resources"
      ],
      "major_stages": [
        "1. Data Ingestion: Collecting raw data from diverse sources.",
        "2. Data Mapping: Aligning local terminologies to global standards (e.g., MedDRA, SNOMED CT).",
        "3. Data Transformation: Converting file structures to required formats.",
        "4. Validation & Quality Control: Ensuring compliance with regulatory rules."
      ],
      "key_activities": "Creating mapping specifications, executing transformation scripts, and running programmatic validation checks to flag non-compliant data points.",
      "knowledge_checks": [
        {
          "id": "kc-3-1",
          "question": "What is the first step in the healthcare data standardization process?",
          "options": [
            "Validation and quality checks",
            "Raw data collection from source systems",
            "Regulatory submission to FDA",
            "Data mapping to CDISC standards"
          ],
          "answer": 1,
          "explanation": "Raw data collection is always the starting point \u2014 data flows from EHRs, EDC systems, and labs before any standardization begins."
        },
        {
          "id": "kc-3-2",
          "question": "Which output format is required for FDA electronic submissions?",
          "options": [
            "CSV files",
            "PDF reports",
            "CDISC SDTM / ADaM datasets",
            "Excel spreadsheets"
          ],
          "answer": 2,
          "explanation": "FDA mandates CDISC SDTM for tabulation datasets and ADaM for analysis datasets in electronic submissions."
        }
      ]
    },
    "gamification": {
      "type": "drag_drop",
      "items": [
        "Raw Data",
        "Mapping",
        "Validation",
        "Submission"
      ],
      "description": "Arrange the stages of the data standardization process in the correct order."
    }
  },
  {
    "id": "module-4",
    "title": "Module 4 - Key Terminologies",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_4_video.mp4",
      "overview": "Mastering the language of healthcare data is the first step to interoperability.",
      "instruction": "Please review the interactive glossary to explore definitions for foundational terms like HL7, FHIR, SDTM, ADaM, MedDRA, and ALCOA+.",
      "importance": "Using standardized terminology ensures that a biomarker identified in a lab translates accurately through clinical trials and regulatory review.",
      "image": "/assets/images/glossary-infographic.png",
      "terms": [
        {
          "term": "CDISC",
          "definition": "Clinical Data Interchange Standards Consortium; develops global data standards for clinical research."
        },
        {
          "term": "SDTM",
          "definition": "Study Data Tabulation Model; the required standard format for raw clinical trial data submission."
        },
        {
          "term": "ADaM",
          "definition": "Analysis Data Model; standardizes the datasets used for statistical analysis in clinical trials."
        },
        {
          "term": "HL7",
          "definition": "Health Level Seven; a set of international standards for transferring clinical and administrative data."
        },
        {
          "term": "FHIR",
          "definition": "Fast Healthcare Interoperability Resources; a modern web-based standard for exchanging healthcare information."
        },
        {
          "term": "MedDRA",
          "definition": "Medical Dictionary for Regulatory Activities; standard terminology for reporting adverse events."
        },
        {
          "term": "LOINC",
          "definition": "Logical Observation Identifiers Names and Codes; standard for identifying medical laboratory observations."
        },
        {
          "term": "SNOMED CT",
          "definition": "Systematized Nomenclature of Medicine; a comprehensive, multilingual clinical healthcare terminology."
        },
        {
          "term": "EDC",
          "definition": "Electronic Data Capture; software used to collect clinical trial data from patient sites."
        },
        {
          "term": "CTMS",
          "definition": "Clinical Trial Management System; software used to manage the operations and administration of a trial."
        },
        {
          "term": "LIMS",
          "definition": "Laboratory Information Management System; software for managing laboratory samples, tests, and workflows."
        },
        {
          "term": "EHR / EMR",
          "definition": "Electronic Health Record / Electronic Medical Record; digital versions of patients' paper charts."
        },
        {
          "term": "GxP",
          "definition": "Good 'x' Practice; quality guidelines ensuring products are safe, meet their intended use, and adhere to strict quality processes."
        },
        {
          "term": "ALCOA+",
          "definition": "Data integrity framework requiring data to be Attributable, Legible, Contemporaneous, Original, Accurate, Complete, Consistent, Enduring, and Available."
        },
        {
          "term": "21 CFR Part 11",
          "definition": "FDA regulation dictating the criteria under which electronic records and signatures are considered trustworthy."
        },
        {
          "term": "Data Silo",
          "definition": "An isolated repository of data that remains under the control of one department and is isolated from the rest of an organization."
        },
        {
          "term": "Interoperability",
          "definition": "The ability of different information systems, devices, and applications to access, exchange, and cooperatively use data."
        },
        {
          "term": "Pharmacovigilance",
          "definition": "The science relating to the collection, detection, assessment, monitoring, and prevention of adverse drug effects."
        },
        {
          "term": "Metadata",
          "definition": "Data that provides information about other data, crucial for mapping and understanding standard formats."
        },
        {
          "term": "Ontology",
          "definition": "A formal representation of knowledge as a set of concepts and the relationships between those concepts within a domain."
        }
      ],
      "knowledge_checks": [
        {
          "id": "kc-4-1",
          "question": "What does CDISC stand for?",
          "options": [
            "Clinical Data Interchange Standards Consortium",
            "Certified Drug Information and Safety Council",
            "Clinical Database Integration and Submission Code",
            "Centralized Data Integrity Standards Committee"
          ],
          "answer": 0,
          "explanation": "CDISC \u2014 Clinical Data Interchange Standards Consortium \u2014 develops global standards for clinical research data."
        },
        {
          "id": "kc-4-2",
          "question": "Which standard is specifically used for coding laboratory test results?",
          "options": [
            "MedDRA",
            "SNOMED CT",
            "LOINC",
            "ICD-10"
          ],
          "answer": 2,
          "explanation": "LOINC (Logical Observation Identifiers Names and Codes) is used to standardize lab and clinical observations."
        }
      ]
    },
    "gamification": {
      "type": "flashcard",
      "question": "Which terminology is strictly used for coding adverse events in clinical trials?",
      "options": [
        "LOINC",
        "MedDRA",
        "SNOMED CT"
      ],
      "answer": 1
    }
  },
  {
    "id": "module-5",
    "title": "Module 5 - Stakeholders",
    "duration": "4 mins",
    "content": {
      "video": "/assets/videos/module_5_video.mp4",
      "key_roles": [
        "Clinical Data Managers: Ensure data is collected, cleaned, and formatted correctly.",
        "Bioinformaticians & Statisticians: Analyze complex biological and clinical datasets.",
        "Regulatory Affairs: Submit standardized data to health authorities."
      ],
      "responsibilities": "Stakeholders must collaborate to maintain data integrity from the point of collection (e.g., patient site) to the point of analysis.",
      "consumers": "The primary consumers of this standardized output are regulatory bodies (FDA, EMA), principal investigators, and pharmacovigilance teams."
    },
    "gamification": {
      "type": "scenario",
      "question": "A sponsor receives data from 3 CROs using different EDC systems. Who is primarily responsible for ensuring the data is standardized before FDA submission?",
      "options": [
        "The CRO data entry team at each site",
        "The Clinical Data Manager at the sponsor organization",
        "The FDA review officer",
        "The hospital IT department"
      ],
      "answer": 1
    }
  },
  {
    "id": "module-6",
    "title": "Module 6 - Data Landscape",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_6_video.mp4",
      "types_of_data": "Healthcare data spans from clinical trial observations and lab results to real-world patient data and genomic sequences.",
      "structured_vs_unstructured": "Structured Data includes highly organized databases (like EDC outputs). Unstructured Data includes messy, free-text doctor's notes, medical images, and raw RNA-Seq files.",
      "common_formats": "XML, JSON, CSV, and specialized formats like SAS transport files (XPT) for FDA submissions.",
      "quality_challenges": "Inconsistent data entry, missing variables, and mapping errors when converting local lab units to global standard units.",
      "image": "/assets/images/data-landscape-infographic.png",
      "knowledge_checks": [
        {
          "id": "kc-6-1",
          "question": "Which of the following is an example of unstructured healthcare data?",
          "options": [
            "A patient age field in a database",
            "A coded diagnosis using ICD-10",
            "A physician narrative note in free text",
            "A lab result value in an EDC"
          ],
          "answer": 2,
          "explanation": "Free-text physician notes are unstructured \u2014 they do not follow a predefined data model and require NLP or manual review to extract meaning."
        }
      ]
    },
    "gamification": {
      "type": "drag_drop",
      "items": [
        "Doctor's Notes",
        "MRI Scan",
        "Blood Pressure Reading"
      ],
      "description": "Categorize the items into Structured vs. Unstructured data."
    }
  },
  {
    "id": "module-7",
    "title": "Module 7 - Industry Standards",
    "duration": "6 mins",
    "content": {
      "video": "/assets/videos/module_7_video.mp4",
      "cdisc": "Essential for clinical trials; dictates how data should be tabulated (SDTM) and analyzed (ADaM).",
      "hl7_fhir": "The modern web standard for exchanging electronic health records (EHR) via APIs.",
      "meddra_loinc": "MedDRA categorizes adverse events; LOINC standardizes laboratory observation codes.",
      "compliance": "GxP, ALCOA+, and 21 CFR Part 11 are regulatory frameworks ensuring data is reliable, secure, and legally equivalent to paper records.",
      "image": "/assets/images/standards-infographic.png",
      "knowledge_checks": [
        {
          "id": "kc-7-1",
          "question": "What does ALCOA+ stand for in data integrity?",
          "options": [
            "Attributable, Legible, Contemporaneous, Original, Accurate + Complete, Consistent, Enduring, Available",
            "Automated, Linked, Controlled, Organized, Audited",
            "Attributable, Logical, Complete, Open, Accessible",
            "Accurate, Legal, Consistent, Organized, Approved"
          ],
          "answer": 0,
          "explanation": "ALCOA+ is the gold standard for data integrity in regulated environments \u2014 each letter represents a data quality principle required by FDA and EMA."
        },
        {
          "id": "kc-7-2",
          "question": "HL7 FHIR is primarily used for:",
          "options": [
            "Coding adverse events in pharmacovigilance",
            "Exchanging electronic health records between systems",
            "Submitting clinical trial data to the FDA",
            "Classifying diseases and conditions"
          ],
          "answer": 1,
          "explanation": "HL7 FHIR (Fast Healthcare Interoperability Resources) is the modern standard for exchanging EHR data between healthcare systems."
        }
      ]
    },
    "gamification": {
      "type": "flashcard",
      "question": "Which FDA regulation governs the trustworthiness of electronic signatures?",
      "options": [
        "HIPAA",
        "ALCOA+",
        "21 CFR Part 11"
      ],
      "answer": 2
    }
  },
  {
    "id": "module-8",
    "title": "Module 8 - Technology Ecosystem",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_8_video.mp4",
      "edc_ctms": "Electronic Data Capture (EDC) collects trial data; Clinical Trial Management Systems (CTMS) handle the operational data of the trial.",
      "lims": "Laboratory Information Management Systems track biosamples, molecular modeling outputs, and assay results.",
      "integration": "Modern ecosystems rely on Cloud Platforms and Data Warehouses to aggregate data from EDCs, LIMS, and Safety Databases for a unified view of a drug's efficacy and safety.",
      "image": "/assets/images/tech-ecosystem-infographic.png"
    },
    "gamification": {
      "type": "hotspot",
      "prompt": "Which system would a clinical site use to electronically capture patient data directly during a trial visit?",
      "options": [
        { "label": "ERP (Enterprise Resource Planning)", "correct": false },
        { "label": "LIMS (Laboratory Information Management System)", "correct": false },
        { "label": "EDC (Electronic Data Capture)", "correct": true },
        { "label": "Data Warehouse", "correct": false }
      ]
    }
  },
  {
    "id": "module-9",
    "title": "Module 9 - Current Industry Challenges",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_9_video.mp4",
      "intro": "The healthcare data standards landscape faces several critical challenges that slow down innovation, create compliance risks, and reduce data reliability across the industry.",
      "challenges": [
        {
          "title": "Data Quality",
          "icon": "bi-exclamation-triangle-fill",
          "description": "Poor data quality is one of the most persistent problems in healthcare. Inconsistent coding, missing values, duplicate records, and non-standard terminologies lead to unreliable datasets. For example, a single drug name like Aspirin may appear as ASA or acetylsalicylic acid across different systems \u2014 making aggregation and analysis error-prone."
        },
        {
          "title": "Regulatory Compliance",
          "icon": "bi-shield-exclamation",
          "description": "Organizations must simultaneously comply with multiple overlapping regulations \u2014 FDA 21 CFR Part 11, EU Annex 11, HIPAA, GDPR, and ICH guidelines. Maintaining audit-ready systems, electronic signatures, and data integrity at every stage is time-consuming and expensive, especially for global multi-site trials."
        },
        {
          "title": "Manual Processes",
          "icon": "bi-person-fill-exclamation",
          "description": "Many organizations still rely on manual data entry, spreadsheet-based tracking, and paper source documents. This increases transcription errors, slows data cleaning cycles, and makes scaling difficult. Manual processes also hinder real-time visibility into clinical data status."
        },
        {
          "title": "Interoperability",
          "icon": "bi-diagram-2-fill",
          "description": "Healthcare data is generated across hospitals, labs, CROs, sponsors, and agencies \u2014 each using different systems. Without interoperability, data gets trapped in silos. Even when standards like HL7 FHIR or CDISC are adopted, differences in implementation profiles cause integration failures."
        },
        {
          "title": "Scalability",
          "icon": "bi-bar-chart-steps",
          "description": "The shift toward precision medicine, real-world evidence, and multi-omics has exponentially increased data volumes. Legacy systems built for structured tabular data cannot handle genomic sequences, imaging files, wearable streams, or unstructured clinical notes at scale."
        },
        {
          "title": "Regulatory Requirements Complexity",
          "icon": "bi-file-earmark-text-fill",
          "description": "CDISC SEND, SDTM, and ADaM standards are updated regularly, and agencies like FDA and EMA increasingly require electronic submissions in specific formats. Keeping up while maintaining backwards compatibility with existing datasets is a major operational challenge."
        }
      ]
    },
    "gamification": {
      "type": "scenario",
      "question": "A clinical data manager notices the same drug is recorded as Aspirin, ASA, and acetylsalicylic acid across three sites. Which challenge does this represent?",
      "options": [
        "Scalability \u2014 too much data to process",
        "Data Quality \u2014 inconsistent coding and terminology",
        "Interoperability \u2014 systems cannot communicate",
        "Regulatory Compliance \u2014 missing audit trail"
      ],
      "answer": 1
    }
  },
  {
    "id": "module-10",
    "title": "Module 10 - Role of Data Engineering & AI",
    "duration": "5 mins",
    "content": {
      "video": "/assets/videos/module_10_video.mp4",
      "data_engineering": "Automates the extraction, transformation, and loading (ETL) of raw biological data into standardized formats using Python and cloud architectures.",
      "artificial_intelligence": "AI accelerates the mapping of local medical terms to standard dictionaries (like MedDRA).",
      "generative_ai": "GenAI can structure unstructured clinical narratives and agentic AI can automate complex, multi-step validation checks, drastically reducing submission timelines.",
      "knowledge_checks": [
        {
          "id": "kc-10-1",
          "question": "How does Generative AI create value in healthcare data standardization?",
          "options": [
            "By replacing regulatory bodies like FDA",
            "By automating data mapping and structuring unstructured clinical notes",
            "By generating fake clinical trial data",
            "By bypassing HIPAA requirements"
          ],
          "answer": 1,
          "explanation": "Generative AI accelerates the labor-intensive process of mapping disparate data formats to standards and can parse unstructured clinical text."
        }
      ]
    },
    "gamification": {
      "type": "timed_quiz",
      "question": "A data team wants to automatically map free-text physician notes to SNOMED CT codes. Which technology would best help?",
      "options": [
        "A traditional relational database",
        "An ERP system",
        "Natural Language Processing powered by AI",
        "A manual data entry team"
      ],
      "answer": 2,
      "timeLimit": 20
    }
  },
  {
    "id": "module-11",
    "title": "Module 11 - Summary",
    "duration": "2 mins",
    "content": {
      "video": "/assets/videos/module_11_video.mp4",
      "takeaways": [
        "Standards like CDISC and FHIR are non-negotiable for modern healthcare and drug development.",
        "Data integrity (ALCOA+) protects patient safety.",
        "AI and automated workflows are the future of breaking down data silos."
      ],
      "quick_recap": "Healthcare data standards create a shared language across clinical trials, healthcare systems, laboratories, regulators, and analytics teams. They improve interoperability, data quality, traceability, compliance, and decision-making across the pharmaceutical lifecycle.",
      "recommended_reading": [
        "CDISC standards overview for SDTM and ADaM fundamentals.",
        "HL7 FHIR introduction for modern healthcare data exchange.",
        "FDA 21 CFR Part 11 guidance for electronic records and signatures."
      ],
      "next_steps": "You are now ready to take the final assessment. Good luck!"
    },
    "gamification": {
      "type": "none"
    }
  },
  {
    "id": "module-12",
    "title": "Module 12 - References",
    "duration": "1 min",
    "content": {
      "citations": [
        "Clinical Data Interchange Standards Consortium (CDISC). 'Standards Overview' and foundational guidance for SDTM and ADaM.",
        "Health Level Seven International (HL7). 'FHIR Release 4' specification for healthcare data exchange.",
        "U.S. Food and Drug Administration (FDA). '21 CFR Part 11' guidance for electronic records and signatures.",
        "ICH E6(R2) Good Clinical Practice. Guidance for data integrity, traceability, and audit readiness in clinical trials.",
        "Module 1 intro video asset: illustrative course medium used to introduce the course concepts.",
        "Module 3 workflow diagram asset: illustrative course graphic used to explain the standardization workflow.",
        "Module 4 glossary infographic asset: illustrative course graphic used to summarize terminology.",
        "Module 7 standards infographic asset: illustrative course graphic used to summarize healthcare standards."
      ]
    },
    "gamification": {
      "type": "none"
    }
  }
]
;
