import { useState } from "react";
import PropTypes from "prop-types";
import { Button } from "primereact/button";
import "./new-article-form.css";
import {
  calcFullPrice,
  calcNoTaxPrice,
  checkIsFormCompleted,
  manipulateClassName,
} from "../../utils/utils";
import WarningDialogForm from "../warning-dialog-form/WarningDialogForm";
import InputsArticleForm from "../inputs-article-form/InputsArticleForm";
import { postArticles } from "../../utils/apiUtils";
import ArticleConfirmDialog from "../article-confirm-dialog/ArticleConfirmDialog";
import { useAppContext } from "../../context/AppContext";

const NewArticleForm = ({ onClose }) => {
  const initialForm = {
    code: "",
    name: "",
    date: "",
    isStock: false,
    stock: 9999,
    minStock: 0,
    articlePriceNoTax: 0,
    articlePriceWithTax: 0,
    sellFullPrice: 0,
    sellPriceNoTax: 0,
    description: "",
  };
  const [articleForm, setArticleForm] = useState(initialForm);
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [isOpenDialogConfirm, setIsOpenDialogConfirm] = useState(false);
  const [invalidForm, setInvalidForm] = useState(null);
  const [data, setData] = useState({});
  const {
    applicationSettings,
    isApplicationSettingsLoading,
    setError,
    setIsLoading,
  } = useAppContext();
  const onChangeForm = (e) => {
    const { name, value } = e.target;
    console.log(value);
    manipulateClassName(name, value);

    switch (name) {
      case "date":
        setArticleForm({
          ...articleForm,
          [name]: new Date(e.value).toLocaleDateString(),
        });
        break;
      case "articlePriceWithTax":
      case "sellFullPrice":
        if (applicationSettings) {
          calcNoTaxPrice(
            name,
            value,
            articleForm,
            setArticleForm,
            applicationSettings.iva,
          );
        }
        break;
      case "articlePriceNoTax":
      case "sellPriceNoTax":
        if (applicationSettings) {
          calcFullPrice(
            name,
            value,
            articleForm,
            setArticleForm,
            applicationSettings.iva,
          );
        }
        break;
      default:
        setArticleForm({
          ...articleForm,
          [name]: value,
        });
    }
  };

  const closeWarningDialog = () => {
    setIsOpenDialog(false);
  };
  const closeDialogConfirm = () => {
    setIsOpenDialogConfirm(false);
  };
  const showConfirmDialog = () => {
    setIsOpenDialogConfirm(true);
  };

  const handleConfirm = async () => {
    const invalidForm = checkIsFormCompleted(articleForm);
    if (invalidForm.length > 0) {
      setInvalidForm(invalidForm);
      setIsOpenDialog(true);
      return;
    }
    setIsLoading(true);
    try {
      setInvalidForm(null);
      const data = await postArticles(articleForm);
      setData(data);
      showConfirmDialog();
    } catch (error) {
      setError(error?.message || "Error al conectarse al servidor");
      setData({
        msg: "Error al añadir artículo",
        detail: error?.message,
      });
      showConfirmDialog();
    } finally {
      setIsLoading(false);
    }
  };

  if (isApplicationSettingsLoading || !applicationSettings) {
    return <p className="m-3">Cargando configuración de la aplicación...</p>;
  }

  return (
    <div className="flex flex-column flex-wrap gap-3 mt-3 ">
      <div className="border-600 border-2 border-round  ">
        <InputsArticleForm
          articleForm={articleForm}
          onChangeForm={onChangeForm}
        />
        <div className="flex justify-content-center gap-3 mt-5 mb-4">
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
            onClick={onClose}
          />
        </div>
      </div>
      <WarningDialogForm
        isOpenDialog={isOpenDialog}
        invalidForm={invalidForm}
        closeWarningDialog={closeWarningDialog}
      />
      <ArticleConfirmDialog
        isOpenDialogConfirm={isOpenDialogConfirm}
        closeDialogConfirm={closeDialogConfirm}
        data={data}
      />
    </div>
  );
};

NewArticleForm.propTypes = {
  onClose: PropTypes.func,
};

export default NewArticleForm;
