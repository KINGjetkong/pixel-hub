'use client';

import { useState } from 'react';
import { Plus, User, Edit2, Trash2, Copy } from 'lucide-react';
import Link from 'next/link';
import './page.css';

const personas = [
  { id: '1', name: 'Pixel Assistant', description: 'Default AI assistant for general tasks', color: '#6366f1', systemPrompt: 'You are a helpful AI assistant on Pixel Hub...' },
  { id: '2', name: 'Code Wizard', description: 'Specialized in code generation and debugging', color: '#22c55e', systemPrompt: 'You are an expert programmer specializing in...' },
  { id: '3', name: 'Marketing Pro', description: 'Funnel copy, sales pages, advertising', color: '#f472b6', systemPrompt: 'You are a direct response marketing expert...' },
];

export default function PersonasPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="personas-page">
      <header className="personas-header">
        <div className="header-left">
          <Link href="/chat" className="back-link">← Back</Link>
          <h1>AI Personas</h1>
          <span className="badge">{personas.length} Personas</span>
        </div>
        <button className="btn-primary">
          <Plus size={16} /> New Persona
        </button>
      </header>

      <div className="personas-content">
        <div className="personas-list">
          {personas.map((persona) => (
            <div
              key={persona.id}
              className={`persona-card ${selectedId === persona.id ? 'selected' : ''}`}
              onClick={() => setSelectedId(persona.id)}
            >
              <div className="persona-avatar" style={{ background: persona.color }}>
                <User size={20} color="white" />
              </div>
              <div className="persona-info">
                <h3>{persona.name}</h3>
                <p>{persona.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedId && (
          <div className="persona-editor">
            <div className="editor-header">
              <h2>{personas.find(p => p.id === selectedId)?.name}</h2>
              <div className="editor-actions">
                <button className="icon-btn"><Edit2 size={14} /></button>
                <button className="icon-btn"><Copy size={14} /></button>
                <button className="icon-btn danger"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="editor-body">
              <div className="form-group">
                <label>Name</label>
                <input type="text" defaultValue={personas.find(p => p.id === selectedId)?.name} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea defaultValue={personas.find(p => p.id === selectedId)?.description} rows={2} />
              </div>
              <div className="form-group">
                <label>System Prompt</label>
                <textarea defaultValue={personas.find(p => p.id === selectedId)?.systemPrompt} rows={8} />
              </div>
              <div className="form-group">
                <label>Color</label>
                <input type="color" defaultValue={personas.find(p => p.id === selectedId)?.color} />
              </div>
            </div>
            <div className="editor-footer">
              <button className="btn-secondary">Cancel</button>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}