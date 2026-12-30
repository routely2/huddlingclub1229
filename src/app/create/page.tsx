import type { Metadata } from "next";
import { CreateScreen } from "./CreateScreen";

export const metadata: Metadata = {
  title: "초대장 만들기",
  description: "내용을 입력하면 모바일 초대장을 만들어요.",
};

export default function CreatePage() {
  return <CreateScreen />;
}
