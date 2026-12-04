import { PortfolioHome } from "@/components/portfolio/Site";
import { pageMetadata } from "@/lib/portfolio";
export const metadata = pageMetadata("en");
export default function Page() { return <PortfolioHome locale="en" />; }
