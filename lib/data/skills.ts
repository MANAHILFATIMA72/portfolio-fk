export interface SkillCategory {
  category: string
  skills: string[]
}

export const skillsCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'Python', 'Java', 'C', 'C#', 'TypeScript'],
  },
  {
    category: 'Frontend',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'EJS'],
  },
  {
    category: 'Mobile & Game',
    skills: ['React Native', 'Flutter', 'Unity', 'C#', 'Android', 'iOS'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'Python/FastAPI', 'REST APIs', 'Socket.io', 'Google OAuth'],
  },
  {
    category: 'Databases & Cloud',
    skills: ['MongoDB', 'Supabase', 'Firebase', 'Cloudflare R2', 'Firebase Storage'],
  },
  {
    category: 'Deployment',
    skills: ['Render', 'Railway', 'Koyeb', 'Vercel'],
  },
  {
    category: 'Design & Documentation',
    skills: ['Figma', 'FigJam', 'Canva', 'Adobe Illustrator', 'Mermaid', 'draw.io', 'BPMN'],
  },
]
