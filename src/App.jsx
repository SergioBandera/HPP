import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primeicons/primeicons.css";
import "primereact/resources/primereact.min.css";
import "primeflex/primeflex.css";
function App() {
  return <RouterProvider router={router} />;
}

export default App;
