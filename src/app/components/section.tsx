"use client";

import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type SectionProps = {
    children?: ReactNode;
};

export default function Section({ children }: SectionProps){
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <section id="Dashboard" className="flex">
            {children}
        </section>,
        document.body
    );
}