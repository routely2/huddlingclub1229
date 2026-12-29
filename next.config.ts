// Next.js의 동작 방식을 정하는 설정 파일입니다.
// 개발 서버를 켜거나 빌드(배포용 파일 만들기)를 할 때 Next.js가 자동으로 읽습니다.
import type { NextConfig } from "next";

// ": NextConfig"는 타입 표시입니다. 설정 이름이나 값을 잘못 쓰면 편집기와 빌드에서 알려줍니다.
const nextConfig: NextConfig = {
  /* config options here */
  // 화면에서 미리 만들 수 있는 부분은 먼저 보여주고, 요청할 때마다 달라지는 부분은 준비되는 대로 채웁니다.
  // 데이터는 기본적으로 매번 새로 가져오며, "use cache"를 적은 곳만 결과를 저장해 두고 다시 씁니다.
  cacheComponents: true,
  // 링크를 누르기 전에 다음 화면의 공통 부분만 미리 받아 둡니다. 화면 이동이 빨라집니다.
  // cacheComponents가 켜져 있어야 쓸 수 있습니다.
  partialPrefetching: true,
  // Turbopack은 여러 코드 파일을 브라우저가 쓸 수 있는 형태로 묶어 주는 도구입니다.
  turbopack: {
    rules: {
      // 모든 CSS 파일을 Tailwind에 먼저 통과시킵니다.
      // 이 과정이 있어야 "flex" 같은 Tailwind 클래스가 실제 CSS로 만들어집니다.
      "*.css": {
        // 로더(loader)는 파일을 읽어 다른 내용으로 바꿔 주는 변환기입니다.
        loaders: ["@tailwindcss/turbopack"],
        // 변환한 결과도 CSS 파일로 다루라는 뜻입니다.
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
