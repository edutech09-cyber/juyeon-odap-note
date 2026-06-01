"use client";

interface CatMascotProps {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
}

/** 고양이 마스코트 SVG 컴포넌트 */
export default function CatMascot({ size = "md", animate = true }: CatMascotProps) {
  const sizes = { sm: 60, md: 100, lg: 140 };
  const px = sizes[size];

  return (
    <div className={animate ? "animate-bounce-slow" : ""} style={{ width: px, height: px }}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 꼬리 */}
        <path d="M72 80 Q90 72 88 60 Q86 50 78 55" stroke="#D4875A" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* 몸통 */}
        <ellipse cx="50" cy="74" rx="26" ry="20" fill="#F0C890" />
        {/* 왼쪽 귀 */}
        <polygon points="28,20 20,4 38,14" fill="#F0C890" />
        <polygon points="29,19 23,8 36,15" fill="#EDAB7A" />
        {/* 오른쪽 귀 */}
        <polygon points="72,20 80,4 62,14" fill="#F0C890" />
        <polygon points="71,19 77,8 64,15" fill="#EDAB7A" />
        {/* 얼굴 */}
        <circle cx="50" cy="42" r="26" fill="#F5D49A" />
        {/* 왼쪽 눈 */}
        <ellipse cx="40" cy="37" rx="5" ry="5.5" fill="white" />
        <ellipse cx="41" cy="38" rx="3.5" ry="4" fill="#2A1A0A" />
        <circle cx="42" cy="36" r="1.2" fill="white" />
        {/* 오른쪽 눈 */}
        <ellipse cx="60" cy="37" rx="5" ry="5.5" fill="white" />
        <ellipse cx="61" cy="38" rx="3.5" ry="4" fill="#2A1A0A" />
        <circle cx="62" cy="36" r="1.2" fill="white" />
        {/* 코 */}
        <polygon points="50,46 47,50 53,50" fill="#E8896A" />
        {/* 입 */}
        <path d="M47,50 Q50,54 53,50" stroke="#C06040" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* 수염 왼쪽 */}
        <line x1="24" y1="46" x2="43" y2="49" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="24" y1="50" x2="43" y2="51" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="25" y1="54" x2="43" y2="53" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        {/* 수염 오른쪽 */}
        <line x1="76" y1="46" x2="57" y2="49" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="76" y1="50" x2="57" y2="51" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="75" y1="54" x2="57" y2="53" stroke="#C09060" strokeWidth="1.2" strokeLinecap="round" />
        {/* 볼 홍조 */}
        <circle cx="34" cy="46" r="5" fill="#F0A070" opacity="0.4" />
        <circle cx="66" cy="46" r="5" fill="#F0A070" opacity="0.4" />
        {/* 앞발 */}
        <ellipse cx="36" cy="91" rx="8" ry="5" fill="#F0C890" />
        <ellipse cx="64" cy="91" rx="8" ry="5" fill="#F0C890" />
        {/* 발 무늬 */}
        <ellipse cx="34" cy="92" rx="2" ry="1.5" fill="#EDAB7A" opacity="0.6" />
        <ellipse cx="38" cy="92" rx="2" ry="1.5" fill="#EDAB7A" opacity="0.6" />
        <ellipse cx="62" cy="92" rx="2" ry="1.5" fill="#EDAB7A" opacity="0.6" />
        <ellipse cx="66" cy="92" rx="2" ry="1.5" fill="#EDAB7A" opacity="0.6" />
      </svg>
    </div>
  );
}
