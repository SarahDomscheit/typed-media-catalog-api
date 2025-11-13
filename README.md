# Typed Media Catalog API

A TypeScript-based REST API for managing movies and series with Express.js.

## Features

- TypeScript for type safety
- Repository pattern for data management
- Abstract base class for shared functionality
- Input validation
- Automatic ID generation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **dotenv** - Environment variables
- **CORS** - Cross-Origin Resource Sharing
- **Nodemon** - Development tool

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file:

```env
PORT=5500
```

3. Build the project:

```bash
npm run build
```

## Usage

### Development Mode (with hot-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## API Endpoints

### Movies

#### Get all movies

```http
GET /movies
```

**Response:**

```json
[
  {
    "id": 123456,
    "title": "Inception",
    "runtimeMinutes": 148,
    "director": "Christopher Nolan",
    "releaseYear": 2010
  }
]
```

#### Create a new movie

```http
POST /movies
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Inception",
  "runtimeMinutes": 148,
  "director": "Christopher Nolan",
  "releaseYear": 2010
}
```

**Validation:**

- `runtimeMinutes` must be at least 40
- `runtimeMinutes` must be a number

**Response (201):**

```json
{
  "id": 123456,
  "title": "Inception",
  "runtimeMinutes": 148,
  "director": "Christopher Nolan",
  "releaseYear": 2010
}
```

**Note**: This is a learning project for understanding Object Oriented Programming with Express.js and TypeScript.
