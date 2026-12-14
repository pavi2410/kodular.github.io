/**
 * Build an apps.new deep link that opens Creator with a prefilled AI prompt
 * and starts a fresh project. Use `appsNewPromptUrl(prompt)` for links that
 * need to be baked into HTML at build time, and
 * `appsNewPrompt.setPrompt(prompt)` inside a page script for live input.
 */
export const APPS_NEW_BASE = 'https://apps.new/';

export function appsNewPromptUrl(prompt) {
  const text = String(prompt ?? '').trim();
  const params = new URLSearchParams();
  if (text) params.set('p', text);
  params.set('new', '1');
  return `${APPS_NEW_BASE}?${params.toString()}`;
}

export const appsNewPrompt = {
  getPrompt() {
    return String(this._prompt ?? '').trim();
  },
  setPrompt(prompt) {
    this._prompt = String(prompt ?? '');
  },
  url() {
    return appsNewPromptUrl(this.getPrompt());
  },
};
