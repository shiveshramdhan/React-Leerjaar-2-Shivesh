import { useState } from "react";
import menu from "../data.js";
import MenuItem from "./MenuItem.jsx";

function MenuList() {
  const [dishes, setDishes] = useState(menu);

  return (
    <section className="menu-list">
      {dishes.map((dish) => (
        <MenuItem key={dish.id} {...dish} />
      ))}
    </section>
  );
}

export default MenuList;
