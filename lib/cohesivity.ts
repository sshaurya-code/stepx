const TENANT = process.env.COHESIVITY_TENANT_ID!;
const APP_KEY = process.env.COHESIVITY_APP_KEY!;
const BASE = "https://cohesivity.ai";

async function dbQuery<T = Record<string, unknown>[]>(
  query: string,
  params: unknown[] = []
): Promise<{ rows: T; rowCount: number }> {
  const res = await fetch(`${BASE}/edge/database?key=${APP_KEY}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "stepx/1",
    },
    body: JSON.stringify({ query, params }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`DB error ${res.status}: ${text}`);
  }
  return res.json();
}

export const db = {
  query: dbQuery,

  async run(query: string, params: unknown[] = []) {
    return dbQuery(query, params);
  },
};

export async function verifyToken(token: string) {
  const res = await fetch(`${BASE}/edge/auth/${TENANT}/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "stepx/1",
    },
    body: JSON.stringify({ access_token: token }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.valid ? data.user : null;
}

export async function refreshToken(refreshToken: string) {
  const res = await fetch(`${BASE}/edge/auth/${TENANT}/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "stepx/1",
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  if (!res.ok) return null;
  return res.json();
}

export const googleLoginUrl = `${BASE}/edge/auth/${TENANT}/google`;
