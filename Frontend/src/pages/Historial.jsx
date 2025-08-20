import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiClock } from "react-icons/fi";


export default function Historial() {
return <BoilerList title="Historial" icon={<FiClock className="text-success" />} itemsLabel="reproducciones" />;
}