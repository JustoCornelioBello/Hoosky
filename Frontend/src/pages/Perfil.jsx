import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiUser } from "react-icons/fi";


export default function Perfil() {
return <BoilerList title="Perfil" icon={<FiUser className="text-success" />} itemsLabel="datos" />;
}