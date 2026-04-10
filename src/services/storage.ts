import type { GeneratedOnePager } from '../types';

const STORAGE_KEY = 'reodev_onepagers';
const ANTHROPIC_KEY_STORAGE = 'reodev_anthropic_key';
const OPENAI_KEY_STORAGE = 'reodev_openai_key';

/**
 * Save a generated one-pager to localStorage.
 */
export function saveOnePager(data: GeneratedOnePager): void {
  const all = getAllOnePagers();
  // Replace if slug already exists
  const idx = all.findIndex((op) => op.slug === data.slug);
  if (idx >= 0) {
    all[idx] = data;
  } else {
    all.unshift(data); // newest first
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

/**
 * Retrieve a single one-pager by slug.
 */
export function getOnePager(slug: string): GeneratedOnePager | null {
  const all = getAllOnePagers();
  return all.find((op) => op.slug === slug) || null;
}

/**
 * Retrieve all generated one-pagers.
 */
export function getAllOnePagers(): GeneratedOnePager[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Delete a one-pager by slug.
 */
export function deleteOnePager(slug: string): void {
  const all = getAllOnePagers().filter((op) => op.slug !== slug);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

/**
 * Get the stored Anthropic API key.
 */
export function getAnthropicKey(): string | null {
  return localStorage.getItem(ANTHROPIC_KEY_STORAGE);
}

/**
 * Set the Anthropic API key.
 */
export function setAnthropicKey(key: string): void {
  localStorage.setItem(ANTHROPIC_KEY_STORAGE, key);
}

/**
 * Get the stored OpenAI API key.
 */
export function getOpenAiKey(): string | null {
  return localStorage.getItem(OPENAI_KEY_STORAGE);
}

/**
 * Set the OpenAI API key.
 */
export function setOpenAiKey(key: string): void {
  localStorage.setItem(OPENAI_KEY_STORAGE, key);
}
