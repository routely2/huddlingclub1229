type IconCheckProps = {
  size?: 24 | 32;
};

const sizeClass = {
  24: "size-24",
  32: "size-32",
};

// 색은 부모의 글자색을 따른다(currentColor)
export function IconCheck({ size = 24 }: IconCheckProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 ${sizeClass[size]}`}
    >
      {/* non-scaling-stroke: 아이콘이 커져도 선 두께는 3px로 유지한다 */}
      <path
        d="M4.5 12L9.5 16L18.5 7"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
