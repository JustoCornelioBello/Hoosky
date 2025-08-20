import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiHeart } from "react-icons/fi";


export default function Favoritos() {
return <BoilerList title="Favoritos" icon={<FiHeart className="text-success" />} itemsLabel="favoritos" />;
}