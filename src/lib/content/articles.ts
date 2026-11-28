export interface IntelArticle {
  id: string;
  title: string;
  category: "EDUCATION" | "SYSTEMS" | "OPERATIONS" | "PHILOSOPHY";
  date: string;
  readTime: string;
  summary: string;
  author: string;
  featured: boolean;
  sections: { heading: string; body: string[] }[];
}

export const intelArticles: IntelArticle[] = [
  {
    id: "credential-inflation",
    title: "The Death of Superficial Credentials in Technical Operations",
    category: "EDUCATION",
    date: "May 2026",
    readTime: "7 min read",
    summary:
      "Why multiple-choice certifications have lost predictive validity in hiring pipelines. An examination of how live-fire simulation and cryptographic proof are replacing the PDF diploma.",
    author: "Anshum Srivastava",
    featured: true,
    sections: [
      {
        heading: "Why Multiple-Choice Fails Operations",
        body: [
          "Credential inflation happens whenever the cost of passing a test diverges from the difficulty of doing the job. In cybersecurity and systems engineering, static quizzes measure short-term recall rather than operational judgment under ambiguity.",
          "When an organisation evaluates an incoming analyst on whether they can recognise a port number on paper, it learns almost nothing about how that person behaves when three alerts fire simultaneously in a noisy SIEM."
        ]
      },
      {
        heading: "Verifiable Proof of Capability",
        body: [
          "Live-fire environments invert the incentive structure. Instead of memorising definitions, practitioners diagnose real log streams, contain simulated compromises, and produce post-incident reports that stand up to technical review.",
          "Pairing those assessments with cryptographically signed credentials gives hiring teams direct, tamper-evident verification rather than an unverified line on a resume."
        ]
      }
    ]
  },
  {
    id: "local-first-intelligence",
    title: "Local-First Architecture for High-Stakes Personal Intelligence",
    category: "SYSTEMS",
    date: "April 2026",
    readTime: "11 min read",
    summary:
      "Examining why offline-first software built on embedded SQLite and client-side encryption is the only defense against surveillance-driven software fatigue and attention extraction.",
    author: "Progeta Engineering",
    featured: false,
    sections: [
      {
        heading: "The Architecture Assumption",
        body: [
          "When you do not own the infrastructure, you do not own the data. Renting compute implies renting sovereignty. Local-first software inverts this relationship by placing the primary data store directly on the device the user controls.",
          "Embedded SQLite in strict WAL mode delivers sub-millisecond reads and writes without waiting on a roundtrip to a multi-tenant cloud server."
        ]
      },
      {
        heading: "Zero-Knowledge Custody",
        body: [
          "When client-derived keys encrypt journal entries and trajectory records before any byte leaves local disk, privacy stops being a policy promise and becomes a mathematical property of the storage engine."
        ]
      }
    ]
  },
  {
    id: "blue-team-signal-fidelity",
    title: "Defensive Engineering in Contemporary Blue Team Infrastructures",
    category: "OPERATIONS",
    date: "March 2026",
    readTime: "9 min read",
    summary:
      "Modern SOC analysts are inundated with 10,000 alerts per day. How to re-architect log telemetry pipelines to prioritize signal fidelity over raw ingestion volume.",
    author: "LaunchPad Operations",
    featured: false,
    sections: [
      {
        heading: "Alert Fatigue Is an Engineering Failure",
        body: [
          "Shipping every raw log line into an uncurated dashboard creates an illusion of visibility while burning out Tier-1 responders. High-craft defensive engineering filters low-value noise at the edge and correlates behavioral signals to MITRE ATT&CK techniques.",
          "Every detection rule should carry a documented triage path and a measurable false-positive threshold."
        ]
      }
    ]
  },
  {
    id: "environment-over-talent",
    title: "Systemic Leverage: Why Talent is Secondary to Structured Environment",
    category: "PHILOSOPHY",
    date: "February 2026",
    readTime: "6 min read",
    summary:
      "An institutional analysis of exceptional performance. Why placing high-drive individuals into high-standard peer circles produces compounding capability far beyond individual willpower.",
    author: "Anshum Srivastava",
    featured: false,
    sections: [
      {
        heading: "Environment Shapes Trajectory",
        body: [
          "A dream unrealised is rarely a failure of the person — it is a failure of the environment around them. Capable people placed inside passive, unchallenging systems drift toward average output.",
          "When you surround builders with peers who ship real work, hold each other to honest standards, and share operational tooling, growth compounds naturally."
        ]
      }
    ]
  }
];

export const articles = intelArticles;
