'use client';

import { Check, Copy } from '@/lib/icons';
import { isValidElement, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';

type TokenKind = 'plain' | 'comment' | 'string' | 'keyword' | 'type' | 'number' | 'directive';

interface Token {
  kind: TokenKind;
  value: string;
}

const LANGUAGE_LABELS: Record<string, string> = {
  ts: 'TypeScript',
  tsx: 'TSX',
  js: 'JavaScript',
  jsx: 'JSX',
  sql: 'SQL',
  dockerfile: 'Dockerfile',
  docker: 'Dockerfile',
  yaml: 'YAML',
  yml: 'YAML',
  bash: 'Bash',
  sh: 'Shell',
  json: 'JSON',
  http: 'HTTP',
  text: 'Text',
};

const KEYWORDS_BY_FAMILY: Record<string, Set<string>> = {
  js: new Set([
    'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default',
    'delete', 'else', 'enum', 'export', 'extends', 'false', 'finally', 'for', 'from',
    'function', 'if', 'implements', 'import', 'in', 'instanceof', 'interface', 'let',
    'new', 'null', 'of', 'private', 'protected', 'public', 'readonly', 'return', 'static',
    'switch', 'this', 'throw', 'true', 'try', 'type', 'typeof', 'undefined', 'var', 'void', 'while',
  ]),
  sql: new Set([
    'SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'INDEX', 'UNIQUE', 'ON', 'CONCURRENTLY', 'ALTER', 'ADD', 'COLUMN',
    'PRIMARY', 'KEY', 'REFERENCES', 'NOT', 'NULL', 'DEFAULT', 'CHECK', 'BEGIN', 'COMMIT',
    'ROLLBACK', 'FOR', 'CONFLICT', 'DO', 'NOTHING', 'RETURNING', 'JOIN', 'LEFT', 'INNER',
    'ORDER', 'BY', 'GROUP', 'LIMIT', 'EXPLAIN', 'ANALYZE', 'AND', 'OR', 'AS', 'IN', 'EXISTS',
    'select', 'from', 'where', 'insert', 'into', 'values', 'update', 'set', 'delete',
    'create', 'table', 'index', 'unique', 'on', 'begin', 'commit', 'rollback', 'returning',
  ]),
  docker: new Set([
    'FROM', 'AS', 'WORKDIR', 'COPY', 'RUN', 'ENV', 'ARG', 'EXPOSE', 'USER', 'CMD', 'ENTRYPOINT', 'HEALTHCHECK',
  ]),
  bash: new Set([
    'if', 'then', 'else', 'fi', 'for', 'do', 'done', 'export', 'local', 'return', 'exit', 'set',
  ]),
};

const TOKEN_CLASSES: Record<TokenKind, string> = {
  plain: 'text-stone-100',
  comment: 'text-stone-400 italic',
  string: 'text-emerald-300',
  keyword: 'text-amber-300 font-medium',
  type: 'text-sky-300',
  number: 'text-orange-300',
  directive: 'text-violet-300',
};

function getLanguageFamily(lang: string): 'js' | 'sql' | 'docker' | 'yaml' | 'bash' | 'json' | 'plain' {
  const normalized = lang.toLowerCase();
  if (['ts', 'tsx', 'js', 'jsx'].includes(normalized)) return 'js';
  if (normalized === 'sql') return 'sql';
  if (['dockerfile', 'docker'].includes(normalized)) return 'docker';
  if (['yaml', 'yml'].includes(normalized)) return 'yaml';
  if (['bash', 'sh', 'shell'].includes(normalized)) return 'bash';
  if (normalized === 'json') return 'json';
  return 'plain';
}

function tokenizeLine(line: string, family: ReturnType<typeof getLanguageFamily>): Token[] {
  if (family === 'plain' || line.length === 0) {
    return [{ kind: 'plain', value: line }];
  }

  const tokens: Token[] = [];
  let i = 0;

  const push = (kind: TokenKind, value: string) => {
    if (!value) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.value += value;
    } else {
      tokens.push({ kind, value });
    }
  };

  while (i < line.length) {
    const rest = line.slice(i);

    // Line comments
    if (
      (family === 'js' && rest.startsWith('//')) ||
      (family === 'sql' && rest.startsWith('--')) ||
      ((family === 'docker' || family === 'yaml' || family === 'bash') && rest.startsWith('#'))
    ) {
      push('comment', rest);
      break;
    }

    // YAML key at start of token
    if (family === 'yaml' && i === line.search(/\S/)) {
      const yamlKeyMatch = rest.match(/^([-\s]*[A-Za-z0-9_.-]+)(\s*:)/);
      if (yamlKeyMatch) {
        push('type', yamlKeyMatch[1]);
        push('plain', yamlKeyMatch[2]);
        i += yamlKeyMatch[0].length;
        continue;
      }
    }

    // Strings: single, double, or backtick
    const ch = line[i];
    if (ch === '"' || ch === "'" || (family === 'js' && ch === '`')) {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j += 1;
          break;
        }
        j += 1;
      }
      const strVal = line.slice(i, j);
      if (family === 'json' && line.slice(j).trimStart().startsWith(':')) {
        push('type', strVal);
      } else {
        push('string', strVal);
      }
      i = j;
      continue;
    }

    // Numbers
    const numMatch = rest.match(/^\b\d+(?:\.\d+)?\b/);
    if (numMatch) {
      push('number', numMatch[0]);
      i += numMatch[0].length;
      continue;
    }

    // Decorators / directives / flags
    if ((family === 'js' && ch === '@') || (family === 'bash' && rest.startsWith('--'))) {
      const dirMatch = rest.match(/^(@[A-Za-z_]\w*|--[A-Za-z0-9_-]+)/);
      if (dirMatch) {
        push('directive', dirMatch[0]);
        i += dirMatch[0].length;
        continue;
      }
    }

    // Identifiers & keywords
    const idMatch = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (idMatch) {
      const word = idMatch[0];
      const kwSet = KEYWORDS_BY_FAMILY[family];
      if (kwSet?.has(word)) {
        push('keyword', word);
      } else if (
        family === 'js' &&
        /^[A-Z][A-Za-z0-9_]*$/.test(word) &&
        word !== word.toUpperCase()
      ) {
        push('type', word);
      } else if (family === 'yaml' && (word === 'true' || word === 'false' || word === 'null')) {
        push('keyword', word);
      } else {
        push('plain', word);
      }
      i += word.length;
      continue;
    }

    push('plain', ch);
    i += 1;
  }

  return tokens;
}

