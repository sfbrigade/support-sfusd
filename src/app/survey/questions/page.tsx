import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import QuestionsClient from "./QuestionsClient";

export const metadata: Metadata = {
  title: "Support SF Schools - Volunteer Survey",
  description:
    "Answer a few short questions and we'll match you with the volunteer opportunity that best fits your goals.",
};

export default async function SurveyQuestionsPage() {
  const schools = await prisma.school.findMany({
    select: { stub: true, name: true, neighborhood: true },
    orderBy: { name: "asc" },
  });

  return <QuestionsClient schools={schools} />;
}
