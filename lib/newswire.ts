import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { cleanHtml, plain } from './feed.mjs';

export type NewswireType = 'daily' | 'weekly';

export interface NewswirePost {
  slug: string;
  path: string;
  title: string;
  date: string;
  type: NewswireType;
  summary: string;
  html: string;
  filename: string;
}

export interface NewswireSummary extends Omit<NewswirePost, 'html'> {
  minutes: number;
}

const NEWSWIRE_DIR = 'content/newswire';
const FILENAME_PATTERN = /^(\d{4}-\d{2}-\d{2})-(daily|weekly)\.md$/;

function parseMarkdown(content: string): string {
  let html = content
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^\s*[-*]\s+(.+)$/gm, '<li>$1</li>')
    .replace(/^\s*(\d+)\.\s+(.+)$/gm, '<li>$2</li>')
    .replace(/^>\s*(.+)$/gm, '<blockquote><p>$1</p></blockquote>')
    .replace(/^---$/gm, '<hr/>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" loading="lazy"/>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  const lines = html.split('\n');
  const result: string[] = [];
  let inList = false;
  let inTable = false;
  let tableRows: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      tableRows.push(trimmed);
      continue;
    } else if (inTable) {
      result.push(renderTable(tableRows));
      inTable = false;
      tableRows = [];
    }

    if (trimmed.startsWith('<li>')) {
      if (!inList) {
        result.push('<ul>');
        inList = true;
      }
      result.push(trimmed);
    } else {
      if (inList) {
        result.push('</ul>');
        inList = false;
      }
      if (trimmed && !trimmed.startsWith('<h') && !trimmed.startsWith('<blockquote') && !trimmed.startsWith('<hr')) {
        result.push(`<p>${trimmed}</p>`);
      } else if (trimmed) {
        result.push(trimmed);
      }
    }
  }

  if (inList) result.push('</ul>');
  if (inTable) result.push(renderTable(tableRows));

  return result.join('\n')
    .replace(/<p><\/p>/g, '')
    .replace(/<p>(<h[1-6]>)/g, '$1')
    .replace(/(<\/h[1-6]>)<\/p>/g, '$1')
    .replace(/<p>(<ul>)/g, '$1')
    .replace(/(<\/ul>)<\/p>/g, '$1')
    .replace(/<p>(<blockquote>)/g, '$1')
    .replace(/(<\/blockquote>)<\/p>/g, '$1')
    .replace(/<p>(<hr\/>)<\/p>/g, '$1')
    .replace(/<p>(<table>)/g, '$1')
    .replace(/(<\/table>)<\/p>/g, '$1')
    .replace(/<p>(<img[^>]+\/>)<\/p>/g, '<figure>$1</figure>');
}

function renderTable(rows: string[]): string {
  if (rows.length < 2) return '';

  const parseRow = (row: string) =>
    row.split('|').slice(1, -1).map(cell => cell.trim());

  const headers = parseRow(rows[0]);
  const isAlignRow = (row: string) => /^\|[\s\-:|]+\|$/.test(row);
  const dataStartIndex = isAlignRow(rows[1]) ? 2 : 1;

  let html = '<table><thead><tr>';
  for (const h of headers) {
    html += `<th>${h}</th>`;
  }
  html += '</tr></thead><tbody>';

  for (let i = dataStartIndex; i < rows.length; i++) {
    const cells = parseRow(rows[i]);
    html += '<tr>';
    for (const cell of cells) {
      html += `<td>${cell}</td>`;
    }
    html += '</tr>';
  }
  html += '</tbody></table>';
  return html;
}

interface ParsedFrontmatter {
  title?: string;
  date?: string;
  type?: string;
  summary?: string;
}

function parseFrontmatter(content: string): { frontmatter: ParsedFrontmatter; body: string } {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { frontmatter: {}, body: content };

  const [, yaml, body] = match;
  const frontmatter: ParsedFrontmatter = {};

  for (const line of yaml.split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();
    value = value.replace(/^["']|["']$/g, '');
    if (key === 'title') frontmatter.title = value;
    else if (key === 'date') frontmatter.date = value;
    else if (key === 'type') frontmatter.type = value;
    else if (key === 'summary') frontmatter.summary = value;
  }

  return { frontmatter, body };
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  post?: NewswirePost;
}

export function validateNewswireFile(filename: string, content: string): ValidationResult {
  const errors: string[] = [];

  const filenameMatch = filename.match(FILENAME_PATTERN);
  if (!filenameMatch) {
    errors.push(`Invalid filename "${filename}": must match YYYY-MM-DD-(daily|weekly).md`);
    return { valid: false, errors };
  }

  const [, filenameDate, filenameType] = filenameMatch;
  const { frontmatter, body } = parseFrontmatter(content);

  if (!frontmatter.title) {
    errors.push(`Missing required frontmatter field: title`);
  }
  if (!frontmatter.date) {
    errors.push(`Missing required frontmatter field: date`);
  } else {
    const dateMatch = frontmatter.date.match(/^\d{4}-\d{2}-\d{2}$/);
    if (!dateMatch) {
      errors.push(`Invalid date format "${frontmatter.date}": must be YYYY-MM-DD`);
    }
  }
  if (!frontmatter.type) {
    errors.push(`Missing required frontmatter field: type`);
  } else if (frontmatter.type !== 'daily' && frontmatter.type !== 'weekly') {
    errors.push(`Invalid type "${frontmatter.type}": must be "daily" or "weekly"`);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const slug = filename.replace(/\.md$/, '');
  const html = cleanHtml(parseMarkdown(body.trim()));

  return {
    valid: true,
    errors: [],
    post: {
      slug,
      path: `/newswire/${slug}/`,
      title: frontmatter.title!,
      date: new Date(frontmatter.date!).toISOString(),
      type: frontmatter.type as NewswireType,
      summary: frontmatter.summary || plain(html).slice(0, 200),
      html,
      filename,
    },
  };
}

export async function getNewswirePosts(): Promise<NewswirePost[]> {
  if (!existsSync(NEWSWIRE_DIR)) return [];

  const files = readdirSync(NEWSWIRE_DIR).filter(f => f.endsWith('.md') && f !== 'README.md');
  const posts: NewswirePost[] = [];
  const warnings: string[] = [];

  for (const filename of files) {
    const content = readFileSync(join(NEWSWIRE_DIR, filename), 'utf8');
    const result = validateNewswireFile(filename, content);

    if (result.valid && result.post) {
      posts.push(result.post);
    } else {
      warnings.push(`Skipping ${filename}: ${result.errors.join('; ')}`);
    }
  }

  if (warnings.length > 0 && process.env.NODE_ENV !== 'production') {
    console.warn('Newswire validation warnings:');
    warnings.forEach(w => console.warn('  - ' + w));
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function summarizeNewswire(post: NewswirePost): NewswireSummary {
  const { html, ...rest } = post;
  const wordCount = plain(html).split(/\s+/).length;
  return {
    ...rest,
    minutes: Math.max(1, Math.ceil(wordCount / 230)),
  };
}

export async function getNewswirePost(slug: string): Promise<NewswirePost | undefined> {
  const posts = await getNewswirePosts();
  return posts.find(p => p.slug === slug);
}

export function formatNewswireDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(dateStr));
}

export function shortNewswireDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(dateStr));
}
