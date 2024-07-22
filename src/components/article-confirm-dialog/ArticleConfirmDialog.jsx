import { Dialog } from "primereact/dialog";

import PropTypes from "prop-types";

const ArticleConfirmDialog = ({
  isOpenDialogConfirm,
  closeDialogConfirm,
  data,
}) => {
  return (
    <Dialog
      header={
        data.ok
          ? "Se ha añadido el artículo correctamente"
          : "Error al añadir el artículo"
      }
      style={{ width: "30vw" }}
      visible={isOpenDialogConfirm}
      onHide={closeDialogConfirm}
    >
      {data.code ? (
        <>
          <p>Proveedor: {data.name}</p>
          <p>Código: {data.code}</p>
        </>
      ) : (
        data.msg
      )}
    </Dialog>
  );
};

ArticleConfirmDialog.propTypes = {
  isOpenDialogConfirm: PropTypes.bool,
  closeDialogConfirm: PropTypes.bool,
  data: PropTypes.object,
};

export default ArticleConfirmDialog;
