import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { FilterMatchMode } from "primereact/api";
import { getSuppliers } from "../../utils/apiUtils";
import { useAppContext } from "../../context/AppContext";

const DialogSupplierList = ({ isOpenSupplierList, onClose }) => {
  const { setError, setIsLoading } = useAppContext();
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });

  const [products, setProducts] = useState([]);
  const columns = [
    { field: "code", header: "Código" },
    { field: "name", header: "Proveedor" },
  ];
  const obtainSuppliers = async () => {
    setIsLoading(true);
    try {
      const response = await getSuppliers();
      setProducts(response.familyList || []);
    } catch (error) {
      setError(error?.message || "No se pudieron obtener los proveedores");
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (isOpenSupplierList) {
      obtainSuppliers();
    }
  }, [isOpenSupplierList]);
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
      header="Lista de Proveedores"
      closeOnEscape
      draggable={false}
      visible={isOpenSupplierList}
      style={{ width: "50vw" }}
      onHide={onCloseList}
    >
      <InputText
        type="search"
        onChange={onGlobalFilterChange}
        placeholder="Buscar"
      />
      <DataTable
        value={products}
        filters={filters}
        tableStyle={{ minWidth: "40vw" }}
      >
        {columns.map((col) => (
          <Column key={col.field} field={col.field} header={col.header} />
        ))}
      </DataTable>
    </Dialog>
  );
};

DialogSupplierList.propTypes = {
  isOpenSupplierList: PropTypes.bool,
  onClose: PropTypes.func,
};

export default DialogSupplierList;
