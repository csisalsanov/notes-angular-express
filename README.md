# MEAN Training Project

Pet-project для практики **Node.js + Express** в связке с **Angular**.

## Структура

```
mean/
├── backend/          # Node.js + Express + TypeScript
│   └── src/
│       ├── routes/       # HTTP-роуты
│       ├── middleware/   # middleware (логи, ошибки)
│       ├── data/         # in-memory хранилище (позже → MongoDB)
│       └── types/        # TypeScript-типы
├── frontend/         # Angular
│   └── src/app/
│       ├── core/         # сервисы, модели
│       └── features/     # компоненты по фичам
└── TRAINING.md       # задания и прогресс
```

## Быстрый старт

### 1. Backend (терминал 1)

```bash
cd backend
npm install
npm run dev
```

Сервер: http://localhost:3000  
Health check: http://localhost:3000/api/health  
Notes API: http://localhost:3000/api/notes

### 2. Frontend (терминал 2)

```bash
cd frontend
npm install
npm start
```

Приложение: http://localhost:4200

## API (уже работает)

| Метод  | URL              | Описание        |
|--------|------------------|-----------------|
| GET    | /api/health      | Проверка сервера |
| GET    | /api/notes       | Список заметок   |
| GET    | /api/notes/:id   | Одна заметка     |
| POST   | /api/notes       | Создать          |
| PUT    | /api/notes/:id   | Обновить         |
| DELETE | /api/notes/:id   | Удалить          |

### Пример POST (Postman / curl)

```bash
curl -X POST http://localhost:3000/api/notes ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"My note\",\"content\":\"Hello from Node.js\"}"
```

## Как тренироваться

1. Открой `TRAINING.md` — там задания по этапам.
2. Делай задание, пиши мне в чат: «сделал задание 1» — проверю код.
3. Развиваем проект шаг за шагом: формы → CRUD в UI → MongoDB → Auth.

## Полезные команды

```bash
# Backend
cd backend && npm run dev    # dev-сервер с hot reload
cd backend && npm run build  # компиляция TypeScript

# Frontend
cd frontend && npm start     # ng serve
cd frontend && npm run build # production build
```