function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join('');
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return '';
}

function extractCodeDetails(children: ReactNode): { code: string; language: string } {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    const className = children.props.className ?? '';
    const langMatch = className.match(/language-([\w-]+)/);
    const language = langMatch ? langMatch[1] : 'text';
    const raw = extractText(children.props.children);
    return {
      code: raw.replace(/\n$/, ''),
      language,
    };
  }
  return {
    code: extractText(children).replace(/\n$/, ''),
    language: 'text',
  };
}

export default function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<'pre'>) {
  const [copied, setCopied] = useState(false);
  const { code, language } = extractCodeDetails(children);
  const family = getLanguageFamily(language);
  const label = LANGUAGE_LABELS[language.toLowerCase()] ?? language.toUpperCase();
  const lines = code.split('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-stone-800 bg-stone-950 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-800/90 bg-stone-900/90 px-4 py-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-stone-400 uppercase">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-stone-400 hover:bg-stone-800 hover:text-stone-100"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre
        {...props}
        className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-stone-100"
      >
        <code>
          {lines.map((line, lineIdx) => {
            const tokens = tokenizeLine(line, family);
            return (
              <span key={lineIdx} className="block min-h-[1.5rem]">
                {tokens.map((token, tokIdx) => (
                  <span key={tokIdx} className={TOKEN_CLASSES[token.kind]}>
                    {token.value}
                  </span>
                ))}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
