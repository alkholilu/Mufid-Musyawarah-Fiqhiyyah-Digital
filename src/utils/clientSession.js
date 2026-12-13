const CLIENT_SESSION_KEY = 'mufid_client_session_id';

/**
 * Generates and stores a stable client session ID for single-session enforcement.
 * Kept separate from Supabase's rotating JWT access_token so token refreshes
 * do not falsely trigger multi-device logout.
 */
export function createClientSessionId() {
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `sess-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(CLIENT_SESSION_KEY, id);
    } catch {
      // Ignore storage quota / private mode errors
    }
  }
  return id;
}

export function getClientSessionId(fallbackToken = '') {
  if (typeof window !== 'undefined') {
    try {
      const existing = window.sessionStorage.getItem(CLIENT_SESSION_KEY);
      if (existing) return existing;
    } catch {
      // Ignore storage errors
    }
  }
  return fallbackToken;
}

export function clearClientSessionId() {
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.removeItem(CLIENT_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}

export function getDashboardPathForRole(roleName) {
  switch (roleName) {
    case 'Admin':
      return '/dashboard/admin';
    case 'Mubahhisin':
      return '/dashboard/mubahhitsin';
    case 'Muharrir':
      return '/dashboard/muharrir';
    case 'Mushohih':
      return '/dashboard/mushohih';
    default:
      return '/Login';
  }
}
