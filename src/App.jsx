import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primeicons/primeicons.css";
import "primereact/resources/primereact.min.css";
import "primeflex/primeflex.css";
import { Dialog } from "primereact/dialog";
import { ProgressSpinner } from "primereact/progressspinner";
import { useAppContext } from "./context/AppContext";
import { getApplicationSettings } from "./mocks/applicationSettings.mock";

function App() {
  const {
    error,
    setError,
    isLoading,
    setIsLoading,
    setApplicationSettings,
    setIsApplicationSettingsLoading,
  } = useAppContext();

  useEffect(() => {
    let isMounted = true;

    const loadApplicationSettings = async () => {
      try {
        const settings = await getApplicationSettings();
        if (
          !settings ||
          typeof settings.iva !== "number" ||
          !Number.isFinite(settings.iva) ||
          settings.iva < 0 ||
          settings.iva > 100
        ) {
          throw new Error("La configuración de la aplicación no es válida.");
        }
        if (isMounted) setApplicationSettings(settings);
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError?.message ||
              "No se pudo cargar la configuración de la aplicación.",
          );
        }
      } finally {
        if (isMounted) setIsApplicationSettingsLoading(false);
      }
    };

    loadApplicationSettings();
    return () => {
      isMounted = false;
    };
  }, [setApplicationSettings, setError, setIsApplicationSettingsLoading]);

  const onCloseErrorDialog = () => {
    setError(null);
    setIsLoading(false);
  };

  return (
    <>
      <RouterProvider router={router} />
      {/* Generic Error Dialog */}
      <Dialog
        header="Error"
        visible={!!error}
        onHide={onCloseErrorDialog}
        modal
        closable
        draggable={false}
        style={{ width: "30vw" }}
      >
        <p>{error}</p>
      </Dialog>
      {/* Loading Dialog */}
      {isLoading && (
        <Dialog
          visible={!!isLoading}
          modal
          closable={false}
          draggable={false}
          className="p-d-flex p-jc-center p-ai-center"
          style={{ width: "20vw", minHeight: "15vh", textAlign: "center" }}
        >
          <div>
            <ProgressSpinner style={{ width: "3rem", height: "3rem" }} />
            <p className="mt-3">Cargando...</p>
          </div>
        </Dialog>
      )}
    </>
  );
}

export default App;
