import React from "react";
import BoilerList from "./_BoilerList.jsx";
import { FiRadio } from "react-icons/fi";


export default function Radio() {
return <BoilerList title="Radio" icon={<FiRadio className="text-success" />} itemsLabel="emisoras" />;
}