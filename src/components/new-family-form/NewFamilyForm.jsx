import PropTypes from "prop-types";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";
import { postSuppliers } from "../../utils/apiUtils";
import SupplierConfirmDialog from "../supplier-confirm-dialog/SupplierConfirmDialog";

const NewFamilyForm = ({ isOpenFamilyForm }) => {
  const [payload, setPayload] = useState({});
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [fetchData, setFetchData] = useState([]);

  const closeDialog = () => {
    setIsOpenDialog(false);
  };
  const showDialog = () => {
    setIsOpenDialog(true);
  };

  const onChangeForm = (e) => {
    const { name, value } = e.target;
    setPayload((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const confirmSupplier = async () => {
    try {
      const data = await postSuppliers(payload);
      setFetchData(data);
      showDialog();
    } catch (error) {
      showDialog();
      setFetchData({
        msg: "Error al conectar con la BBDD",
      });
    }
  };

  return (
    <div className="flex flex-column flex-wrap gap-3 mt-3 ">
      <div className="border-600 border-2 border-round  ">
        <h3 className="flex justify-content-center">Crea un proveedor nuevo</h3>
        <div className="flex justify-content-center align-items-center gap-3 mt-4">
          <div className="flex flex-column align-items-center ">
            <label htmlFor="provider">Proveedor</label>
            <InputText name="name" className="mt-2" onChange={onChangeForm} />
            <small>Nombre proveedor</small>
          </div>
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">Código</label>
            <InputText name="code" className="mt-2" onChange={onChangeForm} />
            <small>Código único para proveedor</small>
          </div>
        </div>
        <div className="flex justify-content-center gap-3 mt-4 mb-4">
          <Button
            label="Confirmar"
            icon="pi pi-check"
            size="small"
            onClick={confirmSupplier}
          />
          <Button
            label="Cancelar"
            icon="pi pi-times"
            size="small"
            onClick={isOpenFamilyForm}
          />
        </div>
      </div>
      <SupplierConfirmDialog
        isOpenDialog={isOpenDialog}
        data={fetchData}
        closeDialog={closeDialog}
      />
    </div>
  );
};

NewFamilyForm.propTypes = {
  isOpenFamilyForm: PropTypes.func,
};

export default NewFamilyForm;
