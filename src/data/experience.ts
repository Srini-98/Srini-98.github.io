export interface ExperienceBullet {
  text: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface SubRole {
  title: string;
  bullets: ExperienceBullet[];
}

export interface ExperienceItem {
  organization: string;
  location?: string;
  period: string;
  roles: SubRole[];
}

export const experience: ExperienceItem[] = [
  {
    organization: 'Imperial Research and Innovation',
    location: 'Singapore',
    period: 'May 2025 – Present',
    roles: [
      {
        title: 'Research Engineer',
        bullets: [
          {
            text: 'Evaluated methods for long-context synthetic data generation with differential privacy, contributing to publications accepted at CIKM 2025, EMNLP, and NeurIPS 2026.',
          },
          {
            text: 'Post-trained Qwen3 models with GRPO to develop multi-turn tool-use agents, designing RL environments and evaluation strategies for reasoning quality, tool selection, and task completion.',
          },
          {
            text: 'Optimized model inference and evaluation pipelines using vLLM and TGI, reducing experiment turnaround time by 30%.',
          },
          {
            text: 'Collaborated with industry partners in Singapore to scope and develop applied AI prototypes for real-world deployment.',
          },
        ],
      },
    ],
  },
  {
    organization: 'BlueravenAI',
    period: 'Nov 2024 – May 2025',
    roles: [
      {
        title: 'AI Research Scientist',
        bullets: [
          {
            text: 'Post-trained 1B–13B language models using reinforcement learning for formal theorem proving in Coq.',
          },
          {
            text: 'Dockerized ML environments and built CI/CD pipelines, cutting employee onboarding time from 2 days to 15 minutes.',
          },
        ],
      },
    ],
  },
  {
    organization: 'National University of Singapore',
    location: 'Singapore',
    period: 'Feb 2023 – Nov 2024',
    roles: [
      {
        title: 'AIDF × Betterdata — AI Research Engineer',
        bullets: [
          {
            text: 'Led development of an LLM-based privacy-preserving synthetic tabular data system that supported a six-figure contract with the U.S. Department of Homeland Security.',
            linkLabel: 'Betterdata',
            linkHref: 'https://www.betterdata.ai',
          },
          {
            text: 'Served as a Forward Deployed Engineer for clients across APAC, including a Tier-1 bank in Singapore, translating customer requirements into product features, deployment configurations, and roadmap decisions in on-premises, air-gapped environments.',
          },
          {
            text: 'Fine-tuned and deployed multilingual PII extraction models with periodic offline evaluations for production privacy workflows; 1,000+ downloads on Hugging Face.',
            linkLabel: 'Model on Hugging Face',
            linkHref: 'https://huggingface.co/betterdataai/PII_DETECTION_MODEL',
          },
        ],
      },
      {
        title: 'Computational Linguistics Lab — AI Researcher',
        bullets: [
          {
            text: 'Led the development of SEA-XLMR with AI Singapore, pretraining a multilingual encoder from scratch across 11 Southeast Asian languages using distributed training on 20 GPUs (data preprocessing, language sampling, checkpointing, and downstream evaluation).',
          },
          {
            text: 'Developed a two-stage Text-to-SQL system for the EHRSQL benchmark, constructing database schema context and improving execution accuracy beyond the prior published baseline.',
            linkLabel: 'GitHub',
            linkHref: 'https://github.com/Srini-98/TEXT2SQL-EHRSQL',
          },
        ],
      },
    ],
  },
];
