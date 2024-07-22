import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { FilterMatchMode } from "primereact/api";
import { getSuppliers } from "../../utils/apiUtils";

const DialogSupplier = ({ openSupplierList, isOpenSupplierList }) => {
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });

  const [products, setProducts] = useState([]);
  const columns = [
    { field: "code", header: "Código" },
    { field: "name", header: "Proveedor" },
  ];
  const obtainSuppliers = async () => {
    const response = await getSuppliers();
    setProducts(response.familyList);
  };
  useEffect(() => {
    if (openSupplierList) {
      obtainSuppliers();
    }
  }, [openSupplierList]);
  const onCloseList = () => {
    setFilters("");
    isOpenSupplierList();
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
      visible={openSupplierList}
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

DialogSupplier.propTypes = {
  openSupplierList: PropTypes.bool,
  isOpenSupplierList: PropTypes.func,
};

export default DialogSupplier;
