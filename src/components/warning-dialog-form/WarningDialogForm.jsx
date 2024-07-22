import { Dialog } from "primereact/dialog";
import PropTypes from "prop-types";
import { formWarningText } from "../../utils/printUtils";

const WarningDialogForm = ({
  isOpenDialog,
  invalidForm,
  closeWarningDialog,
}) => {
  return (
    <Dialog
      className="text-center"
      header={
        invalidForm?.length > 1
          ? "Faltan los siguientes campos por rellenar"
          : "Falta un campo por rellenar"
      }
      style={{ width: "30vw" }}
      visible={isOpenDialog}
      onHide={closeWarningDialog}
    >
      {invalidForm?.map((value) => {
        return (
          <p key={value} className="text-center">
            {formWarningText(value)}
          </p>
        );
      })}
    </Dialog>
  );
};

WarningDialogForm.propTypes = {
  isOpenDialog: PropTypes.bool,
  invalidForm: PropTypes.array,
  closeWarningDialog: PropTypes.func,
};

export default WarningDialogForm;
