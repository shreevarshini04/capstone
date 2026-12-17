export const CATEGORIES = [
  { value: 'Rights', label: "Women's Rights", about: 'Laws that protect you at home and at work.' },
  { value: 'Scheme', label: 'Government Schemes', about: 'Financial and welfare support you can apply for.' },
  { value: 'Helpline', label: 'Helplines', about: 'Numbers to call when you need help.' },
  { value: 'Organization', label: 'Support Organizations', about: 'Bodies that offer guidance and legal aid.' },
];

export const categoryLabel = (value) =>
  CATEGORIES.find((c) => c.value === value)?.label || value;
