# 배달 플랫폼 — 로컬 초기 세팅

`docs/architecture.md`의 첫 작업 범위에 따른 최소 골격입니다. 도메인 기능, 결제 연동, Gateway/CDC 구현, 배포는 포함하지 않습니다.

## 구성

| 경로 | 내용 |
| --- | --- |
| `backend/` | Spring Boot 3.4 (Java 21) 최소 앱 — `/actuator/health` 헬스 체크만 포함 |
| `frontend/` | React 19 + Vite(TypeScript) 기본 화면 |
| `compose.yaml` | 로컬 인프라: PostgreSQL 17, Redis 7, Kafka 4.0(KRaft 단일 노드), Temporal 1.28 + UI |

## 사전 준비

- Docker(Compose v2 포함) — 인프라 컨테이너 실행용
- JDK 21 + Maven 3.9+ — 백엔드 실행용
- Node.js 20.19+/22.12+ — 프런트엔드 실행용

## 실행

```bash
# 1) 인프라 (PostgreSQL · Redis · Kafka · Temporal)
docker compose up -d
docker compose ps

# 2) 백엔드 (http://localhost:8080)
cd backend && mvn spring-boot:run

# 3) 프런트엔드 (http://localhost:5173)
cd frontend && npm install && npm run dev
```

## 검증

```bash
curl -f http://localhost:8080/actuator/health   # {"status":"UP",...}
curl -f http://localhost:8088                    # Temporal UI
cd frontend && npm run build                     # 프런트엔드 타입 체크 + 빌드
```

## 종료

```bash
docker compose down          # 컨테이너 중지·삭제
docker compose down -v       # + 볼륨(데이터)까지 삭제
```

## 포트

| 서비스 | 포트 |
| --- | --- |
| PostgreSQL | 5432 |
| Redis | 6379 |
| Kafka | 9092 (호스트), 29092 (컨테이너 내부) |
| Temporal Frontend(gRPC) | 7233 |
| Temporal UI | 8088 |
| 백엔드 | 8080 |
| 프런트엔드 dev | 5173 |

## 로컬 테스트 환경

### Spring `local` 프로파일

`backend/src/main/resources/application-local.yml`이 로컬 인프라(PG·Redis·Kafka·Temporal) 접속 정보를 담고, `SPRING_PROFILES_ACTIVE` 환경변수가 없으면 기본 활성화됩니다. JDBC/Redis/Kafka 클라이언트 의존성은 아직 없어 속성은 비활성 상태로 대기하며, 후속 구현에서 의존성 추가 시 그대로 적용됩니다.

### 테스트 롤(역할) 계정 시드

`infra/postgres/init/01-local-seed.sql`이 postgres 컨테이너 초기화 시 1회 실행되어 `delivery` DB에 4개 역할 테스트 계정을 만듭니다(운영 사용 금지, 인증은 후속 구현 대상):

| username | 역할 | display_name |
| --- | --- | --- |
| customer1 | CUSTOMER (고객) | 테스트 고객 |
| merchant1 | MERCHANT (점주) | 테스트 점주 |
| rider1 | RIDER (라이더) | 테스트 라이더 |
| operator1 | OPERATOR (운영자) | 테스트 운영자 |

조회:

```bash
docker compose exec postgres psql -U postgres -d delivery \
  -c "SELECT username, role FROM app_user ORDER BY id;"
```

볼륨을 유지한 채 시드를 다시 적용하려면 `docker compose exec postgres psql -U postgres -d delivery -f /docker-entrypoint-initdb.d/01-local-seed.sql` (idempotent, `ON CONFLICT DO NOTHING`).

## 이 저장소에서의 검증 기록 (2026-12-11)

작성 환경에 Docker CLI와 Java가 없어 아래는 기계에서 확인하지 못한 항목입니다:

- `docker compose up` / `down` — Docker CLI 미설치로 미실행(대신 compose.yaml YAML 파싱과 이미지 태그 존재를 Docker Hub API로 확인)
- `mvn spring-boot:run`, `/actuator/health` — JDK/Maven 미설치로 미실행(대신 pom.xml XML 검증, Spring Boot 3.4.5 Maven Central 존재 확인)

확인한 항목: `frontend` `npm install` + `npm run build` 성공(React 19.3.1, Vite 8, TypeScript), `compose.yaml`/`application.yml` YAML 파싱, `pom.xml` XML 검증, compose 이미지 태그 5종 Docker Hub 존재 확인.
