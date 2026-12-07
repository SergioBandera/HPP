import { useState } from "react";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { FilterMatchMode } from "primereact/api";
import { InputText } from "primereact/inputtext";
import NewClientDialog from "../../components/new-client-dialog/NewClientDialog";
import { mockClients } from "./clients.mock";

const columns = [
  { field: "name", header: "Nombre" },
  { field: "surname", header: "Apellidos" },
  { field: "taxId", header: "DNI/NIF" },
  { field: "address", header: "Dirección" },
  { field: "postalCode", header: "Código postal" },
  { field: "phone", header: "Teléfono principal" },
  { field: "mobile", header: "Móvil" },
  { field: "company", header: "Empresa" },
];

const initialFilters = {
  global: { value: null, matchMode: FilterMatchMode.CONTAINS },
};

const Clients = () => {
  const [clients, setClients] = useState(mockClients);
  const [filters, setFilters] = useState(initialFilters);
  const [isNewClientDialogOpen, setIsNewClientDialogOpen] = useState(false);

  const onGlobalFilterChange = (event) => {
    setFilters({
      global: {
        value: event.target.value,
        matchMode: FilterMatchMode.CONTAINS,
      },
    });
  };

  const addClient = (client) => {
    setClients((currentClients) => [
      ...currentClients,
      { ...client, id: Date.now() },
    ]);
    setIsNewClientDialogOpen(false);
  };

  const header = (
    <div className="flex flex-wrap justify-content-between align-items-center gap-3">
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText
          type="search"
          value={filters.global.value ?? ""}
          onChange={onGlobalFilterChange}
          placeholder="Buscar cliente"
          aria-label="Buscar clientes"
        />
      </span>
      <Button
        label="Nuevo cliente"
        icon="pi pi-plus"
        onClick={() => setIsNewClientDialogOpen(true)}
      />
    </div>
  );

  return (
    <main className="card m-3">
      <h1 className="text-center">Clientes</h1>
      <DataTable
        value={clients}
        dataKey="id"
        filters={filters}
        globalFilterFields={columns.map((column) => column.field)}
        header={header}
        showGridlines
        resizableColumns
        scrollable
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        tableStyle={{ minWidth: "70rem" }}
        emptyMessage="No se encontraron clientes."
      >
        {columns.map((column) => (
          <Column
            key={column.field}
            field={column.field}
            header={column.header}
            sortable
          />
        ))}
      </DataTable>
      <NewClientDialog
        visible={isNewClientDialogOpen}
        onHide={() => setIsNewClientDialogOpen(false)}
        onSubmit={addClient}
      />
    </main>
  );
};

export default Clients;
