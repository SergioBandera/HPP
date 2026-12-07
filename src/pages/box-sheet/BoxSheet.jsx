import { useState } from "react";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { InputText } from "primereact/inputtext";
import { mockBoxSheetEntries } from "./boxSheet.mock";

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const BoxSheet = () => {
  const [selectedDate, setSelectedDate] = useState(getToday);
  const entries = mockBoxSheetEntries.filter(
    (entry) => entry.paid && entry.date === selectedDate
  );
  const total = entries.reduce(
    (sum, entry) => sum + entry.quantity * entry.unitPrice,
    0
  );
  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(value);

  return (
    <main className="card m-3">
      <h1 className="text-center">Hojas de caja</h1>
      <div className="flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <label htmlFor="box-sheet-date">Ventas y servicios cobrados el día:</label>
        <InputText
          id="box-sheet-date"
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        />
      </div>
      <DataTable
        value={entries}
        dataKey="id"
        showGridlines
        emptyMessage="No hay artículos vendidos ni servicios cobrados en esta fecha."
        footer={`Total cobrado: ${formatCurrency(total)}`}
      >
        <Column field="time" header="Hora" sortable />
        <Column field="type" header="Tipo" sortable />
        <Column field="description" header="Artículo o servicio" sortable />
        <Column field="quantity" header="Cantidad" sortable />
        <Column
          field="unitPrice"
          header="Precio unitario"
          body={(entry) => formatCurrency(entry.unitPrice)}
          sortable
        />
        <Column
          header="Total"
          body={(entry) =>
            formatCurrency(entry.quantity * entry.unitPrice)
          }
          sortable
        />
      </DataTable>
    </main>
  );
};

export default BoxSheet;
