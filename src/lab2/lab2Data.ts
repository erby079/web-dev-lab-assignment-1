export interface Lab2SkillRow {
  id: string;
  skill: string;
  level: string;
}

export interface Lab2ProjectCard {
  id: string;
  title: string;
  description: string;
  tags: string;
}

export interface Lab2ContactInput {
  name: string;
  email: string;
  message: string;
}

export interface Lab2RubricItem {
  id: string;
  criteria: string;
  marks: number;
  passed: boolean;
}

export const LAB2_SKILLS: Lab2SkillRow[] = [
  { id: 's-html', skill: 'HTML', level: 'Proficient' },
  { id: 's-css', skill: 'CSS', level: 'Proficient' },
  { id: 's-js', skill: 'JavaScript', level: 'Learning' },
  { id: 's-git', skill: 'Git & GitHub', level: 'Intermediate' },
  { id: 's-py', skill: 'Python Basics', level: 'Intermediate' },
];

export const LAB2_PROJECTS: Lab2ProjectCard[] = [
  {
    id: 'p-1',
    title: 'Project 1 — Personal Portfolio Webpage',
    description:
      'A clean semantic HTML5 & external CSS3 portfolio featuring box-model spacing, styled skill tables, hover buttons, and a fixed Back to Top control.',
    tags: 'HTML5 · External CSS3 · Box Model',
  },
  {
    id: 'p-2',
    title: 'Project 2 — Responsive Navigation & Form Mini Project',
    description:
      'A structured multi-section webpage demonstrating sticky navigation bars, zebra-striped data tables, accessible labels, and form validation.',
    tags: 'Semantic HTML · Tables · CSS Positioning',
  },
  {
    id: 'p-3',
    title: 'Project 3 — Prompt Quizzer Console Game',
    description:
      'An interactive browser-console JavaScript quiz built with arrays, for loops, input normalization, and immediate score feedback.',
    tags: 'JavaScript · Browser Console · Loops',
  },
];

export function validateLab2Contact(input: Lab2ContactInput): {
  valid: boolean;
  error: string | null;
} {
  if (input.name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name (at least 2 characters).' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (input.message.trim().length < 6) {
    return { valid: false, error: 'Please write a message (at least 6 characters).' };
  }
  return { valid: true, error: null };
}

export function evaluateLab2Rubric(
  htmlSource: string,
  cssSource: string,
  readmeSource: string
): Lab2RubricItem[] {
  const hasSemanticStructure =
    /<header[\s>]/.test(htmlSource) &&
    /<nav[\s>]/.test(htmlSource) &&
    /<section[\s>]/.test(htmlSource) &&
    /<footer[\s>]/.test(htmlSource) &&
    /<link\s+rel="stylesheet"\s+href="style\.css"/.test(htmlSource) &&
    !/\sstyle="/.test(htmlSource);

  const hasBoxModelAndSpacing =
    /padding\s*:/.test(cssSource) &&
    /margin\s*:/.test(cssSource) &&
    /border\s*:/.test(cssSource) &&
    /<hr/.test(htmlSource);

  const hasTableAndForm =
    /<table[\s>]/.test(htmlSource) &&
    /<form[\s>]/.test(htmlSource) &&
    /required/.test(htmlSource) &&
    /nth-child\(even\)/.test(cssSource);

  const hasExpectedDesignMatch =
    /id="about"/.test(htmlSource) &&
    /id="skills"/.test(htmlSource) &&
    /id="projects"/.test(htmlSource) &&
    /id="contact"/.test(htmlSource) &&
    /position\s*:\s*fixed/.test(cssSource) &&
    /all sections are styled/i.test(readmeSource);

  const hasHoverAndSmoothScroll =
    /:hover/.test(cssSource) &&
    /scroll-behavior\s*:\s*smooth/.test(cssSource);

  return [
    {
      id: 'l2-1',
      criteria: 'Proper Structure & Semantic HTML (header, nav, section, footer)',
      marks: 1,
      passed: hasSemanticStructure,
    },
    {
      id: 'l2-2',
      criteria: 'Proper spacing with margin/box model, neat alignment',
      marks: 1,
      passed: hasBoxModelAndSpacing,
    },
    {
      id: 'l2-3',
      criteria: 'Table centered neatly and form fields complete with labels & validation',
      marks: 1,
      passed: hasTableAndForm,
    },
    {
      id: 'l2-4',
      criteria: 'Final output matches expected portfolio design with accuracy',
      marks: 1,
      passed: hasExpectedDesignMatch,
    },
    {
      id: 'l2-5',
      criteria: 'Hover effects and smooth scrolling',
      marks: 1,
      passed: hasHoverAndSmoothScroll,
    },
  ];
}
