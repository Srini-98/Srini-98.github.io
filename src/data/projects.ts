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
    title: 'Memento: Teaching Language Models to Manage Their Own Context',
    description:
      'Implemented a two-stage training recipe (SFT + custom masked attention) on Qwen with OpenMementos so reasoning models compress reasoning blocks into dense summaries ("mementos") and flush raw tokens from the KV cache.',
    metric: '2-stage SFT & masked attention · KV-cache compression',
    tags: ['Context Management', 'KV Cache', 'Attention Masking', 'Qwen'],
    links: [
      {
        label: 'Write-up',
        href: 'https://srini98.substack.com/p/memento-teaching-language-models',
      },
      {
        label: 'Code',
        href: 'https://github.com/Srini-98/memento',
      },
    ],
  },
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
      {
        label: 'Write-up',
        href: 'https://srini98.substack.com/p/training-an-email-retrieval-agent',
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
    links: [
      {
        label: 'Write-up',
        href: 'https://100xcoder.wordpress.com/2024/05/08/training-a-multilingual-encoder-from-scratch-on-south-east-asian-languages/',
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
    linkLabel: 'Talk Link',
    linkHref: 'https://lnkd.in/p/g8Mb9Edq',
  },
];
