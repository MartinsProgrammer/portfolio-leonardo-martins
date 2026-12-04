import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/portfolio/Site";
import { getProject, pageMetadata, projectParams } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projectParams(); }
export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  return project ? pageMetadata("pt", project) : {};
}
export default async function Page({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return <CaseStudy locale="pt" project={project} />;
}
