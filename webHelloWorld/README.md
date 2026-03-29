# GraphQL Hello World

React + Apollo Client + Apollo Server + GraphQL 조합의 Hello World 프로젝트입니다.
각 기술 스택을 학습하기 위한 최소한의 예제로, 모든 코드에 한국어 주석이 포함되어 있습니다.

---

## 실행 방법

```bash
# 의존성 설치 (루트에서 한 번만 실행하면 server, client 모두 설치됨)
npm install

# 서버(4000번 포트) + 클라이언트(5173번 포트) 동시 실행
npm run dev

# 개별 실행도 가능합니다
npm run dev:server   # GraphQL 서버만
npm run dev:client   # React 클라이언트만
```

- **클라이언트**: http://localhost:5173
- **서버 (Apollo Sandbox)**: http://localhost:4000 — 여기서 GraphQL 쿼리를 직접 테스트할 수 있습니다

---

## 기술 스택 설명

### GraphQL

GraphQL은 Facebook이 2015년에 공개한 **API를 위한 쿼리 언어**입니다.

**REST API와의 핵심 차이점:**

| 특성 | REST | GraphQL |
|------|------|---------|
| 엔드포인트 | 리소스마다 별도 URL (`/users`, `/posts`) | 단일 엔드포인트 (`/graphql`) |
| 데이터 양 | 서버가 결정 (over-fetching 문제) | 클라이언트가 필요한 필드만 선택 |
| 타입 시스템 | 별도 문서 필요 (Swagger 등) | 스키마 자체가 API 문서 역할 |
| 여러 리소스 | 여러 번 요청 필요 | 한 번의 쿼리로 해결 |

**핵심 개념:**
- **스키마 (Schema)**: API가 제공하는 데이터의 구조를 정의하는 "계약서". `type Query { hello: String! }` 형태로 작성
- **타입 정의 (typeDefs)**: 스키마를 코드로 작성한 것
- **리졸버 (Resolver)**: 각 필드의 데이터를 실제로 가져오는 함수. 스키마가 "무엇을" 정의한다면, 리졸버는 "어떻게"를 정의
- **쿼리 (Query)**: 데이터 읽기 요청 (REST의 GET에 해당)
- **뮤테이션 (Mutation)**: 데이터 변경 요청 (REST의 POST/PUT/DELETE에 해당) — 이 프로젝트에서는 미사용

### Apollo Server

Apollo Server는 **Node.js 환경에서 GraphQL 서버를 구축하기 위한 라이브러리**입니다.

```
클라이언트 요청 → Apollo Server → 스키마 검증 → 리졸버 실행 → 응답 반환
```

**이 프로젝트에서 사용하는 방식:**
- `@apollo/server` 패키지의 `ApolloServer` 클래스로 서버 인스턴스 생성
- `startStandaloneServer`로 별도의 Express 설정 없이 독립 실행 (내부적으로 Express 사용)
- 기본적으로 CORS가 활성화되어 있어 클라이언트에서 바로 접근 가능
- Apollo Sandbox(웹 기반 GraphQL IDE)가 내장되어 있어 브라우저에서 바로 쿼리 테스트 가능

### React

React는 Facebook이 개발한 **컴포넌트 기반 UI 라이브러리**입니다.

**핵심 개념:**
- **컴포넌트 (Component)**: UI를 독립적이고 재사용 가능한 조각으로 분리. 이 프로젝트에서는 `App` 컴포넌트가 전체 UI를 담당
- **JSX**: JavaScript 안에서 HTML과 유사한 문법으로 UI를 선언적으로 작성. `<div className="app">` 같은 형태
- **상태 (State)**: `useState` 훅으로 관리하는 컴포넌트의 내부 데이터. 상태가 변경되면 React가 자동으로 화면을 다시 렌더링
- **훅 (Hook)**: `use`로 시작하는 함수. 함수형 컴포넌트에서 상태 관리(`useState`), 부수 효과(`useEffect`) 등의 기능을 사용

