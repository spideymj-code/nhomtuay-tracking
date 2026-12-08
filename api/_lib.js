
export async function callGas(action, data = {}) {
  const url = process.env.GAS_WEB_APP_URL;
  const secret = process.env.GAS_INTERNAL_SECRET;

  if (!url || !secret) {
    throw new Error("Missing GAS environment settings");
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
      action,
      secret,
      ...data
    })
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Google Apps Script request failed");
  }

  return result;
}

export function sendJson(res, status, data) {
  return res.status(status).json(data);
}

export function normalizePhone(phone) {
  let value = String(phone || "").replace(/\D/g, "");

  if (value.startsWith("66") && value.length === 11) {
    value = "0" + value.slice(2);
  }

  return value;
}
