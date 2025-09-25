# Инструкция по настройке и запуску

## Установка PostgreSQL

1. Скачайте и установите PostgreSQL с официального сайта: https://www.postgresql.org/download/
2. Во время установки запомните пароль для пользователя `postgres`
3. После установки откройте pgAdmin или командную строку PostgreSQL

## Создание базы данных

Выполните следующие команды в PostgreSQL:

```sql
CREATE DATABASE registration_db;
```

## Настройка backend

1. Перейдите в папку backend:

```bash
cd backend
```

2. Установите зависимости:

```bash
npm install
```

3. Отредактируйте файл `.env` и укажите ваш пароль PostgreSQL:

```
DB_PASSWORD=ваш_пароль_postgres
```

4. Запустите сервер:

```bash
npm run dev
```

Сервер запустится на http://localhost:3001

## Запуск frontend

1. В корневой папке проекта установите/обновите зависимости (если нужно):

```bash
npm install
```

2. Запустите React приложение:

```bash
npm run dev
```

Приложение запустится на http://localhost:5173

## Тестирование

1. Откройте http://localhost:5173
2. Нажмите кнопку "Регистрация" в навигации
3. Заполните форму и отправьте
4. Проверьте, что данные сохранились в базе данных

## API Endpoints

- `POST /api/register` - Регистрация пользователя
- `GET /api/users` - Получить всех пользователей (для тестирования)
- `GET /api/health` - Проверка статуса сервера и БД

## Структура таблицы users

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  middle_name VARCHAR(100),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
