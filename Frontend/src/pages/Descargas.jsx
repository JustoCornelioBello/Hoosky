import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiDownload } from "react-icons/fi";


export default function Descargas() {
return <BoilerList title="Descargas" icon={<FiDownload className="text-success" />} itemsLabel="archivos" />;
}