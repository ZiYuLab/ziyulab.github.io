export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'email' | 'github' | 'scholar' | 'orcid' | 'twitter' | 'rss';
}

export interface NewsItem {
  date: string;
  content: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  detail?: string;
}

export const SITE = {
  title: 'Ziyu Lab',
  author: 'Ziyu',
  tagline: 'Researcher in Machine Learning Systems & Scientific Computing',
  description:
    'Minimalist academic homepage of Ziyu — publications, open-source research projects, technical documentation, and notes.',
  url: 'https://ziyulab.github.io',
  email: 'ziyu@example.edu',
  affiliation: 'Department of Computer Science, Example University',
  location: 'Beijing / Remote',
  avatar: '/avatar.svg',
  bio: [
    'I am a researcher working at the intersection of machine learning systems, efficient inference, and scientific computing. My research focuses on building principled, reproducible methods and lightweight open-source tools.',
    'Previously, I spent time exploring structured representations, compiler-level optimizations for neural networks, and interpretable benchmarks for long-context reasoning.',
  ],
  interests: [
    'Efficient ML Systems',
    'Structured Reasoning',
    'Scientific Computing',
    'Reproducible Benchmarks',
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Papers', href: '/papers' },
    { label: 'Projects', href: '/projects' },
    { label: 'Blog', href: '/blog' },
  ] satisfies NavItem[],
  socials: [
    { label: 'Email', href: 'mailto:ziyu@example.edu', icon: 'email' },
    { label: 'GitHub', href: 'https://github.com/ziyulab', icon: 'github' },
    {
      label: 'Scholar',
      href: 'https://scholar.google.com/',
      icon: 'scholar',
    },
    { label: 'ORCID', href: 'https://orcid.org/', icon: 'orcid' },
    { label: 'RSS', href: '/rss.xml', icon: 'rss' },
  ] satisfies SocialLink[],
  news: [
    {
      date: '2026-10',
      content: 'Paper "SparseKV: Adaptive Memory Compression for Long-Context Inference" accepted to NeurIPS 2026.',
      link: { label: 'Paper Page', href: '/papers/sparsekv-2026' },
    },
    {
      date: '2026-07',
      content: 'Released BenchLite v0.4 with reproducible evaluation pipelines and interactive CLI reports.',
      link: { label: 'Project & Docs', href: '/projects/benchlite' },
    },
    {
      date: '2026-04',
      content: 'Published a practical note on designing clean, reproducible experiment workflows in PyTorch.',
      link: { label: 'Read Post', href: '/blog/reproducible-ml-experiments' },
    },
    {
      date: '2025-12',
      content: 'Paper "TopoGrad: Geometry-Aware Regularization for Neural PDE Solvers" accepted to ICLR 2026.',
      link: { label: 'Paper Page', href: '/papers/topograd-2026' },
    },
  ] satisfies NewsItem[],
  education: [
    {
      period: '2023 – Present',
      title: 'Ph.D. Candidate in Computer Science',
      organization: 'Example University',
      detail: 'Focus on efficient machine learning systems and scientific computing.',
    },
    {
      period: '2019 – 2023',
      title: 'B.Eng. in Computer Science and Technology',
      organization: 'Example University',
      detail: 'Graduated with Honors; thesis on sparse attention kernels.',
    },
  ] satisfies TimelineItem[],
  service: [
    'Reviewer: NeurIPS (2025, 2026), ICML (2025, 2026), ICLR (2026)',
    'Teaching Assistant: CS302 Deep Learning Systems (Spring 2025)',
  ],
};
