type IconMinusProps = {
  size?: 20 | 24;
};

const sizeClass = {
  20: "size-20",
  24: "size-24",
};

// 색은 부모의 글자색을 따른다(currentColor)
export function IconMinus({ size = 24 }: IconMinusProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 ${sizeClass[size]}`}
    >
      <path d="M20 12H4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
