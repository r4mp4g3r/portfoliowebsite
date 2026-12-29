import { personalData } from '../data/personalData';
import { projects } from '../data/projects';

// Split the resume text into the parts the agent can look up.
const HEADINGS = {
  EDUCATION: 'education',
  'PROFESSIONAL EXPERIENCE': 'experience',
  SKILLS: 'skills',
  PROJECTS: 'older_projects',
  COMPETITIONS: 'competitions',
};

const sections = { intro: [] };
let current = 'intro';
for (const line of personalData.resume.split('\n')) {
  const heading = HEADINGS[line.trim()];
  if (heading) {
    current = heading;
    sections[current] = [];
  } else {
    sections[current].push(line);
  }
}

export const intro = sections.intro.join('\n').trim();
const SECTION_NAMES = [...Object.values(HEADINGS), 'interests'];

const readResume = ({ section }) => {
  if (section === 'interests') return personalData.additionalInfo;
  return sections[section]?.join('\n').trim() || { error: `Unknown section. Use one of: ${SECTION_NAMES.join(', ')}` };
};

const getProjects = ({ ids }) => {
  const found = projects.filter((project) => ids?.includes(project.id));
  return found.length ? found : projects.map(({ id, title, type }) => ({ id, title, type }));
};

const getGithubRepos = async () => {
  try {
    const res = await fetch('https://api.github.com/users/r4mp4g3r/repos?sort=pushed&per_page=100', {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return { error: 'GitHub is not available right now.' };
    const repos = await res.json();
    return repos
      .filter((repo) => !repo.fork)
      .map(({ name, description, language, html_url, pushed_at }) => ({
        name, description, language, url: html_url, lastUpdated: pushed_at?.slice(0, 10),
      }));
  } catch {
    return { error: 'GitHub is not available right now.' };
  }
};

const titleOf = (id) => projects.find((project) => project.id === id)?.title;

const TOOLS = {
  get_projects: {
    description: `Get details of Ram's featured projects. Available: ${projects.map((p) => `${p.id} (${p.title}, ${p.type})`).join('; ')}`,
    parameters: {
      type: 'object',
      properties: {
        ids: { type: 'array', items: { type: 'string', enum: projects.map((p) => p.id) } },
      },
      required: ['ids'],
    },
    run: getProjects,
    label: ({ ids }) => {
      const titles = Array.isArray(ids) ? ids.map(titleOf).filter(Boolean) : [];
      return titles.length ? `Looked up ${titles.join(' and ')}` : 'Looked through projects';
    },
  },
  read_resume: {
    description: "Read one section of Ram's resume. older_projects holds university projects that are not featured on the site.",
    parameters: {
      type: 'object',
      properties: { section: { type: 'string', enum: SECTION_NAMES } },
      required: ['section'],
    },
    run: readResume,
    label: ({ section }) =>
      SECTION_NAMES.includes(section) ? `Read resume: ${section.replace('_', ' ')}` : 'Read resume',
  },
  get_github_repos: {
    description: "List Ram's public GitHub repositories, live from GitHub.",
    parameters: { type: 'object', properties: {} },
    run: getGithubRepos,
    label: () => 'Checked GitHub',
  },
};

export const toolDefinitions = Object.entries(TOOLS).map(([name, { description, parameters }]) => ({
  type: 'function',
  function: { name, description, parameters },
}));

export const runTool = async (name, rawArguments) => {
  const tool = Object.hasOwn(TOOLS, name) ? TOOLS[name] : null;
  if (!tool) return { label: 'Tried an unknown tool', result: { error: 'Unknown tool' } };

  let args = {};
  try {
    args = JSON.parse(rawArguments || '{}') || {};
  } catch {
    // Fall through with no arguments; the tool answers with its options.
  }
  return { label: tool.label(args), result: await tool.run(args) };
};
