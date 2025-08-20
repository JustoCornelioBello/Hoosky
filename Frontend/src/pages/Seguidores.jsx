import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiUsers } from "react-icons/fi";


export default function Seguidores() {
return <BoilerList title="Seguidores" icon={<FiUsers className="text-success" />} itemsLabel="usuarios" />;
}