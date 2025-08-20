import { useEffect, useState } from "react";


// Simula una petición con delay. Ideal para mostrar loaders por ruta.
export function useFakeFetch(factoryFn, deps = [], delay = 600) {
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);


useEffect(() => {
let alive = true;
setLoading(true);
setData(null);
const timer = setTimeout(() => {
if (!alive) return;
setData(factoryFn());
setLoading(false);
}, delay);
return () => { alive = false; clearTimeout(timer); };
// eslint-disable-next-line react-hooks/exhaustive-deps
}, deps);


return { data, loading };
}