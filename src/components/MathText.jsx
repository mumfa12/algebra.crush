import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

function renderLatex(expr, displayMode = false) {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
    });
  } catch {
    return expr;
  }
}

function formatInlineFormatting(text, keyPrefix) {
  if (!text) return null;
  // Split by **bold**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={`${keyPrefix}-b-${idx}`}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function parseMathAndText(input, keyPrefix = 'm') {
  if (typeof input !== 'string') return input;

  // Match $$...$$ (display) or $...$ (inline)
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  const tokens = input.split(regex);

  return tokens.map((token, idx) => {
    if (!token) return null;
    if (token.startsWith('$$') && token.endsWith('$$') && token.length > 4) {
      const latex = token.slice(2, -2);
      return (
        <span
          key={`${keyPrefix}-d-${idx}`}
          className="math-display-block"
          dangerouslySetInnerHTML={{ __html: renderLatex(latex, true) }}
        />
      );
    }
    if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
      const latex = token.slice(1, -1);
      return (
        <span
          key={`${keyPrefix}-i-${idx}`}
          className="math-inline"
          dangerouslySetInnerHTML={{ __html: renderLatex(latex, false) }}
        />
      );
    }
    return formatInlineFormatting(token, `${keyPrefix}-f-${idx}`);
  });
}

export function MathText({ children, text, className = '', as: Tag = 'div', inline = false }) {
  const raw = typeof text === 'string' ? text : typeof children === 'string' ? children : '';
  if (!raw) return null;

  if (inline) {
    return <span className={className}>{parseMathAndText(raw, 'in')}</span>;
  }

  // Split paragraphs by double newline while preserving single newline breaks
  const paragraphs = raw.split(/\n{2,}/);
  if (paragraphs.length === 1 && !raw.includes('\n')) {
    return <Tag className={className}>{parseMathAndText(raw, 'p0')}</Tag>;
  }

  return (
    <Tag className={`math-rich-text ${className}`}>
      {paragraphs.map((para, pIdx) => {
        const lines = para.split('\n');
        return (
          <p key={`para-${pIdx}`} className="math-paragraph">
            {lines.map((line, lIdx) => (
              <React.Fragment key={`line-${pIdx}-${lIdx}`}>
                {lIdx > 0 && <br />}
                {parseMathAndText(line, `p${pIdx}l${lIdx}`)}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </Tag>
  );
}

export function FormulaCard({ formula, nama, keterangan, accentColor = '#6366f1' }) {
  if (!formula) return null;
  // Strip outer $ if accidentally included
  const cleanFormula = formula.trim().replace(/^\$\$?|\$\$?$/g, '');
  const html = renderLatex(cleanFormula, true);

  return (
    <div className="formula-card" style={{ '--accent-color': accentColor }}>
      {nama && <div className="formula-card-title">{nama}</div>}
      <div
        className="formula-card-math"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {keterangan && (
        <div className="formula-card-desc">
          <MathText text={keterangan} inline />
        </div>
      )}
    </div>
  );
}

export default MathText;
