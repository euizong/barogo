# 배달 플랫폼 아키텍처

## 첨부 설계도에서 확인한 흐름

- React 19+는 고객·점주·라이더·운영자 화면을 제공하고 API Gateway를 통해 각 API에 접근한다.
- Spring Boot 주문 처리 영역은 User(계정·역할·주소), Order(주문·가격 스냅샷), Merchant(업체 심사·메뉴·주문 수락), Payment(승인·취소·환불)로 구성된다.
- 주문 생성 후 Temporal Worker가 주문별 Saga를 시작한다. 점주에게 접수를 요청하고 수락·거절 신호를 받으며 결제와 배차를 요청한다. 타이머와 보상도 Worker가 담당한다. Payment는 결제사 API와 웹훅을 처리한다.
- 라이더 GPS는 위치 수신 API를 통해 Redis GEO에 최신 위치와 시각을 기록한다. Delivery는 주변 후보 선정, 배차 제안, 수락, 재배차를 담당한다.
- 각 서비스의 PostgreSQL은 원본 데이터와 Outbox를 보관한다. Outbox CDC가 Kafka로 업무 이벤트를 전달하고, 알림과 매장 검색·주문 조회 모델이 이를 소비한다.

## 첫 작업 범위

로컬에서 실행을 확인할 수 있는 Spring Boot와 React 19+ 최소 골격을 준비한다. PostgreSQL, Redis, Kafka, Temporal은 로컬 Compose에서 올릴 수 있도록 정의하고, 실행·종료 명령과 필요한 도구를 README에 기록한다. 백엔드 헬스 체크와 프런트엔드 기본 화면이면 충분하다.

서비스를 독립 배포 단위로 나누는 방식, Gateway와 CDC 구현체, Temporal 재시도와 상태 전이, 결제사 연동은 후속 구현에서 결정한다.
