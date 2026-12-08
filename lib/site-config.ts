export type SocialLink = { label: string; href: string }

export const siteConfig = {
  name: 'Palash Verma',
  portfolio: 'https://palashverma.tech',
  description: "Analyze actual user-level A/B-test outcomes with conversion intervals, exact tests, allocation checks and an evidence-grounded Gemini explanation.",
  socials: [
    { label: 'Portfolio', href: 'https://palashverma.tech' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/palash-verma' },
    { label: 'GitHub', href: 'https://github.com/neil856' },
  ] as SocialLink[],
}
