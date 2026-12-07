const API_BASE_URL = "/api";

const dispatchError = async (response) => {
  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    const msg = errorText || response.statusText || "Error HTTP";
    throw new Error(`HTTP ${response.status}: ${msg}`);
  }
  return response;
};

const handleFetch = async (fetchPromise) => {
  try {
    const response = await fetchPromise;
    await dispatchError(response);
    return await response.json();
  } catch (error) {
    throw new Error("Error de red" + " " + error);
  }
};

export const getSuppliers = async () => {
  return await handleFetch(fetch(`${API_BASE_URL}/families`));
};

export const getArticles = async () => {
  return await handleFetch(fetch(`${API_BASE_URL}/articles`));
};

export const postSuppliers = async (payload) => {
  return await handleFetch(
    fetch(`${API_BASE_URL}/families/addNew`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
};

export const postArticles = async (payload) => {
  return await handleFetch(
    fetch(`${API_BASE_URL}/articles/addNew`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
};

const parseVerifactuResponse = async (response, operation) => {
  const responseText = await response.text();
  try {
    return {
      httpStatus: response.status,
      httpOk: response.ok,
      body: JSON.parse(responseText),
    };
  } catch {
    throw new Error(
      `${operation}: el backend devolvió una respuesta no JSON (HTTP ${response.status}).`,
    );
  }
};

export const postVerifactuInvoice = async (payload) => {
  const response = await fetch("/api/verifactu", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseVerifactuResponse(response, "No se pudo interpretar el envío VeriFactu");
};

export const getVerifactuInvoice = async (invoiceId) => {
  const response = await fetch(
    `/api/verifactu/${encodeURIComponent(invoiceId)}`,
  );
  return parseVerifactuResponse(response, "No se pudo consultar la factura VeriFactu");
};
