export const site = {
  name: 'Bao Huynh',
  email: 'phuocbaohuynh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/huynh-phuoc-bao-38208a172',
  credly: 'https://www.credly.com/users/bao-huynh-phuoc',
  upwork: 'https://www.upwork.com/freelancers/~0142b906d24ae5a128',
};

export const links = [
  { label: 'Upwork', href: site.upwork },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Credly', href: site.credly },
].filter((l) => l.href);

export const formatDate = (d: Date, lang: 'en' | 'vi' = 'en') =>
  d.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
