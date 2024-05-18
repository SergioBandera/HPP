import { useState } from "react";
import PropTypes from "prop-types";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { InputTextarea } from "primereact/inputtextarea";
import { InputSwitch } from "primereact/inputswitch";
import { InputNumber } from "primereact/inputnumber";

import "./new-article-form.css";

const NewArticleForm = ({ isOpenArticleForm }) => {
  const [date, setDate] = useState(null);
  const [articleForm, setArticleForm] = useState({});
  const [description, setDescription] = useState();
  const [stock, setStock] = useState(false);
  const [articlePrice, setArticlePrice] = useState("");
  const [articlePriceNoTax, setArticlePriceNoTax] = useState("");
  const [sellPrice, setSellPrice] = useState("");
  const [sellPriceNoTax, setSellPriceNoTax] = useState("");

  const calculateFullPrice = (cleanPrice, setArticlePrice) => {
    const tax = cleanPrice * 0.21;
    const priceWithTax = cleanPrice + tax;
    setArticlePriceNoTax(cleanPrice);
    setArticlePrice(priceWithTax);
  };

  const calculateNoTaxPrice = (fullPrice, setArticlePriceNoTax) => {
    const tax = fullPrice * 0.21;
    const priceWithoutTax = fullPrice - tax;
    setArticlePriceNoTax(priceWithoutTax);
    setArticlePrice(fullPrice);
  };

  const onChangeForm = (e) => {
    const { id, value } = e.target;
    setArticleForm({
      ...articleForm,
      [id]: value,
    });
    console.log(articleForm);
  };

  const handleConfirm = () => {
    console.log(articleForm);
  };

  return (
    <div className="flex flex-column flex-wrap gap-3 mt-3 ">
      <div className="border-600 border-2 border-round  ">
        <div className="flex justify-content-center align-items-center gap-3 mt-4">
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">Código</label>
            <InputText
              className="text-center mt-2"
              id="code"
              placeholder="Código de proveedor"
              onChange={onChangeForm}
            />
          </div>
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">Nombre</label>
            <InputText
              id="name"
              className="text-center mt-2"
              placeholder="Introduce el artículo"
              onChange={onChangeForm}
            />
          </div>
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">Fecha</label>
            <Calendar
              id="calendar"
              showIcon
              placeholder="Introduce fecha de compra"
              className="calendario mt-2"
              value={date}
              onChange={onChangeForm}
            />
          </div>
        </div>
        <div className="flex justify-content-center align-items-center gap-3 mt-4">
          <div className="flex flex-column align-items-center ">
            <label htmlFor="code">¿Quieres registrar el stock?</label>
            <InputSwitch
              id="toggleStock"
              className="mt-3"
              checked={stock}
              onChange={(e) => setStock(e.value)}
            />
          </div>
        </div>
        {stock && (
          <div className="flex justify-content-center align-items-center gap-3 mt-3">
            <div className="flex flex-column align-items-center mt-3">
              <label htmlFor="code">Stock inicial</label>
              <InputText
                id="stock"
                keyfilter="int"
                placeholder="Cantidad de Stock inicial"
                className="text-center mt-2"
              />
            </div>
            <div className="flex flex-column align-items-center mt-3">
              <label htmlFor="code">Stock mínimo</label>
              <InputText
                id="minStock"
                placeholder="Cantidad de Stock mínimo"
                keyfilter="int"
                className="text-center mt-2 "
              />
            </div>
          </div>
        )}
        <div className="flex justify-content-center align-items-center gap-3 mt-4">
          <div className="flex flex-column align-items-center mt-3">
            <label htmlFor="code">Precio sin iva</label>
            <InputNumber
              id="priceNoTax"
              value={articlePriceNoTax ? articlePriceNoTax : ""}
              placeholder="0,00 €"
              mode="currency"
              currency="EUR"
              locale="de-DE"
              onValueChange={(e) =>
                calculateFullPrice(e.target.value, setArticlePrice)
              }
            />
          </div>
          <div className="flex flex-column align-items-center mt-3">
            <label htmlFor="code">Precio total</label>
            <InputNumber
              id="fullPrice"
              value={articlePrice ? articlePrice : ""}
              placeholder="0,00 €"
              onValueChange={(e) =>
                calculateNoTaxPrice(e.target.value, setArticlePriceNoTax)
              }
              mode="currency"
              currency="EUR"
              locale="de-DE"
            />
          </div>
          <div className="flex flex-column align-items-center mt-3">
            <label htmlFor="code">Precio de venta</label>
            <InputNumber
              id="sellFullPrice"
              value={sellPrice ? sellPrice : ""}
              placeholder="0,00 €"
              onValueChange={(e) => setSellPrice(e.target.value)}
              mode="currency"
              currency="EUR"
              locale="de-DE"
            />
          </div>
          <div className="flex flex-column align-items-center mt-3">
            <label htmlFor="code">Precio de venta sin iva</label>
            <InputNumber
              id="sellPriceNoTax"
              value={sellPriceNoTax ? sellPriceNoTax : ""}
              placeholder="0,00 €"
              onValueChange={(e) => setSellPriceNoTax(e.target.value)}
              mode="currency"
              currency="EUR"
              locale="de-DE"
            />
          </div>
        </div>
        <div className="flex flex-column align-items-center mt-3">
          <label htmlFor="code">Descripción</label>
          <InputTextarea
            id="description"
            className="mt-2 "
            value={description}
            onChange={onChangeForm}
            rows={2}
            cols={60}
          />
          <small id="code-help">Descripción del artículo</small>
        </div>
        <div className="flex justify-content-center gap-3 mt-4 mb-4">
          <Button
            label="Confirmar"
            icon="pi pi-check"
            size="small"
            onClick={handleConfirm}
          />
          <Button
            label="Cancelar"
            icon="pi pi-times"
            size="small"
            onClick={isOpenArticleForm}
          />
        </div>
      </div>
    </div>
  );
};

NewArticleForm.propTypes = {
  isOpenArticleForm: PropTypes.func,
};

export default NewArticleForm;
