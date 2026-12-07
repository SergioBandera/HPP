const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const offsetDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDate(date);
};

export const mockBoxSheetEntries = [
  {
    id: 1,
    date: offsetDate(0),
    time: "09:15",
    type: "Artículo",
    description: "Teclado inalámbrico",
    quantity: 1,
    unitPrice: 24.9,
    paid: true,
  },
  {
    id: 2,
    date: offsetDate(0),
    time: "10:30",
    type: "Servicio",
    description: "Reparación de equipo",
    quantity: 1,
    unitPrice: 45,
    paid: true,
  },
  {
    id: 3,
    date: offsetDate(0),
    time: "12:05",
    type: "Artículo",
    description: "Cable HDMI",
    quantity: 2,
    unitPrice: 8.5,
    paid: true,
  },
  {
    id: 4,
    date: offsetDate(0),
    time: "16:20",
    type: "Servicio",
    description: "Mantenimiento de ordenador",
    quantity: 1,
    unitPrice: 35,
    paid: true,
  },
  {
    id: 5,
    date: offsetDate(-1),
    time: "11:00",
    type: "Artículo",
    description: "Ratón óptico",
    quantity: 1,
    unitPrice: 12.5,
    paid: true,
  },
  {
    id: 6,
    date: offsetDate(-1),
    time: "14:10",
    type: "Servicio",
    description: "Instalación de software",
    quantity: 1,
    unitPrice: 30,
    paid: true,
  },
];
