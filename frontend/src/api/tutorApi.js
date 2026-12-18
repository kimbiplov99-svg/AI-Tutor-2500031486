const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const FALLBACK_DATA = {
  home: { message: 'welcome to AI Tutor project' },
  demo: { message: 'kl University' },
  askquestion: { message: 'what is LLM', Answer: 'Large Language Model' },
  student: { id: 1, name: 'Ram', gender: 'male', course: 'DSA' },
  students: [
    { id: 1, name: 'Ram', gender: 'male', course: 'DSA' },
    { id: 2, name: 'sita', gender: 'female', course: 'DSA' },
    { id: 3, name: 'klu', gender: 'female', course: 'DSA' },
  ],
};

async function fetchJson(endpoint) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    return { ok: true, data, source: 'live' };
  } catch (error) {
    return { ok: false, error: error.message, source: 'fallback' };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getHome() {
  const res = await fetchJson('/');
  return res.ok ? res : { ...res, data: FALLBACK_DATA.home };
}

export async function getDemo() {
  const res = await fetchJson('/demo');
  return res.ok ? res : { ...res, data: FALLBACK_DATA.demo };
}

export async function getAskQuestion() {
  const res = await fetchJson('/askquestion');
  return res.ok ? res : { ...res, data: FALLBACK_DATA.askquestion };
}

export async function getStudent() {
  const res = await fetchJson('/student');
  return res.ok ? res : { ...res, data: FALLBACK_DATA.student };
}

export async function getStudents() {
  const res = await fetchJson('/students');
  return res.ok ? res : { ...res, data: FALLBACK_DATA.students };
}

export async function testEndpoint(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return fetchJson(normalized);
}
