export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const profile = {
  name: 'Srinivasan Nandakumar',
  shortName: 'Srinivasan',
  role: 'Machine Learning & AI Research Engineer',
  location: 'Singapore',
  affiliation: 'Imperial Research and Innovation',
  email: 'srini481@gmail.com',
  github: 'https://github.com/Srini-98',
  linkedin: 'https://www.linkedin.com/in/srini1998sg',
  scholar: 'https://scholar.google.com/citations?user=YyP2qhMAAAAJ',
  resumePath: '/resume.pdf',
  tagline:
    'Working at the intersection of language model research and systems engineering — pretraining, post-training (SFT, RLHF, RLVR), and privacy-preserving AI under real-world constraints.',
  aboutParagraphs: [
    'I am a Machine Learning Engineer with 4 years of experience specializing in language models, bridging frontier research and production systems engineering. Currently a Research Engineer at Imperial Research and Innovation in Singapore, my work spans differentially private synthetic data generation, reinforcement learning for multi-turn tool-use agents (GRPO / RLVR), and high-throughput LLM inference pipelines.',
    'Previously, I worked on RL for formal theorem proving in Coq at BlueravenAI, led privacy-preserving synthetic tabular data and multilingual PII extraction systems with NUS AIDF × Betterdata (including on-premises, air-gapped APAC deployments and a U.S. DHS contract), and led 20-GPU multilingual pretraining for SEA-XLMR across 11 Southeast Asian languages with AI Singapore.',
  ],
  researchInterests: [
    'LLM Pretraining & Post-Training (SFT, RLHF, GRPO / RLVR)',
    'Multi-Turn Reasoning & Tool-Use Agents',
    'Differential Privacy & Synthetic Data Evaluation',
    'High-Throughput LLM Inference & Systems Engineering',
  ],
  socialLinks: [
    { label: 'Email', href: 'mailto:srini481@gmail.com', external: false },
    { label: 'GitHub', href: 'https://github.com/Srini-98', external: true },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=YyP2qhMAAAAJ',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/srini1998sg',
      external: true,
    },
  ] as SocialLink[],
};

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Machine Learning & LLMs',
    items: ['PyTorch', 'Hugging Face', 'vLLM', 'TGI', 'SFT / RLHF / RLVR', 'GRPO', 'QLoRA & FSDP'],
  },
  {
    category: 'Languages',
    items: ['Python', 'C', 'C++', 'C#'],
  },
  {
    category: 'Cloud & MLOps',
    items: ['AWS', 'Azure', 'Docker', 'CI/CD', 'Weights & Biases'],
  },
  {
    category: 'Backend & Databases',
    items: ['FastAPI', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js'],
  },
  {
    category: 'AI Tooling & Integration',
    items: ['Codex', 'Claude Code', 'MCP'],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export const education: EducationItem[] = [
  {
    degree: 'Master of Computing',
    institution: 'National University of Singapore',
    period: '2021 – 2023',
    detail: 'Thesis: Robustness to Semantic Perturbations in Reinforcement Learning',
  },
  {
    degree: 'AI/ML Specialization Program',
    institution: 'BITS Pilani, India',
    period: '2019 – 2020',
  },
  {
    degree: 'B.Tech, Mechanical Engineering',
    institution: 'Shiv Nadar University, India',
    period: '2015 – 2019',
    detail: 'Awarded 100% scholarship across all 8 semesters',
  },
];

export interface WritingOutlet {
  name: string;
  handle: string;
  description: string;
  href: string;
  cta: string;
}

export const writingOutlets: WritingOutlet[] = [
  {
    name: 'Substack',
    handle: 'srini98.substack.com',
    description:
      'Deep dives and project write-ups on LLM post-training, RLVR, multi-turn agents, and context management.',
    href: 'https://srini98.substack.com',
    cta: 'Read on Substack',
  },
  {
    name: 'WordPress',
    handle: '100xcoder.wordpress.com',
    description:
      'Technical notes and tutorials on multilingual LLM pretraining, distributed training, and ML engineering.',
    href: 'https://100xcoder.wordpress.com',
    cta: 'Read on WordPress',
  },
];
