"use client";

import { Subject } from "@/types";

interface SubjectButtonProps {
  subject: Subject;
  selected: boolean;
  onClick: (subject: Subject) => void;
}

const subjectConfig: Record<Subject, { emoji: string }> = {
  국어: { emoji: "📖" },
  영어: { emoji: "🌍" },
  수학: { emoji: "🔢" },
  과학: { emoji: "🔬" },
  역사: { emoji: "🏛️" },
};

/** 과목 선택 버튼 */
export default function SubjectButton({ subject, selected, onClick }: SubjectButtonProps) {
  const { emoji } = subjectConfig[subject];

  return (
    <button
      onClick={() => onClick(subject)}
      className="flex flex-col items-center gap-1 px-5 py-3 rounded-2xl border-2 font-bold text-lg transition-all duration-200 shadow-sm cursor-pointer"
      style={
        selected
          ? { backgroundColor: "#E8946A", color: "#fff", borderColor: "#C06840", transform: "scale(1.05)", boxShadow: "0 4px 12px rgba(232,148,106,0.4)" }
          : { backgroundColor: "#F5E9CC", color: "#3D2014", borderColor: "#E8CFA0" }
      }
    >
      <span className="text-2xl">{emoji}</span>
      <span>{subject}</span>
    </button>
  );
}
