import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiGrid } from "react-icons/fi";


export default function Recomendaciones() {
return <BoilerList title="Recomendaciones" icon={<FiGrid className="text-success" />} itemsLabel="sugerencias" />;
}