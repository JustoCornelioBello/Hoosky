import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiMusic } from "react-icons/fi";


export default function Albumes() {
return <BoilerList title="Álbumes" icon={<FiMusic className="text-success" />} itemsLabel="álbumes" />;
}