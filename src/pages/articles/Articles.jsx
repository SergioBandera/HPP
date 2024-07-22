import { useState } from "react";
import { Button } from "primereact/button";
import NewFamilyForm from "../../components/new-family-form/NewFamilyForm";
import NewArticleForm from "../../components/new-article-form/NewArticleForm";
import DialogSupplier from "../../components/supplier-dialog/DialogSupplier";

const Articles = () => {
  const [openFamilyForm, setOpenFamilyForm] = useState(false);
  const [openArticleForm, setOpenArticleForm] = useState(false);
  const [openSupplierList, setOpenSupplierList] = useState(false);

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
          onClick={() => isOpenState(setOpenSupplierList, !openSupplierList)}
        />
        <Button
          label="Nuevo Proveedor"
          // severity="success"
          icon="pi pi-plus"
          onClick={() => isOpenState(setOpenFamilyForm, !openFamilyForm)}
        />
        <Button
          label="Nuevo Articulo"
          icon="pi pi-plus"
          severity="success"
          onClick={() => isOpenState(setOpenArticleForm, !openArticleForm)}
        />
      </div>
      <div className="flex flex-column mt-5">
        {openFamilyForm && (
          <NewFamilyForm
            isOpenFamilyForm={() =>
              isOpenState(setOpenFamilyForm, !openFamilyForm)
            }
          />
        )}
        {openArticleForm && (
          <NewArticleForm
            isOpenArticleForm={() =>
              isOpenState(setOpenArticleForm, !openArticleForm)
            }
          />
        )}
      </div>
      <DialogSupplier
        openSupplierList={openSupplierList}
        isOpenSupplierList={() =>
          isOpenState(setOpenSupplierList, !openSupplierList)
        }
      />
    </div>
  );
};

export default Articles;
