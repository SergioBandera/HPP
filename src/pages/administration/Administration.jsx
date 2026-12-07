import { useState } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputNumber } from "primereact/inputnumber";
import { useAppContext } from "../../context/AppContext";
import {
  saveApplicationSettings,
} from "../../mocks/applicationSettings.mock";

const Administration = () => {
  const [editedIva, setEditedIva] = useState(21);
  const [dialogVisible, setDialogVisible] = useState(false);
  const {
    applicationSettings,
    isApplicationSettingsLoading,
    setApplicationSettings,
    setError,
  } = useAppContext();

  const openEditor = () => {
    if (!applicationSettings) return;
    setEditedIva(applicationSettings.iva);
    setDialogVisible(true);
  };

  const saveSettings = async () => {
    try {
      const settings = await saveApplicationSettings({ iva: editedIva });
      setApplicationSettings(settings);
      setDialogVisible(false);
    } catch (error) {
      setError(error.message || "No se pudo guardar la configuración.");
    }
  };

  return (
    <main className="card m-3">
      <h1 className="text-center">Administración</h1>
      <div className="flex flex-column align-items-center gap-3">
        <p>
          IVA actual:{" "}
          {isApplicationSettingsLoading
            ? "Cargando..."
            : applicationSettings
              ? `${applicationSettings.iva}%`
              : "No disponible"}
        </p>
        <Button
          label="Edición de aplicación"
          icon="pi pi-cog"
          onClick={openEditor}
          disabled={!applicationSettings}
        />
      </div>
      <Dialog
        header="Edición de aplicación"
        visible={dialogVisible}
        modal
        draggable={false}
        onHide={() => setDialogVisible(false)}
        footer={
          <div className="flex justify-content-end gap-2">
            <Button
              label="Cancelar"
              severity="secondary"
              onClick={() => setDialogVisible(false)}
            />
            <Button label="Guardar" icon="pi pi-check" onClick={saveSettings} />
          </div>
        }
      >
        <div className="flex flex-column gap-2">
          <label htmlFor="application-iva">IVA (%)</label>
          <InputNumber
            inputId="application-iva"
            value={editedIva}
            onValueChange={(event) => setEditedIva(event.value)}
            min={0}
            max={100}
            minFractionDigits={0}
            maxFractionDigits={2}
            suffix="%"
          />
        </div>
      </Dialog>
    </main>
  );
};

export default Administration;
