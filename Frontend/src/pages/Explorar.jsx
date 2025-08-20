import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiCompass } from "react-icons/fi";


export default function Explorar() {
return <BoilerList title="Explorar" icon={<FiCompass className="text-success" />} itemsLabel="categorías" />;
}