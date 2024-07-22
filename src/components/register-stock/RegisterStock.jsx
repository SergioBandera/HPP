import { InputNumber } from "primereact/inputnumber";

import PropTypes from "prop-types";

const RegisterStock = ({ onChangeForm }) => {
  return (
    <div>
      <div className="flex justify-content-center align-items-center gap-3 mt-3">
        <div className="flex flex-column align-items-center mt-3">
          <label htmlFor="code">Stock mínimo</label>
          <InputNumber
            showButtons
            className="text-center mt-2 "
            name="minStock"
            placeholder="Cantidad de Stock mínimo"
            keyfilter="int"
            onValueChange={onChangeForm}
          />
        </div>
        <div className="flex flex-column align-items-center mt-3">
          <label htmlFor="code">Stock</label>
          <InputNumber
            showButtons
            className="text-center mt-2"
            name="stock"
            keyfilter="int"
            placeholder="Cantidad de Stock inicial"
            onValueChange={onChangeForm}
          />
        </div>
      </div>
    </div>
  );
};

RegisterStock.propTypes = {
  onChangeForm: PropTypes.func,
};

export default RegisterStock;
