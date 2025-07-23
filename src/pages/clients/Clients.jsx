import { Button } from "primereact/button";

const Clients = () => {
  return (
    <div>
      <Button
        label="Nuevo Cliente"
        icon="pi pi-check"
        size="small"
        // onClick={handleConfirm}
      />
      <Button
        label="Lista Clientes"
        icon="pi pi-check"
        size="small"
        // onClick={handleConfirm}
      />
      <Button
        label="Buscar Cliente"
        icon="pi pi-check"
        size="small"
        // onClick={handleConfirm}
      />
    </div>
  );
};

export default Clients;
