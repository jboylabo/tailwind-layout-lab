import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Workspace } from "../../../components/workspace";
import { challenges, stages } from "../../../lib/curriculum";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return challenges.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const challenge = challenges.find((item) => item.id === id);
  return { title: challenge?.title ?? "課題が見つかりません" };
}

export default async function ChallengePage({ params }: Props) {
  const { id } = await params;
  const index = challenges.findIndex((challenge) => challenge.id === id);
  if (index === -1) notFound();
  const stage = stages.findIndex(({ challenges }) => challenges.some((item) => item.id === id));

  return <Workspace key={id} challenge={challenges[index]} stage={stage + 1} index={index + 1}
    total={challenges.length} previous={challenges[index - 1]?.id} next={challenges[index + 1]?.id} />;
}
