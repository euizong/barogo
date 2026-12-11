-- 로컬 테스트 환경 전용 시드 (postgres 초기화 시 1회 실행, 운영 사용 금지)
-- 아키텍처 역할: 고객(CUSTOMER) · 점주(MERCHANT) · 라이더(RIDER) · 운영자(OPERATOR)

CREATE TABLE IF NOT EXISTS app_user (
    id           BIGSERIAL PRIMARY KEY,
    username     TEXT        NOT NULL UNIQUE,
    display_name TEXT        NOT NULL,
    role         TEXT        NOT NULL CHECK (role IN ('CUSTOMER', 'MERCHANT', 'RIDER', 'OPERATOR')),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO app_user (username, display_name, role) VALUES
    ('customer1', '테스트 고객',   'CUSTOMER'),
    ('merchant1', '테스트 점주',   'MERCHANT'),
    ('rider1',    '테스트 라이더', 'RIDER'),
    ('operator1', '테스트 운영자', 'OPERATOR')
ON CONFLICT (username) DO NOTHING;
