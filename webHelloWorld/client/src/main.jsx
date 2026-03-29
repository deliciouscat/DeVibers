/**
 * React 애플리케이션의 진입점 (Entry Point)
 *
 * 이 파일은 두 가지 핵심 설정을 담당합니다:
 * 1. Apollo Client 인스턴스 생성 (GraphQL 서버와의 통신 설정)
 * 2. React 컴포넌트 트리의 최상위 렌더링
 */
import React from "react";
import ReactDOM from "react-dom/client";
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  HttpLink,
} from "@apollo/client";
import App from "./App.jsx";
import "./App.css";

// =============================================================================
// Apollo Client 설정
// =============================================================================
/**
 * ApolloClient는 React 앱에서 GraphQL 서버와 통신하는 클라이언트 라이브러리입니다.
 *
 * 주요 설정:
 * - link: HttpLink 인스턴스로 GraphQL 서버와의 네트워크 연결을 설정
 *   Apollo Server가 4000번 포트에서 실행되므로 해당 주소를 지정합니다.
 *   HttpLink는 Apollo Client의 표준적인 네트워크 계층으로,
 *   HTTP를 통해 GraphQL 서버와 통신합니다.
 *
 * - cache: InMemoryCache
 *   Apollo Client의 핵심 기능 중 하나인 정규화된 캐시입니다.
 *   한 번 가져온 데이터를 메모리에 저장하여:
 *   - 동일한 쿼리 재요청 시 네트워크 호출 없이 즉시 반환
 *   - 데이터 변경(mutation) 후 관련 쿼리 자동 업데이트
 *   - 컴포넌트 간 데이터 공유를 자동으로 처리
 */
const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:4000/" }),
  cache: new InMemoryCache(),
});

// =============================================================================
// React 렌더링
// =============================================================================
/**
 * ApolloProvider는 React의 Context API를 사용하여
 * 컴포넌트 트리 전체에 Apollo Client 인스턴스를 제공합니다.
 *
 * 이를 통해 하위 컴포넌트에서 useQuery, useMutation 등의
 * Apollo 훅을 사용할 수 있게 됩니다.
 *
 * React.StrictMode는 개발 중 잠재적 문제를 감지하기 위해
 * 컴포넌트를 두 번 렌더링하는 개발 도구입니다. (프로덕션에서는 영향 없음)
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);

/**
 * DOM (Document Object Model)
 * HTML 문서의 트리 구조를 표현하는 객체 모델입니다.
 * DOM은 HTML 요소를 객체로 변환하여 프로그래밍 언어에서 접근할 수 있게 합니다.
 */