import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiBell } from "react-icons/fi";


export default function Notificaciones() {
return <BoilerList title="Notificaciones" icon={<FiBell className="text-success" />} itemsLabel="notificaciones" />;
}