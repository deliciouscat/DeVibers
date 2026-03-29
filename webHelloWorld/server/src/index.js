/**
 * Apollo Server - GraphQL 서버 엔트리 포인트
 *
 * 이 파일은 GraphQL API 서버를 설정하고 실행합니다.
 * Apollo Server는 GraphQL 스펙을 구현한 서버 라이브러리로,
 * 스키마(typeDefs)와 리졸버(resolvers)를 기반으로 동작합니다.
 */

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

// =============================================================================
// 1. 타입 정의 (Type Definitions / Schema)
// =============================================================================
/**
 * GraphQL 스키마는 API의 "계약서"입니다.
 * 클라이언트가 어떤 데이터를 요청할 수 있는지 정의합니다.
 *
 * - `type Query`: 읽기 전용 요청(GET과 유사)의 진입점
 * - `hello(name: String): String!`: name 인자를 받아 문자열을 반환하는 쿼리
 *   - `String` (인자): 선택적 문자열 인자 (nullable)
 *   - `String!` (반환): 반드시 문자열을 반환 (non-nullable, ! 표시)
 *
 * REST API와의 차이점:
 * - REST: 여러 엔드포인트 (GET /users, GET /posts)
 * - GraphQL: 단일 엔드포인트에서 스키마로 정의된 모든 데이터 요청 가능
 */
const typeDefs = `#graphql
  type Query {
    hello(name: String): String!
  }
`;

// =============================================================================
// 2. 리졸버 (Resolvers)
// =============================================================================
/**
 * 리졸버는 스키마에서 정의한 각 필드의 실제 데이터를 반환하는 함수입니다.
 * 스키마가 "무엇을 요청할 수 있는가"를 정의한다면,
 * 리졸버는 "어떻게 데이터를 가져오는가"를 정의합니다.
 *
 * 리졸버 함수의 매개변수:
 * - parent: 부모 리졸버의 반환값 (최상위 Query에서는 undefined)
 * - args: 클라이언트가 전달한 인자 (여기서는 { name })
 * - contextValue: 요청마다 공유되는 컨텍스트 (인증 정보, DB 연결 등)
 * - info: 쿼리 실행에 대한 메타 정보
 */
const resolvers = {
  Query: {
    // hello 쿼리의 리졸버: name이 주어지면 해당 이름으로, 없으면 "세계"로 인사
    hello: (_parent, args) => {
      const name = args.name || "세계";
      return `안녕하세요, ${name}! 🌍`;
    },
  },
};

// =============================================================================
// 3. 서버 생성 및 실행
// =============================================================================
/**
 * ApolloServer 인스턴스 생성
 * - typeDefs: 위에서 정의한 GraphQL 스키마
 * - resolvers: 위에서 정의한 리졸버 함수들
 *
 * Apollo Server v4에서는 서버 생성과 시작이 분리되어 있습니다.
 * startStandaloneServer는 별도의 Express 설정 없이
 * 독립적으로 서버를 실행하는 가장 간단한 방법입니다.
 */
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

/**
 * startStandaloneServer는 내부적으로 Express를 사용하며,
 * CORS가 기본적으로 활성화되어 있어 클라이언트에서 바로 접근할 수 있습니다.
 *
 * 서버 시작 후 http://localhost:4000/ 에서
 * Apollo Sandbox(GraphQL 탐색기)를 사용할 수 있습니다.
 */
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 GraphQL 서버가 실행 중입니다: ${url}`);
console.log(`📖 Apollo Sandbox에서 쿼리를 테스트해보세요!`);
