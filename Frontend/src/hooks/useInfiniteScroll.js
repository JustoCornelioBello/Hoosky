import { useCallback, useEffect, useRef } from "react";


export default function useInfiniteScroll(onIntersect, { root = null, rootMargin = "0px", threshold = 1.0 } = {}) {
const sentinelRef = useRef(null);
const observerRef = useRef(null);


const cleanup = useCallback(() => {
if (observerRef.current && sentinelRef.current) {
observerRef.current.unobserve(sentinelRef.current);
}
}, []);


useEffect(() => {
observerRef.current = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) onIntersect?.();
});
}, { root, rootMargin, threshold });


const node = sentinelRef.current;
if (node) observerRef.current.observe(node);
return () => cleanup();
}, [onIntersect, root, rootMargin, threshold, cleanup]);


return { sentinelRef };
}