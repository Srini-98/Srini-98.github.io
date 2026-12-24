export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  highlight?: boolean;
  summary: string;
  arxivUrl?: string;
  paperUrl?: string;
  paperLabel?: string;
  codeUrl?: string;
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'synbench-neurips-2026',
    title: 'SynBench: A Benchmark for Differentially Private Text Generation',
    authors: [
      'Yidan Sun',
      'Viktor Schlegel',
      'Srinivasan Nandakumar',
      'Iqra Zahid',
      'Yuping Wu',
      'Yulong Wu',
      'Hao Li',
      'Jie Zhang',
      'Warren Del-Pinto',
      'Goran Nenadic',
      'Siew-Kei Lam',
      'Anil Anthony Bharath',
    ],
    venue: 'NeurIPS 2026',
    year: 2026,
    highlight: true,
    summary:
      'Introduces SynBench, a unified contamination-aware benchmark for evaluating differentially private LLM text generation across nine specialized datasets, combining standardized utility, fidelity, and membership-inference privacy audits.',
    paperUrl: 'https://nips.cc/virtual/2026/loc/sydney/poster/139111',
    paperLabel: 'NeurIPS Poster',
    arxivUrl: 'https://arxiv.org/abs/2509.14594',
    bibtex: `@inproceedings{sun2026synbench,
  title={SynBench: A Benchmark for Differentially Private Text Generation},
  author={Sun, Yidan and Schlegel, Viktor and Nandakumar, Srinivasan and Zahid, Iqra and Wu, Yuping and Wu, Yulong and Li, Hao and Zhang, Jie and Del-Pinto, Warren and Nenadic, Goran and Lam, Siew-Kei and Bharath, Anil Anthony},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS)},
  year={2026}
}`,
  },
  {
    id: 'term2note-emnlp-2026',
    title: 'Privacy-Preserving Generation of Clinical Narratives from Medical Terminologies',
    authors: [
      'Yuping Wu',
      'Viktor Schlegel',
      'Warren Del-Pinto',
      'Srinivasan Nandakumar',
      'et al.',
    ],
    venue: 'EMNLP 2026',
    year: 2026,
    highlight: true,
    summary:
      'Presents Term2Note, a differentially private framework for synthesizing full-length clinical narratives by decoupling content and form to condition section-wise generation on medical terms.',
    arxivUrl: 'https://arxiv.org/abs/2509.10882',
    bibtex: `@inproceedings{wu2026term2note,
  title={Privacy-Preserving Generation of Clinical Narratives from Medical Terminologies},
  author={Wu, Yuping and Schlegel, Viktor and Del-Pinto, Warren and Nandakumar, Srinivasan and others},
  booktitle={Proceedings of EMNLP},
  year={2026}
}`,
  },
  {
    id: 'dp-domain-text-cikm-2025',
    title: 'Evaluating Differentially Private Generation of Domain-Specific Text',
    authors: [
      'Yidan Sun',
      'Viktor Schlegel',
      'Srinivasan Nandakumar',
      'Iqra Zahid',
      'et al.',
    ],
    venue: 'CIKM 2025',
    year: 2025,
    highlight: true,
    summary:
      'Systematically evaluates differentially private text generation methods on gated biomedical, clinical, and legal datasets without prior LLM exposure, analyzing utility and fidelity trade-offs under strict privacy budgets.',
    arxivUrl: 'https://arxiv.org/abs/2508.20452',
    bibtex: `@inproceedings{sun2025evaluating,
  title={Evaluating Differentially Private Generation of Domain-Specific Text},
  author={Sun, Yidan and Schlegel, Viktor and Nandakumar, Srinivasan and Zahid, Iqra and others},
  booktitle={Proceedings of the 34th ACM International Conference on Information and Knowledge Management (CIKM '25)},
  year={2025}
}`,
  },
];
