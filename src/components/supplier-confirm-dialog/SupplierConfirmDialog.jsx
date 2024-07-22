import { Dialog } from "primereact/dialog";
import PropTypes from "prop-types";

const SupplierConfirmDialog = ({ isOpenDialog, data, closeDialog }) => {
  return (
    <Dialog
      header={
        data.code
          ? "Se ha añadido un nuevo proveedor"
          : "Error al añadir nuevo proveedor"
      }
      style={{ width: "30vw" }}
      visible={isOpenDialog}
      onHide={closeDialog}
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

SupplierConfirmDialog.propTypes = {
  isOpenDialog: PropTypes.bool,
  data: PropTypes.object,
  closeDialog: PropTypes.func,
};

export default SupplierConfirmDialog;
