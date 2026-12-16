export interface QuickFact {
  label: string
  value: string
}

export const aboutData = {
  intro:
    'I’m a final-year Software Engineering student at COMSATS University Islamabad, Lahore Campus (CGPA 3.66, graduating January 2027). I build games and full-stack apps that ship.',
  summary:
    'At SabaSoft Games Studio I built Pixel Gem Loop from scratch, now live on Google Play, and added 30 levels and 3 features to Arrow Rush. Outside games, I build web and mobile apps with React, Next.js, Node.js, FastAPI, MongoDB, Supabase and Flutter, from real-time messaging (LockTalk) to my FYP, UniMatch. I use AI tools like Cursor, Copilot and Claude every day to build faster.',
  openTo:
    'Open to Unity / Game Developer, Full-Stack and Flutter roles and internships in Lahore (on-site or hybrid) or remote.',
  quickFacts: [
    { label: 'University', value: 'COMSATS Lahore' },
    { label: 'CGPA', value: '3.66 / 4.00' },
    { label: 'Graduating', value: 'Jan 2027' },
    { label: 'Experience', value: 'Junior Unity Dev' },
    { label: 'Certified', value: 'Micro1 (2026)' },
    { label: 'Location', value: 'Lahore, Pakistan' },
  ] as QuickFact[],
}
