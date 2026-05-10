'use client';

import { useState } from 'react';
import { Plus, Copy, Trash2, Eye, Download, BarChart2, TrendingUp, Zap, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { FUNNEL_TEMPLATES } from '@/lib/funnel/templates';
import './page.css';

export default function FunnelPage() {
  const [pages, setPages] = useState<Array<{ id: string; name: string; template: string; status: string }>>([
    { id: 'demo-1', name: 'Main Landing Page', template: 'sales-letter', status: 'published' },
    { id: 'demo-2', name: 'Product Launch', template: 'dan-kennedy', status: 'draft' },
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showBuilder, setShowBuilder] = useState(false);
  const [newPageName, setNewPageName] = useState('');

  const createNewPage = () => {
    if (!newPageName.trim()) return;
    const newPage = {
      id: `page-${Date.now()}`,
      name: newPageName,
      template: selectedTemplate || 'sales-letter',
      status: 'draft',
    };
    setPages([...pages, newPage]);
    setNewPageName('');
    setShowBuilder(false);
  };

  return (
    <div className="funnel-page">
      <header className="funnel-header">
        <div className="header-left">
          <Link href="/chat" className="back-link">← Back</Link>
          <h1>AI Funnel Builder</h1>
          <span className="badge">Powered by Gemini</span>
        </div>
        <div className="header-actions">
          <button className="toolbar-btn" onClick={() => setShowBuilder(true)}>
            <Plus size={16} /> New Page
          </button>
        </div>
      </header>

      <div className="funnel-content">
        {/* Stats Row */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-value">{pages.length}</span>
            <span className="stat-label">Total Pages</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{pages.filter(p => p.status === 'published').length}</span>
            <span className="stat-label">Published</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{pages.filter(p => p.status === 'draft').length}</span>
            <span className="stat-label">Drafts</span>
          </div>
          <div className="stat-card accent">
            <span className="stat-value">{FUNNEL_TEMPLATES.length}</span>
            <span className="stat-label">Templates</span>
          </div>
        </div>

        {/* Templates Section */}
        <section className="section">
          <h2>Template Library</h2>
          <div className="templates-grid">
            {FUNNEL_TEMPLATES.map((t) => (
              <div
                key={t.id}
                className={`template-card ${selectedTemplate === t.id ? 'selected' : ''}`}
                onClick={() => setSelectedTemplate(t.id === selectedTemplate ? null : t.id)}
              >
                <div className="template-preview">
                  <span className="template-icon">📄</span>
                </div>
                <div className="template-info">
                  <h3>{t.name}</h3>
                  <p>{t.description}</p>
                  <span className="template-category">{t.category}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pages Section */}
        <section className="section">
          <h2>Your Pages</h2>
          <div className="pages-list">
            {pages.map((page) => (
              <div key={page.id} className="page-card">
                <div className="page-info">
                  <h3>{page.name}</h3>
                  <span className={`status-badge ${page.status}`}>{page.status}</span>
                  <span className="page-template">{page.template}</span>
                </div>
                <div className="page-actions">
                  <button className="icon-btn" title="Preview"><Eye size={16} /></button>
                  <button className="icon-btn" title="Edit"><BarChart2 size={16} /></button>
                  <button className="icon-btn" title="Duplicate"><Copy size={16} /></button>
                  <button className="icon-btn danger" title="Delete"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
            {pages.length === 0 && (
              <div className="empty-state">
                <TrendingUp size={40} />
                <p>No pages yet. Create your first funnel!</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* New Page Modal */}
      {showBuilder && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Funnel Page</h2>
            <div className="modal-form">
              <div className="form-group">
                <label>Page Name</label>
                <input
                  type="text"
                  value={newPageName}
                  onChange={(e) => setNewPageName(e.target.value)}
                  placeholder="e.g., Summer Sale Landing Page"
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label>Template {selectedTemplate && `(${FUNNEL_TEMPLATES.find(t => t.id === selectedTemplate)?.name})`}</label>
                <div className="template-select">
                  {FUNNEL_TEMPLATES.slice(0, 4).map((t) => (
                    <button
                      key={t.id}
                      className={`template-option ${selectedTemplate === t.id ? 'selected' : ''}`}
                      onClick={() => setSelectedTemplate(t.id)}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowBuilder(false)}>Cancel</button>
                <button className="btn-primary" onClick={createNewPage}>
                  <Zap size={16} /> Generate with AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}