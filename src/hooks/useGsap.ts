import { useLayoutEffect, useEffect, useRef } from 'react';
import gsap from 'gsap';

const useIsomorphicLayoutEffect =
    typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const useGsap = (
    effect: (context: gsap.Context) => void | (() => void),
    deps: React.DependencyList = []
) => {
    const scope = useRef<HTMLDivElement | null>(null);

    useIsomorphicLayoutEffect(() => {
        const ctx = gsap.context(effect, scope);
        return () => ctx.revert();
    }, deps);

    return scope;
};
