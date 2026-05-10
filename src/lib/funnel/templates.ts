export interface FunnelTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail?: string;
  defaultStyles: Record<string, string>;
}

export const FUNNEL_TEMPLATES: FunnelTemplate[] = [
  {
    id: 'sales-letter',
    name: 'Classic Sales Letter',
    description: 'Direct response sales page with strong CTA and scarcity',
    category: 'sales',
    defaultStyles: { primaryColor: '#ff4444', fontSize: '16px', maxWidth: '800px' },
  },
  {
    id: 'autoscripts',
    name: 'AutoScripts',
    description: 'Automated webinar script style with countdown timers',
    category: 'webinar',
    defaultStyles: { primaryColor: '#4a90d9', fontSize: '15px', maxWidth: '900px' },
  },
  {
    id: 'dan-kennedy',
    name: 'Dan Kennedy Style',
    description: 'Long-form direct marketing with heavy copy blocks',
    category: 'sales',
    defaultStyles: { primaryColor: '#2c3e50', fontSize: '14px', maxWidth: '750px' },
  },
  {
    id: 'grant-cardone',
    name: 'Grant Cardone Style',
    description: 'High energy, discount-focused with urgency elements',
    category: 'sales',
    defaultStyles: { primaryColor: '#e74c3c', fontSize: '16px', maxWidth: '850px' },
  },
  {
    id: 'ecom',
    name: 'E-commerce Product Page',
    description: 'Product showcase with pricing, features, and buy button',
    category: 'ecommerce',
    defaultStyles: { primaryColor: '#27ae60', fontSize: '15px', maxWidth: '1000px' },
  },
  {
    id: 'nlp',
    name: 'NLP Persuasion Copy',
    description: 'Neuro-linguistic programming style with psychological hooks',
    category: 'sales',
    defaultStyles: { primaryColor: '#8e44ad', fontSize: '15px', maxWidth: '800px' },
  },
  {
    id: 'textbuilder',
    name: 'TextBuilder AI Style',
    description: 'Long-form content with heavy formatting and bullets',
    category: 'content',
    defaultStyles: { primaryColor: '#2980b9', fontSize: '15px', maxWidth: '850px' },
  },
  {
    id: 'kingkong',
    name: 'KingKong Sales Letter',
    description: 'Aggressive direct response with bold claims and guarantees',
    category: 'sales',
    defaultStyles: { primaryColor: '#c0392b', fontSize: '16px', maxWidth: '800px' },
  },
];