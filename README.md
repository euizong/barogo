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
cd frontend && npm ci && npm run dev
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

## 검증 기록

- 프런트엔드 의존성 설치(`npm ci`), 타입 검사 및 빌드(`npm run build`), 린트(`npm run lint`)를 통과했습니다.
- `compose.yaml`, `application.yml`, `pom.xml` 구문을 확인했습니다.
- 작성 환경에 Docker CLI, JDK, Maven이 없어 Compose 기동과 백엔드 헬스 체크는 실행하지 못했습니다.
