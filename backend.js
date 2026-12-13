const INFRN_BACKEND = {
  enabled: true,
  url: SUPABASE_URL + "/functions/v1/checkout"
};

async function submitOrderToBackend(order) {
  const response = await fetch(INFRN_BACKEND.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_PUBLISHABLE_KEY
    },
    body: JSON.stringify(order),
    signal: AbortSignal.timeout(30000)
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.success) {
    throw new Error(
      result.error || `Order submission failed (${response.status})`
    );
  }

  if (!result.reference) {
    throw new Error("Order reference missing. Check Supabase before retrying.");
  }

  return result;
}