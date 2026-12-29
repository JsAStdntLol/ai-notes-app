# Dockerized AI Notes App

## Project Overview

The Dockerized AI Notes App is a web application developed
for ITE 386 - Cloud Computing.

It allows users to create, view, edit, and delete notes.
The application also integrates a locally running AI model
to summarize notes and suggest titles.

All application components run inside Docker containers
and are managed using Docker Compose.

## Technologies Used

- Frontend: React with Vite
- Backend: Python FastAPI
- Database: PostgreSQL 16
- AI Runtime: Ollama
- AI Model: Qwen 2.5 (1.5B)
- Containerization: Docker and Docker Compose

## Features

### Notes Management
- Create notes
- View saved notes
- Edit existing notes
- Delete notes with confirmation
- Persistent note storage

### AI Features
- Summarize notes using AI
- Generate suggested titles
- Handle AI errors gracefully

## System Architecture

The application consists of four Docker services:

1. Frontend - React application
2. Backend - FastAPI REST API
3. Database - PostgreSQL
4. AI Runtime - Ollama

The frontend communicates with the backend.

The backend communicates with PostgreSQL and Ollama.

## How to Run

### Requirements

- Docker Desktop
- Docker Compose
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ai-notes-app.git
```

2. Navigate to the project folder:

```bash
cd ai-notes-app
```

3. Create the environment configuration:

Copy `.env.example` to `.env`.

4. Start the application:

```bash
docker compose up -d --build
```

5. Download the AI model:

```bash
docker compose exec ollama ollama pull qwen2.5:1.5b
```

6. Open the application:

http://localhost:3000

## API Documentation

FastAPI automatically generates API documentation.

Access it at:

http://localhost:8000/docs

## Health Check

Check