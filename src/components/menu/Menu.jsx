import { Menubar } from "primereact/menubar";
import "./menu.css";
import { useNavigate } from "react-router-dom";

const Menu = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      label: "Inicio",
      icon: "pi pi-home",
      command: () => {
        navigate("/");
      },
    },
    {
      label: "Clientes",
      icon: "pi pi-users",
      command: () => {
        navigate("/clients");
      },
    },
    {
      label: "Articulos",
      icon: "pi pi-cart-plus",
      command: () => {
        navigate("/articles");
      },
    },
    {
      label: "OR's",
      icon: "pi pi-wrench",

      command: () => {
        navigate("/ors");
      },
    },
    {
      label: "Incidencias",
      icon: "pi pi-phone",
      command: () => {
        navigate("/incidence");
      },
    },
    {
      label: "Hojas de Caja",
      icon: "pi pi-calculator",
      command: () => {
        navigate("/box-sheets");
      },
    },
    {
      label: "Administración",
      icon: "pi pi-chart-line",
      command: () => {
        navigate("/administration");
      },
    },
  ];

  return (
    <div className="card">
      <Menubar model={menuItems} />
    </div>
  );
};

export default Menu;
