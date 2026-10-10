import { Dialog } from "primereact/dialog";
import PropTypes from "prop-types";

const SupplierConfirmDialog = ({ isOpenDialog, fetchedData, closeDialog }) => {
  return (
    <Dialog
      header={
        fetchedData?.data?.code
          ? "Se ha añadido un nuevo proveedor"
          : "Error al añadir nuevo proveedor"
      }
      style={{ width: "30vw" }}
      visible={isOpenDialog}
      onHide={closeDialog}
    >
      {fetchedData?.data?.code ? (
        <>
          <p>Proveedor: {fetchedData.data.name}</p>
          <p>Código: {fetchedData.data.code}</p>
        </>
      ) : (
        fetchedData.msg
      )}
    </Dialog>
  );
};

SupplierConfirmDialog.propTypes = {
  isOpenDialog: PropTypes.bool,
  fetchedData: PropTypes.object,
  closeDialog: PropTypes.func,
};

export default SupplierConfirmDialog;
