# TodoList2

React 프론트엔드와 Node.js/Express 백엔드로 만든 간단한 TodoList 프로젝트입니다.

현재 작업 내용은 REST API 서버와 화면에서 할 일을 조회, 추가, 완료 처리, 삭제할 수 있는 기본 흐름을 구성하는 것입니다.

## 프로젝트 구조

```text
TodoList2/
├── todo-api/      # Express 기반 Todo REST API 서버
└── todo-front/    # React + Vite 기반 Todo 화면
```

## 기술 스택

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- 기타: CORS, Nodemon

## 주요 기능

- 할 일 목록 조회
- 새 할 일 추가
- 할 일 완료 상태 토글
- 할 일 삭제
- 프론트엔드에서 백엔드 API 호출

## 백엔드 API

백엔드 서버는 기본적으로 `http://localhost:5000`에서 실행됩니다.

| Method | Endpoint | 설명 |
| --- | --- | --- |
| GET | `/todos` | 전체 할 일 목록 조회 |
| POST | `/todos` | 새 할 일 추가 |
| PATCH | `/todos/:id` | 완료 상태 토글 |
| DELETE | `/todos/:id` | 할 일 삭제 |

현재 데이터는 DB가 아니라 서버 메모리 배열에 저장됩니다. 서버를 재시작하면 추가/수정/삭제한 데이터는 초기화됩니다.

## 실행 방법

### 1. 백엔드 실행

```bash
cd todo-api
npm install
npm run dev
```

실행 후 API 주소:

```text
http://localhost:5000/todos
```

### 2. 프론트엔드 실행

새 터미널에서 실행합니다.

```bash
cd todo-front
npm install
npm run dev
```

Vite가 안내하는 로컬 주소로 접속하면 TodoList 화면을 확인할 수 있습니다.

## 현재 상태 메모

- 백엔드 `server.js`에는 Todo CRUD API가 구현되어 있습니다.
- 프론트엔드 `src/App.jsx`는 `http://localhost:5000` API를 호출하도록 작성되어 있습니다.
- 일부 한글 주석과 문구가 인코딩 문제로 깨져 보이는 부분이 있습니다.
- 완료 상태 필드는 백엔드에서는 `completed`를 사용하고, 프론트엔드 표시 조건에는 `todo.done`이 사용되어 있어 완료 표시 연동을 점검할 필요가 있습니다.

## 다음에 하면 좋은 작업

- 깨진 한글 문구와 주석 정리
- 프론트 완료 표시 조건을 `todo.completed`로 수정
- API 요청 실패 시 에러 처리 추가
- 데이터베이스 또는 파일 저장 방식 추가
- 입력창에서 Enter 키로 추가하는 기능 보완
