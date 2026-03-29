/**
 * App 컴포넌트 - GraphQL Hello World 메인 UI
 *
 * 이 컴포넌트는 Apollo Client의 useQuery 훅을 사용하여
 * GraphQL 서버에서 데이터를 가져오고 화면에 표시합니다.
 *
 * React의 핵심 개념:
 * - 컴포넌트: UI를 독립적인 조각으로 나눈 것 (이 파일이 하나의 컴포넌트)
 * - JSX: JavaScript 안에서 HTML과 유사한 문법으로 UI를 작성
 * - 상태(State): 컴포넌트 내부에서 관리하는 변경 가능한 데이터
 * - 훅(Hook): 함수형 컴포넌트에서 상태와 생명주기를 관리하는 함수
 */
import { useState } from "react";
import { useQuery, gql } from "@apollo/client";

// =============================================================================
// GraphQL 쿼리 정의
// =============================================================================
/**
 * gql 태그드 템플릿 리터럴
 *
 * gql은 문자열을 GraphQL AST(추상 구문 트리)로 파싱합니다.
 * Apollo Client가 쿼리를 이해하고 실행하려면 이 변환이 필요합니다.
 *
 * 쿼리 구조 설명:
 * - `query HelloQuery($name: String)`: 쿼리 이름과 변수 타입 선언
 *   - $name: 클라이언트에서 전달할 변수 (선택적)
 * - `hello(name: $name)`: 서버의 hello 필드를 호출하며 $name 변수를 인자로 전달
 *
 * 이 방식(변수를 사용하는 쿼리)이 GraphQL의 표준적인 사용 방식입니다.
 * 문자열 보간(interpolation) 대신 변수를 사용하면:
 * - 타입 안전성 보장
 * - 쿼리 캐싱 가능
 * - SQL 인젝션과 유사한 공격 방지
 */
const HELLO_QUERY = gql`
  query HelloQuery($name: String) {
    hello(name: $name)
  }
`;

/**
 * App 컴포넌트
 *
 * GraphQL 쿼리 결과를 화면에 표시하는 메인 컴포넌트입니다.
 */
function App() {
  // ---------------------------------------------------------------------------
  // 상태 관리
  // ---------------------------------------------------------------------------
  /**
   * useState 훅: 컴포넌트의 로컬 상태를 관리합니다.
   * - name: 현재 입력된 이름 값
   * - setName: name 값을 변경하는 함수
   * 상태가 변경되면 React는 자동으로 컴포넌트를 다시 렌더링합니다.
   */
  const [name, setName] = useState("");

  // ---------------------------------------------------------------------------
  // GraphQL 쿼리 실행
  // ---------------------------------------------------------------------------
  /**
   * useQuery 훅: GraphQL 쿼리를 실행하고 결과를 반환합니다.
   *
   * 반환값:
   * - loading: 데이터를 가져오는 중인지 여부 (boolean)
   * - error: 에러 발생 시 에러 객체
   * - data: 쿼리 성공 시 서버에서 반환된 데이터
   *
   * variables 옵션: 쿼리에 전달할 변수들
   * - name이 빈 문자열이면 undefined를 전달하여 서버의 기본값("세계")을 사용
   *
   * useQuery는 컴포넌트가 마운트될 때 자동으로 실행되며,
   * variables가 변경되면 자동으로 쿼리를 다시 실행합니다.
   */
  const { loading, error, data } = useQuery(HELLO_QUERY, {
    variables: { name: name || undefined },
  });

  // ---------------------------------------------------------------------------
  // 렌더링
  // ---------------------------------------------------------------------------
  return (
    <div className="app">
      <h1>🚀 GraphQL Hello World</h1>
      <p className="subtitle">React + Apollo Client + Apollo Server + GraphQL</p>

      {/* 이름 입력 필드 */}
      <div className="input-section">
        <label htmlFor="name-input">이름을 입력하세요:</label>
        <input
          id="name-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름을 입력하면 서버가 인사합니다"
        />
      </div>

      {/* 쿼리 결과 표시 영역 */}
      <div className="result-section">
        {/*
          조건부 렌더링: loading, error, data 순서로 확인
          이 패턴은 Apollo Client에서 가장 표준적인 방식입니다.
        */}
        {loading && <p className="loading">⏳ 로딩 중...</p>}
        {error && <p className="error">❌ 에러: {error.message}</p>}
        {data && <p className="greeting">{data.hello}</p>}
      </div>

      {/* 현재 쿼리 표시 (학습 목적) */}
      <div className="query-display">
        <h3>📝 실행 중인 GraphQL 쿼리:</h3>
        <pre>
          <code>
{`query HelloQuery($name: String) {
  hello(name: $name)
}

# 변수 (Variables):
# { "name": ${name ? `"${name}"` : "null"} }`}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default App;
