/**
 * Vite 설정 파일
 *
 * Vite는 차세대 프론트엔드 빌드 도구입니다.
 * - 개발 시: ES 모듈(ESM) 기반의 빠른 개발 서버 + HMR (Hot Module Replacement)
 * - 빌드 시: Rollup을 사용한 최적화된 프로덕션 번들 생성
 *
 * CRA(Create React App)가 더 이상 권장되지 않으므로,
 * 새로운 React 프로젝트에는 Vite가 표준적인 선택입니다.
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // @vitejs/plugin-react: JSX 변환과 React Fast Refresh(HMR)를 제공
  plugins: [react()],
});
