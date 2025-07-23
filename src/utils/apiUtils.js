export const getSuppliers = async () => {
  const response = await fetch("http://localhost:27017/families");
  const data = await response.json();
  return data;
};
export const getArticles = async () => {
  const response = await fetch("http://localhost:27017/articles");
  const data = await response.json();
  return data;
};
export const postSuppliers = async (payload) => {
  const response = await fetch("http://localhost:27017/families/addNew", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  return data;
};
export const postArticles = async (payload) => {
  const response = await fetch("http://localhost:27017/articles/addNew", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  return data;
};
