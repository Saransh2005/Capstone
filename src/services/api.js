/**
 * UdyamSathi MERN API Client
 * Seamlessly connects to Express/Node.js backend at http://localhost:5001/api
 * Includes Admin Bearer Token authentication and graceful offline fallback.
 */

import { INITIAL_SCHEMES } from '../data/schemes';
import { INITIAL_PARTNERS } from '../data/partners';
import { evaluateAllSchemes } from './eligibilityEngine';
import { generateAssistantResponse } from './ragAssistant';

const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5001/api').trim().replace(/\/+$/, '');
const API_BASE_URL = RAW_API_URL.endsWith('/api') ? RAW_API_URL : `${RAW_API_URL}/api`;
const ADMIN_TOKEN_KEY = 'udyamsathi_admin_token';

export function getAdminToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
  } catch {
    // ignore storage errors
  }
}

export function clearAdminToken() {
  try {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

function getAuthHeaders(extra = {}) {
  const token = getAdminToken();
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

/**
 * Check if the Express MERN server & MongoDB are online
 */
export async function checkBackendStatus() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) throw new Error('Health check failed');
    return await res.json();
  } catch (err) {
    return { status: 'offline', mongoConnected: false, mode: 'offline-cache', error: err.message };
  }
}

/**
 * Admin: Server-side login returning signed Bearer token
 */
export async function loginAdminApi(passcode) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
      signal: AbortSignal.timeout(3000)
    });
    const data = await res.json();
    if (res.ok && data.success && data.token) {
      setAdminToken(data.token);
      return { success: true, token: data.token, user: data.user };
    }
    return { success: false, message: data.message || 'Invalid passcode.' };
  } catch (err) {
    // Fallback if Express backend is offline in standalone demo
    if (passcode === 'sih2026' || passcode === 'admin') {
      return { success: true, offline: true };
    }
    return { success: false, message: 'Server unreachable and invalid fallback passcode.' };
  }
}

/**
 * Admin: Verify persisted session token
 */
export async function verifyAdminSessionApi() {
  const token = getAdminToken();
  if (!token) return { authenticated: false };
  try {
    const res = await fetch(`${API_BASE_URL}/auth/verify`, {
      headers: getAuthHeaders(),
      signal: AbortSignal.timeout(2000)
    });
    if (!res.ok) {
      clearAdminToken();
      return { authenticated: false };
    }
    return await res.json();
  } catch {
    return { authenticated: false };
  }
}

/**
 * Admin: Fetch MongoDB audit trail & collection telemetry
 */
export async function getAuditLogsApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/audit`, {
      headers: getAuthHeaders(),
      signal: AbortSignal.timeout(3000)
    });
    if (!res.ok) return { success: false, logs: [] };
    return await res.json();
  } catch {
    return { success: false, logs: [] };
  }
}

/**
 * Admin: Reset MongoDB catalog cleanly to built-in official data
 */
export async function resetDatabaseApi() {
  try {
    const res = await fetch(`${API_BASE_URL}/audit/reset-seed`, {
      method: 'POST',
      headers: getAuthHeaders(),
      signal: AbortSignal.timeout(5000)
    });
    return await res.json();
  } catch {
    return { success: false, offline: true };
  }
}

/**
 * Fetch all schemes from MongoDB/Express backend with local fallback
 */
export async function getSchemes() {
  try {
    const res = await fetch(`${API_BASE_URL}/schemes`, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) throw new Error('Failed to fetch from backend');
    const data = await res.json();
    if (data.success && Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
    return INITIAL_SCHEMES;
  } catch {
    console.info('UdyamSathi Notice: Server unreachable, using local verified schemes.');
    return INITIAL_SCHEMES;
  }
}

/**
 * Admin: Save or update a single scheme via protected MERN API
 */
export async function upsertSchemeApi(scheme) {
  try {
    const res = await fetch(`${API_BASE_URL}/schemes`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(scheme),
      signal: AbortSignal.timeout(3000)
    });
    return await res.json();
  } catch {
    return { success: false, offline: true };
  }
}

/**
 * Admin: Delete scheme via protected MERN API
 */
export async function deleteSchemeApi(schemeId) {
  try {
    const res = await fetch(`${API_BASE_URL}/schemes/${encodeURIComponent(schemeId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
      signal: AbortSignal.timeout(3000)
    });
    return await res.json();
  } catch {
    return { success: false, offline: true };
  }
}

/**
 * Admin: Bulk upsert schemes (used after Excel Import)
 */
export async function bulkImportSchemesApi(schemes) {
  try {
    const res = await fetch(`${API_BASE_URL}/schemes/bulk`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ schemes }),
      signal: AbortSignal.timeout(5000)
    });
    return await res.json();
  } catch {
    return { success: false, offline: true };
  }
}

/**
 * Admin: Bulk upsert partners (used after Excel/CSV Import)
 */
export async function bulkImportPartnersApi(partners) {
  try {
    const res = await fetch(`${API_BASE_URL}/partners/bulk`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ partners }),
      signal: AbortSignal.timeout(5000)
    });
    return await res.json();
  } catch {
    return { success: false, offline: true };
  }
}

/**
 * Fetch partners with optional filters
 */
export async function getPartners(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.state && filters.state !== 'all') params.append('state', filters.state);
    if (filters.district && filters.district !== 'all') params.append('district', filters.district);
    if (filters.type && filters.type !== 'all') params.append('type', filters.type);
    if (filters.scheme && filters.scheme !== 'all') params.append('scheme', filters.scheme);

    const url = `${API_BASE_URL}/partners?${params.toString()}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) throw new Error('Failed to fetch partners');
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    return INITIAL_PARTNERS;
  } catch {
    console.info('UdyamSathi Notice: Server unreachable, using local partner directory.');
    return INITIAL_PARTNERS;
  }
}

/**
 * Evaluate entrepreneur profile via MERN backend or deterministic engine
 */
export async function evaluateProfile(profile, currentSchemes = INITIAL_SCHEMES) {
  try {
    const res = await fetch(`${API_BASE_URL}/evaluate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile }),
      signal: AbortSignal.timeout(3000)
    });
    if (!res.ok) throw new Error('Server evaluation failed');
    const data = await res.json();
    if (data.success && Array.isArray(data.evaluations)) {
      return data.evaluations;
    }
    return evaluateAllSchemes(currentSchemes, profile);
  } catch {
    return evaluateAllSchemes(currentSchemes, profile);
  }
}

/**
 * Grounded RAG AI Assistant chat
 */
export async function askAiAssistant({ query, language = 'en', activeScheme = null, profile = null, schemes = INITIAL_SCHEMES }) {
  try {
    const res = await fetch(`${API_BASE_URL}/assistant/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, language, activeScheme, profile }),
      signal: AbortSignal.timeout(4000)
    });
    if (!res.ok) throw new Error('Server AI chat failed');
    const data = await res.json();
    if (data.success && data.data) {
      return data.data;
    }
    return generateAssistantResponse({ query, language, activeScheme, profile, schemes });
  } catch {
    return generateAssistantResponse({ query, language, activeScheme, profile, schemes });
  }
}
