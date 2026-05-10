'use client';

import { useState } from 'react';
import { Link } from 'next/link';
import { CheckCircle, AlertCircle, Database, Brain, Bot, Zap, Globe } from 'lucide-react';
import './page.css';

const settings = [
  { section: 'AI Providers', items: [
    { key: 'openai', label: 'OpenAI API', desc: 'GPT-4o, GPT-4o-mini for chat', icon: Zap, status: true },
    { key: 'anthropic', label: 'Anthropic API', desc: 'Claude for reasoning', icon: Brain, status: false },
  ]},
  { section: 'Database', items: [
    { key: 'supabase', label: 'Supabase', desc: 'PostgreSQL + Auth + Storage', icon: Database, status: true },
  ]},
  { section: 'Agents', items: [
    { key: 'reddit', label: 'Reddit Agent', desc: 'Community research & engagement', icon: Globe, status: true },
    { key: 'frontend', label: 'Frontend Agent', desc: 'Code generation', icon: Bot, status: true },
  ]},
  { section: 'RAG / Memory', items: [
    { key: 'mem0', label: 'Mem0', desc: 'Persistent memory across sessions', icon: Brain, status: true },
  ]},
];

export default function SettingsPage() {
  return (
    <div className="settings-page">
      <header className="settings-header">
        <div className="header-left">
          <Link href="/chat" className="back-link">← Back</Link>
          <h1>Settings</h1>
        </div>
      </header>

      <div className="settings-content">
        <div className="settings-grid">
          {settings.map((section) => (
            <div key={section.section} className="settings-section">
              <h2>{section.section}</h2>
              <div className="settings-list">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className="settings-item">
                      <div className="item-icon">
                        <Icon size={16} />
                      </div>
                      <div className="item-info">
                        <h3>{item.label}</h3>
                        <p>{item.desc}</p>
                      </div>
                      <div className="item-status">
                        {item.status ? (
                          <span className="status-badge connected">
                            <CheckCircle size={10} /> Connected
                          </span>
                        ) : (
                          <span className="status-badge disconnected">
                            <AlertCircle size={10} /> Not configured
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="settings-info">
          <h3>Environment Info</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">App URL</span>
              <code>{process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3210'}</code>
            </div>
            <div className="info-item">
              <span className="info-label">Supabase</span>
              <code>{process.env.NEXT_PUBLIC_SUPABASE_URL ? '✓ Configured' : '✗ Not set'}</code>
            </div>
            <div className="info-item">
              <span className="info-label">Mem0</span>
              <code>{process.env.MEM0_API_KEY ? '✓ Configured' : '✗ Not set'}</code>
            </div>
            <div className="info-item">
              <span className="info-label">OpenAI</span>
              <code>{process.env.OPENAI_API_KEY ? '✓ Configured' : '✗ Not set'}</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}