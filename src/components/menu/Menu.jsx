import "./menu.css";
import { NavLink } from "react-router-dom";

const Menu = () => {
  const menuItems = [
    {
      label: "Inicio",
      icon: "pi pi-home",
      link: "/",
    },
    {
      label: "Clientes",
      icon: "pi pi-users",

      link: "/clients",
    },
    {
      label: "Articulos",
      icon: "pi pi-cart-plus",

      link: "/articles",
    },
    {
      label: "OR's",
      icon: "pi pi-wrench",

      link: "/ors",
    },
    {
      label: "Incidencias",
      icon: "pi pi-phone",

      link: "/incidence",
    },
    {
      label: "Hojas de Caja",
      icon: "pi pi-calculator",
      link: "/box-sheets",
    },
    {
      label: "Administración",
      icon: "pi pi-chart-line",
      link: "/administration",
    },
  ];

  return (
    <div className="nav-container">
      {menuItems.map((item) => {
        return (
          <NavLink
            to={item.link}
            key={item.label}
            className={({ isActive }) =>
              isActive ? "link-container isActive" : "link-container"
            }
          >
            <div className="nav-item-container">
              <i className={item.icon}></i>
              <span className="nav-link">{item.label}</span>
            </div>
          </NavLink>
        );
      })}
    </div>
  );
};

export default Menu;
