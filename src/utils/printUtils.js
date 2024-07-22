export const formWarningText = (value) => {
  switch (value) {
    case "code":
      return "Código";
    case "name":
      return "Nombre";
    case "date":
      return "Fecha";
    case "sellPriceNoTax":
      return "Precio de venta";
    case "articlePriceNoTax":
      return "Precio de venta";
    case "stock":
      return "Stock";
    case "minStock":
      return "Stock mínimo";
    case "articlePriceWithTax":
      return "Precio Artículo";
    case "sellFullPrice":
      return "Precio de venta sin IVA";
    case "description":
      return "Descripción del artículo";
    default:
      break;
  }
};
