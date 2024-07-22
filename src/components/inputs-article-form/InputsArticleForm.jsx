import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { InputTextarea } from "primereact/inputtextarea";
import { InputSwitch } from "primereact/inputswitch";
import { InputNumber } from "primereact/inputnumber";
import RegisterStock from "../register-stock/RegisterStock";
import PropTypes from "prop-types";

const InputsArticleForm = ({ articleForm, onChangeForm }) => {
  return (
    <>
      <div className="flex justify-content-center align-items-center gap-3 mt-4">
        <div className="flex flex-column align-items-center ">
          <span>Código</span>
          <InputText
            className="text-center mt-2"
            name="code"
            placeholder="Código de proveedor"
            onChange={onChangeForm}
          />
        </div>
        <div className="flex flex-column align-items-center ">
          <span>Nombre</span>
          <InputText
            name="name"
            className="text-center mt-2"
            placeholder="Introduce el artículo"
            onChange={onChangeForm}
          />
        </div>
        <div className="flex flex-column align-items-center ">
          <span>Fecha</span>
          <Calendar
            name="date"
            showIcon
            placeholder="Introduce fecha de compra"
            className="calendario mt-2"
            dateFormat={"dd/mm/yy"}
            onChange={onChangeForm}
          />
        </div>
      </div>
      <div className="flex justify-content-center align-items-center gap-3 mt-4">
        <div className="flex flex-column align-items-center ">
          <span>¿Quieres registrar el stock?</span>
          <InputSwitch
            name="isStock"
            className="mt-3"
            checked={articleForm.isStock}
            onChange={onChangeForm}
          />
        </div>
      </div>
      {articleForm.isStock && <RegisterStock onChangeForm={onChangeForm} />}
      <div className="flex justify-content-center align-items-center gap-3 mt-4">
        <div className="flex flex-column align-items-center mt-3">
          <span className="mb-2">Precio Artículo sin IVA</span>
          <InputNumber
            name="articlePriceNoTax"
            placeholder="0,00 €"
            mode="currency"
            currency="EUR"
            locale="de-DE"
            value={articleForm.articlePriceNoTax}
            onValueChange={onChangeForm}
          />
        </div>
        <div className="flex flex-column align-items-center mt-3">
          <span className="mb-2">Precio Artículo</span>
          <InputNumber
            name="articlePriceWithTax"
            placeholder="0,00 €"
            value={articleForm.articlePriceWithTax}
            onValueChange={onChangeForm}
            mode="currency"
            currency="EUR"
            locale="de-DE"
          />
        </div>
        <div className="flex flex-column align-items-center mt-3">
          <span className="mb-2">Precio de venta sin IVA</span>
          <InputNumber
            name="sellPriceNoTax"
            value={articleForm.sellPriceNoTax}
            placeholder="0,00 €"
            onValueChange={onChangeForm}
            mode="currency"
            currency="EUR"
            locale="de-DE"
          />
        </div>
        <div className="flex flex-column align-items-center mt-3">
          <span className="mb-2">Precio de venta</span>
          <InputNumber
            name="sellFullPrice"
            value={articleForm.sellFullPrice}
            // placeholder="0,00 €"
            onValueChange={onChangeForm}
            mode="currency"
            currency="EUR"
            locale="de-DE"
          />
        </div>
      </div>
      <div className="flex flex-column align-items-center mt-3">
        <span>Descripción del artículo</span>
        <InputTextarea
          name="description"
          className="mt-2 "
          onChange={onChangeForm}
          rows={2}
          cols={60}
        />
      </div>
    </>
  );
};
InputsArticleForm.propTypes = {
  articleForm: PropTypes.object,
  onChangeForm: PropTypes.func,
};

export default InputsArticleForm;
