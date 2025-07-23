import { useState } from "react";
import { Button } from "primereact/button";
import NewFamilyForm from "../../components/new-family-form/NewFamilyForm";
import NewArticleForm from "../../components/new-article-form/NewArticleForm";
import DialogSupplierList from "../../components/dialog-supplier-list/DialogSupplierList";
import DialogArticlesList from "../../components/dialog-articles-list/DialogArticlesList";

const Articles = () => {
  const [isOpenFamilyForm, setIsOpenFamilyForm] = useState(false);
  const [isOpenArticleForm, setIsOpenArticleForm] = useState(false);
  const [isOpenSupplierList, setIsOpenSupplierList] = useState(false);
  const [isOpenArticleList, setIsOpenArticleList] = useState(false);

  const isOpenState = (setter, value) => {
    setter(value);
  };

  return (
    <div>
      <div className="card flex flex-wrap justify-content-center gap-3 mt-3">
        <Button
          label="Mostrar Proveedores"
          icon="pi pi-plus"
          // severity="success"
          onClick={() =>
            isOpenState(setIsOpenSupplierList, !isOpenSupplierList)
          }
        />
        <Button
          label="Nuevo Proveedor"
          // severity="success"
          icon="pi pi-plus"
          onClick={() => isOpenState(setIsOpenFamilyForm, !isOpenFamilyForm)}
        />
        <Button
          label="Lista de Artículos"
          icon="pi pi-plus"
          severity="success"
          onClick={() => isOpenState(setIsOpenArticleList, !isOpenArticleList)}
        />
        <Button
          label="Nuevo Articulo"
          icon="pi pi-plus"
          severity="success"
          onClick={() => isOpenState(setIsOpenArticleForm, !isOpenArticleForm)}
        />
      </div>
      <div className="flex flex-column mt-5">
        {isOpenFamilyForm && (
          <NewFamilyForm
            onClose={() => isOpenState(setIsOpenFamilyForm, !isOpenFamilyForm)}
          />
        )}
        {isOpenArticleForm && (
          <NewArticleForm
            onClose={() =>
              isOpenState(setIsOpenArticleForm, !isOpenArticleForm)
            }
          />
        )}
      </div>
      <DialogSupplierList
        isOpenSupplierList={isOpenSupplierList}
        onClose={() => isOpenState(setIsOpenSupplierList, !isOpenSupplierList)}
      />
      <DialogArticlesList
        isOpenArticleList={isOpenArticleList}
        onClose={() => isOpenState(setIsOpenArticleList, !isOpenArticleList)}
      />
    </div>
  );
};

export default Articles;
