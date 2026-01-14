const diplomas = [
  {
    name: "Diploma in Information Technology",
    id: "dit",
    modules: [
      {
        id: "app-dev",
        name: "Application Development",
        lecturer: "Mr Tan Wei Ming",
        desc: "Introduction to full-stack software engineering.",
        bio: "Mr Tan has 12 years of experience building enterprise systems."
      },
      {
        id: "ai-ml",
        name: "AI & Machine Learning",
        lecturer: "Mdm Nur Aisha",
        desc: "Explore predictive models and practical AI applications.",
        bio: "Aisha specialises in natural language processing research."
      }
    ]
  },
  {
    name: "Diploma in Cybersecurity",
    id: "dcy",
    modules: [
      {
        id: "network-defense",
        name: "Network Defense",
        lecturer: "Mr Marcus Lee",
        desc: "Learn how attacks work and how to defend systems.",
        bio: "Marcus previously worked at GovTech as a cybersecurity lead."
      },
      {
        id: "digital-forensics",
        name: "Digital Forensics",
        lecturer: "Ms Clara Ng",
        desc: "Identify, extract, and analyse digital evidence.",
        bio: "Clara has worked on several digital forensics investigations."
      }
    ]
  }
];

export function getDiplomas() {
  return diplomas.map(({ name, id }) => ({ name, id }));
}

export function getDiploma(diplomaId) {
  return diplomas.find(({ id }) => id === diplomaId);
}

export function getModule({ diplomaId, moduleId }) {
  return diplomas
    .find(({ id }) => id === diplomaId)
    .modules.find(({ id }) => id === moduleId);
}
