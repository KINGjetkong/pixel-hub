import { createFunnelPage, getFunnelPages, updateFunnelPage, getChatHistory } from '../supabase';
import { generateFunnelPage } from '../agents';
import { addMemory } from '../mem0';

export interface FunnelTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail?: string;
  defaultStyles: Record<string, string>;
}

// Pre-built templates from ai-funnel-builder-pro
export const FUNNEL_TEMPLATES: FunnelTemplate[] = [
  {
    id: 'sales-letter',
    name: 'Classic Sales Letter',
    description: 'Direct response sales page with strong CTA',
    category: 'sales',
    defaultStyles: { primaryColor: '#ff4444', fontSize: '16px' },
  },
  {
    id: 'autoscripts',
    name: 'AutoScripts',
    description: 'Automated webinar script style',
    category: 'webinar',
    defaultStyles: { primaryColor: '#4a90d9', fontSize: '15px' },
  },
  {
    id: 'dan-kennedy',
    name: 'Dan Kennedy Style',
    description: 'Direct marketing copy style',
    category: 'sales',
    defaultStyles: { primaryColor: '#2c3e50', fontSize: '14px' },
  },
  {
    id: 'grant-cardone',
    name: 'Grant Cardone Style',
    description: 'High energy, discount-focused',
    category: 'sales',
    defaultStyles: { primaryColor: '#e74c3c', fontSize: '16px' },
  },
  {
    id: 'ecom',
    name: 'E-commerce Product Page',
    description: 'Product展示 with buy button',
    category: 'ecommerce',
    defaultStyles: { primaryColor: '#27ae60', fontSize: '15px' },
  },
  {
    id: 'nlp',
    name: 'NLP Persuasion Copy',
    description: 'Neuro-linguistic programming style',
    category: 'sales',
    defaultStyles: { primaryColor: '#8e44ad', fontSize: '15px' },
  },
  {
    id: 'textbuilder',
    name: 'TextBuilder AI Style',
    description: 'Long-form content with heavy formatting',
    category: 'content',
    defaultStyles: { primaryColor: '#2980b9', fontSize: '15px' },
  },
  {
    id: 'kingkong',
    name: 'KingKong Sales Letter',
    description: 'Aggressive direct response',
    category: 'sales',
    defaultStyles: { primaryColor: '#c0392b', fontSize: '16px' },
  },
];

export async function createAndSaveFunnel(
  name: string,
  templateId: string,
  productDescription: string,
  styles: Record<string, string>
) {
  const template = FUNNEL_TEMPLATES.find(t => t.id === templateId) || FUNNEL_TEMPLATES[0];
  
  // Generate content using AI agents
  const { html, css } = await generateFunnelPage(
    template.name,
    productDescription,
    { ...template.defaultStyles, ...styles }
  );
  
  // Save to Supabase
  const page = await createFunnelPage({
    name,
    template_id: templateId,
    html_content: html,
    css_content: css,
    status: 'draft',
    metadata: { template, styles, productDescription },
  });
  
  await addMemory(`Created funnel page: ${name} using ${template.name} template`, {
    type: 'funnel_created',
    pageId: page.id,
  });
  
  return page;
}

export async function publishFunnel(pageId: string) {
  return updateFunnelPage(pageId, { status: 'published' });
}

export async function duplicateFunnel(pageId: string, newName: string) {
  const pages = await getFunnelPages();
  const original = pages.find(p => p.id === pageId);
  if (!original) throw new Error('Page not found');
  
  return createFunnelPage({
    name: newName,
    template_id: original.template_id || '',
    html_content: original.html_content || '',
    css_content: original.css_content || '',
    status: 'draft',
    metadata: original.metadata || {},
  });
}

export { getFunnelPages, updateFunnelPage };