### Apollo Client

Apollo Client는 **React 앱에서 GraphQL 데이터를 관리하기 위한 클라이언트 라이브러리**입니다.

**핵심 개념:**
- **ApolloClient 인스턴스**: GraphQL 서버 URI와 캐시를 설정하여 생성. `main.jsx`에서 설정
- **ApolloProvider**: React Context API를 통해 모든 하위 컴포넌트에서 Apollo Client를 사용할 수 있게 제공
- **InMemoryCache**: 쿼리 결과를 정규화하여 메모리에 캐시. 동일 쿼리 재요청 시 네트워크 호출 없이 즉시 반환
- **gql**: GraphQL 쿼리 문자열을 AST(추상 구문 트리)로 변환하는 태그드 템플릿
- **useQuery**: 컴포넌트에서 GraphQL 쿼리를 실행하는 훅. `{ loading, error, data }`를 반환하며, 변수(variables) 변경 시 자동 재실행

### Vite

Vite는 차세대 **프론트엔드 빌드 도구**입니다.

- **개발 서버**: ES 모듈(ESM) 기반으로 번들링 없이 각 모듈을 개별 제공 → 매우 빠른 시작
- **HMR (Hot Module Replacement)**: 코드 변경 시 페이지 새로고침 없이 변경된 모듈만 교체
- **프로덕션 빌드**: Rollup을 사용한 최적화된 번들 생성
- CRA(Create React App)가 더 이상 권장되지 않으므로, 새로운 React 프로젝트의 표준 선택

---

## 프로젝트 구조

```
├── package.json              # 루트: npm workspaces + concurrently로 동시 실행
├── server/
│   ├── package.json          # 서버 의존성 (@apollo/server, graphql)
│   └── src/
│       └── index.js          # GraphQL 스키마 정의 + 리졸버 + 서버 실행
└── client/
    ├── package.json          # 클라이언트 의존성 (react, @apollo/client, vite)
    ├── vite.config.js        # Vite 설정 (React 플러그인)
    ├── index.html            # Vite 엔트리 HTML
    └── src/
        ├── main.jsx          # ApolloClient 생성 + ApolloProvider 설정 + React 렌더링
        ├── App.jsx           # 메인 UI 컴포넌트 (useQuery로 GraphQL 쿼리 실행)
        └── App.css           # 스타일
```

**npm workspaces**를 사용하여 `server/`와 `client/`를 하나의 저장소에서 관리합니다.
루트의 `npm install` 한 번으로 양쪽 의존성이 모두 설치되고,
`concurrently`를 통해 `npm run dev`로 서버와 클라이언트를 동시에 실행합니다.

---

## 데이터 흐름

```
1. 사용자가 이름을 입력
2. React의 useState가 상태 업데이트
3. useQuery가 variables 변경을 감지하여 자동으로 쿼리 재실행
4. Apollo Client가 GraphQL 쿼리를 서버로 전송:
   query HelloQuery($name: String) { hello(name: $name) }
5. Apollo Server가 쿼리를 스키마와 대조하여 검증
6. 해당 리졸버 함수 실행 → "안녕하세요, {name}!" 반환
7. Apollo Client가 응답을 InMemoryCache에 저장
8. useQuery의 data가 업데이트되면 React가 컴포넌트 리렌더링
9. 화면에 인사 메시지 표시
```

---

## 학습 후 다음 단계

- **Mutation 추가**: 데이터를 변경하는 뮤테이션 구현 (예: 인사 메시지 저장)
- **복잡한 스키마**: 여러 타입과 관계를 가진 스키마 설계 (예: User, Post 타입)
- **Subscription**: WebSocket을 통한 실시간 데이터 업데이트
- **데이터 소스 연동**: 데이터베이스(MongoDB, PostgreSQL 등)와 연결
- **인증/인가**: JWT 토큰 기반 사용자 인증 구현
