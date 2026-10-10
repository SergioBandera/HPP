import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primeicons/primeicons.css";
import "primereact/resources/primereact.min.css";
import "primeflex/primeflex.css";
import { Dialog } from "primereact/dialog";
import { ProgressSpinner } from "primereact/progressspinner";
import { useAppContext } from "./context/AppContext";

function App() {
  const { error, setError, isLoading, setIsLoading } = useAppContext();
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
