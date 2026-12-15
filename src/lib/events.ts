/** Cross-section signal: scroll to Projects and open one project's modal. */
export const OPEN_PROJECT = 'open-project';

export const openProject = (id: string) => {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT, { detail: id })), 450);
};
