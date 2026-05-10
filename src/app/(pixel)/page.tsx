'use client';

import { useState } from 'react';
import { Plus, Eye, Code, Play, Save, Download, Undo, Redo, Box, Type, Image, Palette } from 'lucide-react';
import Link from 'next/link';
import './page.css';

// Pixel art style icon components
const IconBox = () => <Box size={14} />;
const IconType = () => <Type size={14} />;
const IconImage = () => <Image size={14} />;
const IconPalette = () => <Palette size={14} />;

interface Element {
  id: string;
  type: 'box' | 'text' | 'image';
  x: number;
  y: number;
  w: number;
  h: number;
  content: string;
  styles: Record<string, string>;
}

export default function PixelPage() {
  const [elements, setElements] = useState<Element[]>([
    { id: 'header-1', type: 'box', x: 0, y: 0, w: 12, h: 1, content: 'Welcome to Pixel Hub', styles: { background: '#6366f1', color: '#fff', fontSize: '24px', textAlign: 'center', padding: '16px' } },
    { id: 'text-1', type: 'text', x: 0, y: 1, w: 12, h: 2, content: 'Build beautiful landing pages with our visual editor. Drag elements, style them, and export.', styles: { fontSize: '16px', textAlign: 'center', padding: '20px' } },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [htmlOutput, setHtmlOutput] = useState('');
  const [showCode, setShowCode] = useState(false);

  const addElement = (type: Element['type']) => {
    const newEl: Element = {
      id: `el-${Date.now()}`,
      type,
      x: type === 'text' ? 0 : Math.floor(Math.random() * 8),
      y: type === 'text' ? elements.length : Math.floor(Math.random() * 6),
      w: type === 'image' ? 4 : 6,
      h: type === 'box' ? 2 : 1,
      content: type === 'text' ? 'New text block' : type === 'box' ? 'New Box' : '🖼️ Image placeholder',
      styles: {
        background: type === 'box' ? '#1e1e2e' : 'transparent',
        padding: '16px',
      },
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const updateElement = (id: string, updates: Partial<Element>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const generateHTML = () => {
    let html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pixel Hub Page</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', system-ui, sans-serif; background: #0a0a0f; color: #e4e4e7; padding: 40px; }
    .container { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(12, 1fr); gap: 16px; }
  `;
    
    elements.forEach(el => {
      const gridStyles = `
        grid-column: span ${el.w};
        ${el.type !== 'text' ? `grid-row: span ${el.h};` : ''}
      `;
      html += `
    #${el.id} { ${gridStyles} ${Object.entries(el.styles).map(([k, v]) => `${k}: ${v};`).join(' ')} }`;
    });

    html += `  </style>
</head>
<body>
  <div class="container">
`;
    elements.forEach(el => {
      if (el.type === 'text') {
        html += `    <p id="${el.id}">${el.content}</p>\n`;
      } else if (el.type === 'box') {
        html += `    <div id="${el.id}">${el.content}</div>\n`;
      } else {
        html += `    <div id="${el.id}"><img src="${el.content}" alt="image"/></div>\n`;
      }
    });

    html += `  </div>
</body>
</html>`;
    return html;
  };

  const selectedEl = elements.find(el => el.id === selectedId);

  return (
    <div className="pixel-page">
      {/* Header */}
      <header className="pixel-header">
        <div className="header-left">
          <Link href="/chat" className="back-link">← Back</Link>
          <h1>Pixel Editor</h1>
          <span className="badge">Visual HTML Builder</span>
        </div>
        <div className="header-actions">
          <button className="toolbar-btn" onClick={() => setPreviewMode(!previewMode)}>
            {previewMode ? <Code size={16} /> : <Eye size={16} />}
            {previewMode ? 'Edit' : 'Preview'}
          </button>
          <button className="toolbar-btn" onClick={() => { setHtmlOutput(generateHTML()); setShowCode(true); }}>
            <Code size={16} /> HTML
          </button>
          <button className="toolbar-btn primary">
            <Save size={16} /> Save
          </button>
        </div>
      </header>

      <div className="editor-layout">
        {/* Toolbar */}
        <div className="toolbar">
          <div className="toolbar-section">
            <span className="toolbar-label">Add Elements</span>
            <button className="tool-btn" onClick={() => addElement('box')}>
              <IconBox /> Box
            </button>
            <button className="tool-btn" onClick={() => addElement('text')}>
              <IconType /> Text
            </button>
            <button className="tool-btn" onClick={() => addElement('image')}>
              <IconImage /> Image
            </button>
          </div>

          {selectedEl && !previewMode && (
            <div className="toolbar-section">
              <span className="toolbar-label">Edit: {selectedEl.id}</span>
              <div className="style-row">
                <label>BG Color</label>
                <input
                  type="color"
                  value={selectedEl.styles.background || '#000000'}
                  onChange={(e) => updateElement(selectedEl.id, {
                    styles: { ...selectedEl.styles, background: e.target.value }
                  })}
                />
              </div>
              <div className="style-row">
                <label>Text</label>
                <input
                  type="text"
                  value={selectedEl.content}
                  onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                />
              </div>
              <div className="style-row">
                <label>Width</label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={selectedEl.w}
                  onChange={(e) => updateElement(selectedEl.id, { w: parseInt(e.target.value) })}
                />
                <span>{selectedEl.w}/12</span>
              </div>
              <button className="toolbar-btn danger" onClick={() => deleteElement(selectedEl.id)}>
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Canvas */}
        <div className="canvas-area">
          {!previewMode ? (
            <div className="pixel-canvas">
              <div className="grid-overlay">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="grid-col" />
                ))}
              </div>
              {elements.map((el) => (
                <div
                  key={el.id}
                  className={`canvas-element ${el.type} ${selectedId === el.id ? 'selected' : ''}`}
                  style={{
                    gridColumn: `${el.x + 1} / span ${el.w}`,
                    gridRow: `${el.y + 1} / span ${el.h}`,
                    ...el.styles,
                  }}
                  onClick={() => setSelectedId(el.id)}
                >
                  <span className="el-label">{el.type}</span>
                  {el.content}
                </div>
              ))}
              {elements.length === 0 && (
                <div className="empty-canvas">
                  <p>Click + Add Elements to start building</p>
                </div>
              )}
            </div>
          ) : (
            <div className="preview-pane">
              <iframe
                srcDoc={generateHTML()}
                title="Preview"
                className="preview-frame"
              />
            </div>
          )}
        </div>

        {/* Properties panel */}
        {selectedEl && !previewMode && (
          <div className="properties-panel">
            <h3>Properties</h3>
            <div className="prop-group">
              <label>ID</label>
              <code>{selectedEl.id}</code>
            </div>
            <div className="prop-group">
              <label>Type</label>
              <span className="badge">{selectedEl.type}</span>
            </div>
            <div className="prop-group">
              <label>Position</label>
              <code>X: {selectedEl.x}, Y: {selectedEl.y}</code>
            </div>
            <div className="prop-group">
              <label>Size</label>
              <code>W: {selectedEl.w}, H: {selectedEl.h}</code>
            </div>
            <div className="prop-group">
              <label>Content</label>
              <textarea
                value={selectedEl.content}
                onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
                rows={3}
              />
            </div>
          </div>
        )}
      </div>

      {/* Code Modal */}
      {showCode && (
        <div className="code-modal">
          <div className="code-modal-content">
            <div className="code-modal-header">
              <h3>Generated HTML</h3>
              <div className="code-actions">
                <button onClick={() => navigator.clipboard.writeText(htmlOutput)}>Copy</button>
                <button onClick={() => setShowCode(false)}>Close</button>
              </div>
            </div>
            <textarea readOnly value={htmlOutput} className="code-textarea" />
          </div>
        </div>
      )}
    </div>
  );
}