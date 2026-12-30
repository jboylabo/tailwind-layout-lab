import type { Metadata } from "next";
import { ButtonGallery, ButtonGroup, ButtonStudio } from "../../../components/guide-buttons";
import { GuideShell } from "../../../components/guide-shell";

export const metadata: Metadata = { title: "ボタンの実践ガイド" };

export default function ButtonsPage() {
  return (
    <GuideShell topic="buttons" title="ボタンのデザイン" description="主要な操作、控えめな操作、処理中の状態。見た目を揃えながら、ボタンの役割がひと目で分かるようにします。">
      <ButtonStudio />
      <ButtonGallery />
      <ButtonGroup />
    </GuideShell>
  );
}
