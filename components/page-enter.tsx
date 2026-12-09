"use client"

import { useState } from "react";
import Enter from "@/components/enter";
import { isPageCovered } from "@/lib/project-morph";

// The home page's slide-up entrance, for the project pages (card.io, Rules, Organizations)
// when they're opened directly: from a home tile in "No modal mode", a link or a reload.
// Everything wrapped in it slides up at the same moment, not one piece after another.
// Arriving through the modal's scroll ring, the modal morphs into the page instead, so the
// pieces are simply there for it to land on.
export default function PageEnter({ children }: { children: React.ReactNode }) {
    // Decided once, when the page mounts
    const [underModal] = useState(isPageCovered);
    if (underModal) return <>{children}</>;
    return <Enter order={0}>{children}</Enter>;
}
