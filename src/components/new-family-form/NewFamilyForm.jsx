import PropTypes from "prop-types";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";

const NewFamilyForm = ({ isOpenFamilyForm }) => {
  return (
    <div className="flex flex-column flex-wrap gap-3 mt-3 ">
      <div className="border-600 border-2 border-round  ">
        <h3 className="flex justify-content-center">Crea un proveedor nuevo</h3>
        <div className="flex justify-content-center align-items-center gap-3 mt-4">
          <div className="flex flex-column align-items-center ">
            <label htmlFor="provider">Proveedor</label>
            <InputText id="provider" className="mt-2" />
            <small id="provider-help">Nombre proveedor</small>
          </div>
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">Código</label>
            <InputText id="code" className="mt-2" />
            <small id="code-help">Código único para proveedor</small>
          </div>
        </div>
        <div className="flex justify-content-center gap-3 mt-4 mb-4">
          <Button
            label="Confirmar"
            icon="pi pi-check"
            size="small"
            onClick={() => console.log("confirmamos familia")}
          />
          <Button
            label="Cancelar"
            icon="pi pi-times"
            size="small"
            onClick={isOpenFamilyForm}
          />
        </div>
      </div>
    </div>
  );
};

NewFamilyForm.propTypes = {
  isOpenFamilyForm: PropTypes.func,
};

export default NewFamilyForm;
