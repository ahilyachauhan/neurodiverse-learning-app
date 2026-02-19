import { notFound } from "next/navigation";
import ModuleClient, { ModuleKey } from "./ModuleClient";

const ALLOWED_MODULES = ["reading", "writing", "memory", "emotion"] as const;

export function generateStaticParams() {
  return ALLOWED_MODULES.map((module) => ({ module }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const awaited = await params;
  const key = awaited.module as ModuleKey;
  if (!ALLOWED_MODULES.includes(key as typeof ALLOWED_MODULES[number])) return notFound();
  return <ModuleClient keyName={key} />;
}


