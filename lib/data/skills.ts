export interface SkillCategory {
  category: string
  skills: string[]
}

export const skillsCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Dart', 'SQL'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'Redux'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'Firebase', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    category: 'Mobile',
    skills: ['Flutter', 'React Native', 'iOS', 'Android', 'Cross-platform'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'Firebase', 'Supabase', 'Redis', 'MySQL'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['Vercel', 'Netlify', 'AWS', 'Google Cloud', 'Docker', 'GitHub Actions', 'CI/CD'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman', 'Terminal', 'Linux', 'Mac'],
  },
  {
    category: 'AI & ML',
    skills: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision'],
  },
]
