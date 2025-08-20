import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiSettings } from "react-icons/fi";


export default function Configuracion() {
return <BoilerList title="Configuración" icon={<FiSettings className="text-success" />} itemsLabel="ajustes" />;
}