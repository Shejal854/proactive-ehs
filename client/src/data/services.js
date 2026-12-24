import content from '../content.json';

export const services = [
  {
    slug: 'environment',
    name: 'Environmental Management',
    summary: 'ETP, STP, UF and RO operations and maintenance',
    image: 'environment',
    title: 'Protecting the environment through responsible business practices',
    intro: 'Environmental consulting and compliance support for industrial, commercial, institutional and manufacturing organizations.',
    sections: ['2.1', '2.2']
  },
  {
    slug: 'safety',
    name: 'Occupational Health & Safety',
    summary: 'Safety audits, risk assessment and ISO support',
    image: 'safety',
    title: 'Preventing incidents. Protecting people.',
    intro: 'We help organizations establish and maintain effective occupational health and safety management systems.',
    sections: ['3.1', '3.2', '3.3']
  },
  {
    slug: 'fire-safety',
    name: 'Fire Safety',
    summary: 'Audits, training, AMC, refilling and HPT',
    image: 'fire',
    title: 'Protecting lives, assets and business continuity',
    intro: 'Preventing fire incidents, improving protection arrangements and strengthening emergency response.',
    sections: ['4.1', '4.2', '4.3']
  },
  {
    slug: 'industrial-safety',
    name: 'Industrial Risk Management',
    summary: 'Machine, electrical, chemical and contractor safety',
    image: 'industrial',
    title: 'Industrial safety and specialized risk management',
    intro: 'Focused support for higher-risk equipment, materials and people on your site.',
    sections: ['5.1', '5.2', '5.3', '5.4']
  },
  {
    slug: 'training',
    name: 'EHS Training',
    summary: 'Programs for employees, managers and contractors',
    image: 'training',
    title: 'Empowering people through knowledge and competency',
    intro: 'Customized EHS training for employees, supervisors, managers, contractors and emergency response personnel.',
    sections: ['6']
  },
  {
    slug: 'soft-support-services',
    name: 'Soft & Support Services',
    summary: 'Housekeeping, security, horticulture and pest control',
    image: 'soft-support',
    title: 'Reliable soft and support services for a safer workplace',
    intro: 'Operational support services that help maintain clean, secure, healthy and well-managed workplace environments.',
    sections: ['8']
  }
];

export function getServiceSections(service) {
  return service.sections.map(key => ({
    title: content[key][0] || 'Training portfolio',
    items: content[key][1]
  }));
}
