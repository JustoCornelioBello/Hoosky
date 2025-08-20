import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiMic } from "react-icons/fi";


export default function Podcast() {
return <BoilerList title="Podcast" icon={<FiMic className="text-success" />} itemsLabel="episodios" />;
}