// 1. 필요한 외부 모듈 가져오기
const express = require('express');
const cors = require('cors');

// 2. 익스프레스 애플리케이션 초기화 및 포트 설정
const app = express();
const PORT = 5000;

// 3. 미들웨어(Middleware) 설정
// CORS 허용: 서로 다른 포트(예: 프론트엔드 3000, 5173 등)에서 오는 요청을 안전하게 허용합니다.
app.use(cors());
// JSON 파싱: 프론트엔드에서 body에 실어 보내는 JSON 데이터를 익스프레스가 읽을 수 있도록 변환해줍니다.
app.use(express.json());

// 4. 데이터베이스 대신 사용할 메모리 데이터 배열
// 서버를 종료했다가 다시 켜면 초기화되지만, REST API의 작동 원리를 연습하기에 가장 좋습니다.
let todos = [
  { id: 1, text: 'REST API 개념 이해하기', completed: false },
  { id: 2, text: 'Express 서버 정상 구동 확인하기', completed: false }
];

/**
 * [5] GET /todos : 전체 목록 조회
 * 기능: 현재 서버 메모리에 저장되어 있는 모든 할 일(todos) 배열을 JSON 형태로 반환합니다.
 */
app.get('/todos', (req, res) => {
  // 성공 상태 코드 200과 함께 데이터를 전송합니다.
  res.status(200).json(todos);
});

/**
 * [6] POST /todos : 할 일 추가
 * 기능: 클라이언트가 보낸 텍스트를 받아 새로운 할 일 객체를 만들고 배열에 추가합니다.
 */
app.post('/todos', (req, res) => {
  // 프론트엔드에서 body에 담아 보낸 text 데이터를 구조 분해 할당으로 가져옵니다.
  const { text } = req.body;

  // 만약 텍스트 내용이 비어있다면 400(Bad Request) 에러를 반환합니다.
  if (!text || text.trim() === '') {
    return res.status(400).json({ message: '할 일 내용은 필수입니다.' });
  }

  // 새롭게 등록할 할 일 객체 생성
  const newTodo = {
    id: Date.now(), // 고유한 ID를 부여하기 위해 현재 시간을 타임스탬프 숫자로 사용합니다.
    text: text.trim(),
    completed: false // 처음 생성될 때는 항상 미완료(false) 상태입니다.
  };

  // 기존 배열에 새로 만든 할 일을 추가합니다.
  todos.push(newTodo);

  // 리소스가 성공적으로 생성되었음을 의미하는 상태 코드 201과 함께 생성된 객체를 반환합니다.
  res.status(201).json(newTodo);
});

/**
 * [7] PATCH /todos/:id : 완료 상태 변경 (Toggle)
 * 기능: URL 경로로 넘어온 id 값에 해당하는 할 일의 completed 상태를 반전시킵니다.
 */
app.patch('/todos/:id', (req, res) => {
  // URL 파라미터에서 id 값을 읽어옵니다. (기본적으로 문자열 타입으로 들어옵니다)
  const { id } = req.params;
  
  // URL에서 뽑아온 id 문자를 배열 내 숫자 id와 비교하기 위해 정수형(int)으로 변환합니다.
  const targetId = parseInt(id);

  // 수정하고자 하는 할 일 객체가 배열 안에 존재하는지 먼저 확인합니다.
  const todoExists = todos.some(todo => todo.id === targetId);
  
  if (!todoExists) {
    // 만약 해당하는 id를 찾을 수 없다면 404(Not Found) 에러를 반환합니다.
    return res.status(404).json({ message: '해당 ID의 할 일을 찾을 수 없습니다.' });
  }

  // 배열을 순회하며 id가 같은 항목만 찾아 completed 값을 토글(true <-> false)시킵니다.
  todos = todos.map(todo => 
    todo.id === targetId ? { ...todo, completed: !todo.completed } : todo
  );

  // 수정이 성공적으로 완료되었음을 알립니다. (상태가 변경된 최신 목록을 함께 전송)
  res.status(200).json({ message: '완료 상태가 업데이트되었습니다.', todos });
});

/**
 * [8] DELETE /todos/:id : 할 일 삭제
 * 기능: URL 경로로 넘어온 id 값에 해당하는 할 일을 배열에서 제거합니다.
 */
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  const targetId = parseInt(id);

  // 삭제하려는 리소스가 배열에 존재하는지 확인합니다.
  const todoExists = todos.some(todo => todo.id === targetId);

  if (!todoExists) {
    return res.status(404).json({ message: '해당 ID의 할 일을 찾을 수 없습니다.' });
  }

  // filter 메서드를 사용하여 해당 id를 '제외'한 나머지 항목들로만 배열을 새로 갈아끼웁니다.
  todos = todos.filter(todo => todo.id !== targetId);

  // 성공 메시지와 함께 업데이트된 배열을 반환합니다.
  res.status(200).json({ message: '성공적으로 삭제되었습니다.', todos });
});

// 9. 지정한 포트(5000)에서 서버 대기 및 실행
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` 🚀 TodoList REST API 서버가 대기 중입니다!`);
  console.log(` 🔗 URL: http://localhost:${PORT}/todos`);
  console.log(`====================================================`);
});