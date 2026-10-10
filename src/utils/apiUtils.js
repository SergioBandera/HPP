const API_BASE_URL = "http://localhost:27017";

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
