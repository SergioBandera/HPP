import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { FilterMatchMode } from "primereact/api";
import { getArticles } from "../../utils/apiUtils";
import { useAppContext } from "../../context/AppContext";

const DialogArticlesList = ({ isOpenArticleList, onClose }) => {
  const { setError, setIsLoading } = useAppContext();
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });

  const [products, setProducts] = useState([]);
  const stockTemplate = (rowData) => {
    if (!rowData.isStock) {
      return "Stock";
    } else {
      return rowData.stock > 0 ? rowData.stock : "Sin stock";
    }
  };
  const columns = [
    { field: "code", header: "Código", sortable: true },
    { field: "name", header: "Nombre", sortable: true },
    { field: "date", header: "Fecha", sortable: true },
    // { field: "stock", header: "Stock", sortable: true },
    {
      field: "stock",
      header: "Stock",
      body: stockTemplate,
      sortable: true,
    },
    { field: "articlePriceNoTax", header: "Precio", sortable: true },
    { field: "articlePriceWithTax", header: "Precio IVA", sortable: true },
    { field: "sellPriceNoTax", header: "Venta", sortable: true },
    { field: "sellFullPrice", header: "Venta IVA", sortable: true },
    { field: "description", header: "Descripción", sortable: true },
  ];
  const obtainArticles = async () => {
    setIsLoading(true);
    try {
      const response = await getArticles();
      setProducts(response.articlesList || []);
    } catch (error) {
      setError(error?.message || "No se pudieron obtener los artículos");
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (isOpenArticleList) {
      obtainArticles();
    }
  }, [isOpenArticleList]);
  const onCloseList = () => {
    setFilters("");
    onClose();
  };
  const onGlobalFilterChange = (event) => {
    const value = event.target.value;
    setFilters((prevFilters) => ({
      ...prevFilters,
      global: { value: value, matchMode: FilterMatchMode.CONTAINS },
    }));
  };
  return (
    <Dialog
      header="Lista de Artículos"
      closeOnEscape
      draggable={false}
      visible={isOpenArticleList}
      style={{ width: "80vw" }}
      onHide={onCloseList}
    >
      <InputText
        type="search"
        onChange={onGlobalFilterChange}
        placeholder="Buscar"
      />
      <DataTable
        showGridlines
        resizableColumns
        value={products}
        filters={filters}
        tableStyle={{ minWidth: "50vw" }}
        scrollable
      >
        {columns.map((col) => (
          <Column
            key={col.field}
            field={col.field}
            header={col.header}
            sortable={col.sortable}
            body={col.body}
          />
        ))}
      </DataTable>
    </Dialog>
  );
};

DialogArticlesList.propTypes = {
  isOpenArticleList: PropTypes.bool,
  onClose: PropTypes.func,
};

export default DialogArticlesList;
