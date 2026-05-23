# ShopPro API 설계

## 인증

| Method | Path | 설명 |
| --- | --- | --- |
| POST | `/api/auth/login` | 관리자 로그인 |
| POST | `/api/auth/logout` | 관리자 로그아웃 |
| GET | `/api/auth/me` | 현재 관리자 정보 조회 |

## 상품

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/products` | 상품 목록 조회 |
| POST | `/api/products` | 상품 등록 |
| GET | `/api/products/:id` | 상품 상세 조회 |
| PATCH | `/api/products/:id` | 상품 수정 |
| DELETE | `/api/products/:id` | 상품 삭제 또는 판매중지 |

## 주문

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/orders` | 주문 목록 조회 |
| GET | `/api/orders/:id` | 주문 상세 조회 |
| PATCH | `/api/orders/:id/status` | 주문 상태 변경 |

## 재고

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/inventory` | 재고 목록 조회 |
| PATCH | `/api/inventory/:productId` | 재고 수량 조정 |
| GET | `/api/inventory/logs` | 재고 변경 이력 조회 |

## 통계

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/stats/dashboard` | 대시보드 지표 조회 |
| GET | `/api/stats/sales` | 매출 통계 조회 |
| GET | `/api/stats/categories` | 카테고리별 매출 조회 |

## Elasticsearch 확장 후보

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/search` | 상품/주문 통합 검색 |
| GET | `/api/search/products` | Elasticsearch 기반 상품 검색 |
| GET | `/api/search/orders` | Elasticsearch 기반 주문 검색 |
| GET | `/api/search/suggestions` | 자동완성 검색어 조회 |
| GET | `/api/search/popular` | 인기 검색어 조회 |
| POST | `/api/search/logs` | 검색어 로그 저장 |
