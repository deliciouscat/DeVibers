# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React + Apollo Client + Apollo Server + GraphQL Hello World 학습 프로젝트.
npm workspaces로 `server/`와 `client/`를 단일 저장소에서 관리.
모든 코드에 한국어 주석이 포함된 학습용 프로젝트.

## Commands

```bash
# 의존성 설치 (루트에서 실행, workspaces가 server/client 모두 처리)
npm install

# 서버 + 클라이언트 동시 실행 (concurrently 사용)
npm run dev

# 개별 실행
npm run dev:server   # Apollo Server (port 4000)
npm run dev:client   # Vite dev server (port 5173)

# 클라이언트 프로덕션 빌드
npm run build
```

## Architecture

### Server (`server/`)
- **단일 파일 구조**: `src/index.js`에 typeDefs(스키마), resolvers, 서버 시작 코드 모두 포함
- Apollo Server v5 + `startStandaloneServer` (Express 설정 불필요, CORS 기본 활성화)
- Node `--watch` 모드로 개발 시 자동 재시작 (nodemon 불필요)
- ES Modules (`"type": "module"`)

### Client (`client/`)
- Vite + React 18 + Apollo Client 3
- `src/main.jsx`: ApolloClient 인스턴스 생성 (HttpLink + InMemoryCache) + ApolloProvider 래핑
- `src/App.jsx`: `gql` 쿼리 정의 + `useQuery` 훅으로 데이터 조회 + `useState`로 입력 상태 관리
- Apollo Client가 `http://localhost:4000/`에 직접 연결 (프록시 미사용, 서버 CORS 기본 허용)

### Data Flow
클라이언트 입력 → useState 업데이트 → useQuery variables 변경 → Apollo Client가 GraphQL 쿼리 전송 → Apollo Server 리졸버 실행 → 응답 캐시 후 렌더링

## Key Conventions

- 한국어 주석 유지 (학습 자료 목적)
- GraphQL 쿼리 변수는 문자열 보간 대신 variables 객체 사용
- 서버 리졸버의 표준 시그니처: `(parent, args, contextValue, info)`
