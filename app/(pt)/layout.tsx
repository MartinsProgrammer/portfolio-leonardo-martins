import type { ReactNode } from "react";
import { Document } from "@/components/portfolio/Document";
export default function Layout({ children }: { children: ReactNode }) { return <Document locale="pt">{children}</Document>; }
