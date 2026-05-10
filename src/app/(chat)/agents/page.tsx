'use client';

import { useState } from 'react';
import { Bot, Zap, Globe, Brain, Sparkles, MessageSquare, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import './page.css';

const agents = [
  { id: 'reddit', name: 'Reddit Specialist', icon: Globe, description: 'Research communities, analyze sentiment, find trends', color: '#ff4500', enabled: true },
  { id: 'frontend', name: 'Frontend Developer', icon: Zap, description: 'Build React/HTML/CSS code, UI components', color: '#6366f1', enabled: true },
  { id: 'whimsy', name: 'Creative Whimsy', icon: Sparkles, description: 'Brainstorm wild ideas, inject creativity', color: '#f472b6', enabled: true },
  { id: 'reality', name: 'Reality Checker', icon: Brain, description: 'Fact verification, accuracy, grounded responses', color: '#22c55e', enabled: true },
  { id: 'hermes', name: 'Hermes Growth Agent', icon: Bot, description: 'Self-improving, persistent memory, scheduled tasks', color: '#fbbf24', enabled: true },
  { id: 'pixel', name: 'Pixel Office Agent', icon: MessageSquare, description: 'Visual workspace with animated characters', color: '#a855f7', enabled: false },
];

export default function AgentsPage() {
  const [activeTest, setActiveTest] = useState<string | null>(null);
  const [testResult, setTestResult] = useState('');
  const [testInput, setTestInput] = useState('');

  const testAgent = async (agentId: string) => {
    setActiveTest(agentId);
    setTestResult('Thinking...');
    try {
      const response = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentType: agentId,
          input: testInput || 'Hello! What can you help me with?',
        }),
      });
      const data = await response.json();
      setTestResult(data.response || 'No response');
    } catch (error) {
      setTestResult('Error connecting to agent');
    } finally {
      setActiveTest(null);
    }
  };

  return (
    <div className="agents-page">
      <header className="agents-header">
        <div className="header-left">
          <Link href="/chat" className="back-link">← Back</Link>
          <h1>AI Agents</h1>
          <span className="badge">Multi-Agent System</span>
        </div>
      </header>

      <div className="agents-content">
        <div className="agents-grid">
          {agents.map((agent) => {
            const Icon = agent.icon;
            return (
              <div key={agent.id} className={`agent-card ${agent.enabled ? '' : 'disabled'}`}>
                <div className="agent-icon" style={{ background: agent.color + '20', color: agent.color }}>
                  <Icon size={24} />
                </div>
                <div className="agent-info">
                  <h3>{agent.name}</h3>
                  <p>{agent.description}</p>
                  <span className={`status ${agent.enabled ? 'active' : 'inactive'}`}>
                    {agent.enabled ? <CheckCircle size={10} /> : '○'} {agent.enabled ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="agent-actions">
                  <button
                    className="test-btn"
                    onClick={() => testAgent(agent.id)}
                    disabled={!agent.enabled || activeTest === agent.id}
                  >
                    {activeTest === agent.id ? 'Testing...' : 'Test'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {testResult && (
          <div className="test-result">
            <h3>Agent Response</h3>
            <pre>{testResult}</pre>
          </div>
        )}

        <div className="test-input-section">
          <h3>Test Input</h3>
          <textarea
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Enter test message for agents..."
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}