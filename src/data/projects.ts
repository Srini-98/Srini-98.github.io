export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  metric?: string;
  links: { label: string; href: string }[];
}

export interface TalkItem {
  title: string;
  event: string;
  venue: string;
  description: string;
  linkLabel?: string;
  linkHref?: string;
}

export const projects: ProjectItem[] = [
  {
    title: 'Function Calling with Mistral-7B',
    description:
      'Fine-tuned Mistral-7B for structured function calling in chat format using QLoRA and Fully Sharded Data Parallel (FSDP) training.',
    metric: '78% accuracy on held-out test set',
    tags: ['PyTorch', 'QLoRA', 'FSDP', 'Mistral-7B'],
    links: [
      {
        label: 'Code',
        href: 'https://github.com/Srini-98/Function-Calling-Using-Mistral',
      },
    ],
  },
  {
    title: 'Email-Retrieval Agent with Verifiers & RLVR',
    description:
      'Trained a multi-step email-retrieval agent using the Verifiers library and Reinforcement Learning with Verifiable Rewards (RLVR), optimizing search and tool-use behavior via programmatic rewards.',
    tags: ['RLVR', 'Verifiers', 'Tool-Use Agents'],
    links: [
      // Replace with your direct write-up URL when ready
      {
        label: 'GitHub Profile',
        href: 'https://github.com/Srini-98',
      },
    ],
  },
  {
    title: 'Multilingual PII Detection Model',
    description:
      'Fine-tuned transformer model for multilingual Personally Identifiable Information (PII) extraction deployed in production privacy workflows at Betterdata.',
    metric: '1,000+ downloads on Hugging Face',
    tags: ['NLP', 'Data Privacy', 'Hugging Face'],
    links: [
      {
        label: 'Hugging Face',
        href: 'https://huggingface.co/betterdataai/PII_DETECTION_MODEL',
      },
    ],
  },
  {
    title: 'SEA-XLMR — Multilingual Encoder for Southeast Asia',
    description:
      'Pretrained a multilingual encoder from scratch across 11 Southeast Asian languages with AI Singapore using distributed training across 20 GPUs, covering data preprocessing, language sampling, and downstream benchmarks.',
    metric: '11 SEA languages · 20-GPU distributed pretraining',
    tags: ['Pretraining', 'Distributed ML', 'Multilingual'],
    links: [],
  },
  {
    title: 'Two-Stage Text-to-SQL for EHRSQL',
    description:
      'Schema-aware two-stage Text-to-SQL system for electronic health record databases, surpassing the prior published execution accuracy baseline on EHRSQL.',
    tags: ['Text-to-SQL', 'Clinical NLP', 'LLMs'],
    links: [
      {
        label: 'Code',
        href: 'https://github.com/Srini-98/TEXT2SQL-EHRSQL',
      },
    ],
  },
];

export const talks: TalkItem[] = [
  {
    title: 'Learnings from Pre-training an LLM Encoder for South East Asian Languages from Scratch',
    event: 'Machine Learning Singapore (MLSG #51)',
    venue: 'Google Developer Space, Singapore',
    description:
      'Shared practical engineering and data-curation lessons from pretraining SEA-XLMR across 11 Southeast Asian languages on multi-GPU infrastructure.',
    // Optional: add your slides or YouTube recording URL below
    // linkLabel: 'Slides / Recording',
    // linkHref: 'https://...',
  },
];
