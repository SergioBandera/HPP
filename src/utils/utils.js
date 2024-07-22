import { IVA } from "../constants";

export const calcFullPrice = (
  name,
  cleanPrice,
  articleForm,
  setArticleForm
) => {
  if (cleanPrice) {
    const tax = (cleanPrice * IVA) / 100;
    const priceWithTax = cleanPrice + tax;
    if (name === "articlePriceNoTax") {
      setArticleForm({
        ...articleForm,
        [name]: cleanPrice,
        articlePriceWithTax: priceWithTax,
      });
    } else {
      setArticleForm({
        ...articleForm,
        [name]: cleanPrice,
        sellFullPrice: priceWithTax,
      });
    }
    manipulateClassName("articlePriceWithTax", cleanPrice);
    manipulateClassName("sellFullPrice", cleanPrice);
  } else {
    setArticleForm({
      ...articleForm,
      [name]: cleanPrice,
      sellFullPrice: cleanPrice,
    });
    manipulateClassName("articlePriceWithTax", cleanPrice);
    manipulateClassName("sellFullPrice", cleanPrice);
  }
};

export const calcNoTaxPrice = (
  name,
  fullPrice,
  articleForm,
  setArticleForm
) => {
  const tax = (fullPrice * IVA) / 100;
  const priceWithoutTax = fullPrice - tax;
  if (name === "articlePriceWithTax") {
    setArticleForm({
      ...articleForm,
      [name]: fullPrice,
      articlePriceNoTax: priceWithoutTax,
    });
  } else {
    setArticleForm({
      ...articleForm,
      [name]: fullPrice,
      sellPriceNoTax: priceWithoutTax,
    });
  }
};

export const addClassNameError = (array) => {
  array.forEach((element) => {
    const html = document.querySelectorAll(`[name="${element}"]`);
    html.forEach((el) => {
      el.classList.add("input-error");
    });
  });
};
export const manipulateClassName = (name, value) => {
  if (value !== "" && value !== 0 && value !== null) {
    const elem = document.querySelector(`[name="${name}"]`);
    elem.classList.remove("input-error");
  } else {
    const elem = document.querySelector(`[name="${name}"]`);
    elem.classList.add("input-error");
  }
};

export const checkIsFormCompleted = (form) => {
  const invalidForm = [];
  if (form.isStock === false) {
    Object.entries(form).forEach(([key, value]) => {
      if (
        key !== "isStock" &&
        key !== "stock" &&
        key !== "minStock" &&
        (value === "" || value === 0)
      )
        invalidForm.push(key);
    });
  } else {
    Object.entries(form).forEach(([key, value]) => {
      if (value === "" || value === 0 || value === null) invalidForm.push(key);
    });
  }
  if (invalidForm.length >= 1) addClassNameError(invalidForm);

  return invalidForm;
};
