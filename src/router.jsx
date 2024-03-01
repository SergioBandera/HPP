import { createBrowserRouter } from "react-router-dom";
import Start from "./pages/start/Start";
import Clients from "./pages/clients/Clients";
import Incidence from "./pages/incidence/Incidence";
import Articles from "./pages/articles/Articles";
import BoxSheet from "./pages/box-sheet/BoxSheet";
import ORs from "./pages/ors/ORs";
import Administration from "./pages/administration/Administration";
import Menu from "./components/menu/Menu";
export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Menu />
        <Start />
      </>
    ),
  },
  {
    path: "/clients",
    element: (
      <>
        <Menu />
        <Clients />
      </>
    ),
  },
  {
    path: "/articles",
    element: (
      <>
        <Menu />
        <Articles />
      </>
    ),
  },
  {
    path: "/ors",
    element: (
      <>
        <Menu />
        <ORs />
      </>
    ),
  },
  {
    path: "/incidence",
    element: (
      <>
        <Menu />
        <Incidence />
      </>
    ),
  },
  {
    path: "/box-sheets",
    element: (
      <>
        <Menu />
        <BoxSheet />
      </>
    ),
  },
  {
    path: "/administration",
    element: (
      <>
        <Menu />
        <Administration />
      </>
    ),
  },
]);
