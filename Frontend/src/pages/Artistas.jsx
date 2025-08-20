import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiMusic } from "react-icons/fi";


export default function Artistas() {
return <BoilerList title="Artistas" icon={<FiMusic className="text-success" />} itemsLabel="artistas" />;
}