import { PortfolioHome } from "@/components/portfolio/Site";
import { pageMetadata } from "@/lib/portfolio";
export const metadata = pageMetadata("pt");
export default function Page() { return <PortfolioHome locale="pt" />; }
