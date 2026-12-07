import { useState } from "react";
import PropTypes from "prop-types";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";

const fields = [
  { name: "name", label: "Nombre", required: true },
  { name: "surname", label: "Apellidos", required: true },
  { name: "taxId", label: "DNI/NIF" },
  { name: "address", label: "Dirección" },
  { name: "postalCode", label: "Código postal" },
  { name: "phone", label: "Teléfono principal" },
  { name: "mobile", label: "Móvil" },
  { name: "company", label: "Empresa" },
];

const emptyClient = Object.fromEntries(fields.map(({ name }) => [name, ""]));

const NewClientDialog = ({ visible, onHide, onSubmit }) => {
  const [client, setClient] = useState(emptyClient);

  const onChange = (event) => {
    const { name, value } = event.target;
    setClient((currentClient) => ({ ...currentClient, [name]: value }));
  };

  const onClose = () => {
    setClient(emptyClient);
    onHide();
  };

  const onFormSubmit = (event) => {
    event.preventDefault();
    onSubmit(client);
    setClient(emptyClient);
  };

  return (
    <Dialog
      header="Nuevo cliente"
      visible={visible}
      onHide={onClose}
      modal
      draggable={false}
      style={{ width: "min(90vw, 48rem)" }}
    >
      <form onSubmit={onFormSubmit}>
        <div className="grid">
          {fields.map(({ name, label, required }) => (
            <div className="col-12 md:col-6" key={name}>
              <label className="block mb-2" htmlFor={`client-${name}`}>
                {label}
              </label>
              <InputText
                id={`client-${name}`}
                name={name}
                value={client[name]}
                onChange={onChange}
                required={required}
                className="w-full"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-content-end gap-2 mt-3">
          <Button
            type="button"
            label="Cancelar"
            icon="pi pi-times"
            severity="secondary"
            onClick={onClose}
          />
          <Button
            type="submit"
            label="Guardar"
            icon="pi pi-check"
          />
        </div>
      </form>
    </Dialog>
  );
};

NewClientDialog.propTypes = {
  visible: PropTypes.bool.isRequired,
  onHide: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default NewClientDialog;
