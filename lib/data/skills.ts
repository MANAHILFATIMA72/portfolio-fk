export interface SkillCategory {
  category: string
  skills: string[]
}

export const skillsCategories: SkillCategory[] = [
  {
    category: 'Game Development',
    skills: ['Unity 6 / 2022', 'C#', 'DOTween', 'Shader integration', 'NavMesh AI', 'Animator & Mixamo', 'Ad SDKs & IAP', 'Android builds'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'EJS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Socket.io', 'Google OAuth'],
  },
  {
    category: 'Mobile & Desktop',
    skills: ['Flutter', 'Dart', 'React Native', 'Electron'],
  },
  {
    category: 'Data & Cloud',
    skills: ['MongoDB', 'Supabase', 'Firebase', 'Cloudflare R2', 'Render', 'Railway', 'Koyeb'],
  },
  {
    category: 'Languages',
    skills: ['JavaScript', 'Python', 'C#', 'Java', 'Dart', 'C'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git & GitHub', 'Docker', 'Jira', 'Visual Studio', 'Agile/Scrum', 'Code reviews', 'JUnit'],
  },
  {
    category: 'AI Tools',
    skills: ['Cursor', 'GitHub Copilot', 'Claude API', 'Gemini API'],
  },
]
