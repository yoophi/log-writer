# Log Writer API

A simple REST API developed with Node.js, Hono, and TypeScript responsible for saving JSON logs to the file system.

## Features

- **Store Logs**: Accepts log title and JSON data, saves them to a file.
- **File System Storage**: Logs are stored in a local `data` directory.
- **Structured Logging**: Uses Pino for JSON application logging.
- **Clean Architecture**: Codebase structured following Clean Architecture principles.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Copy the default configuration file to `.env`:

```bash
cp .env.default .env
```

Edit `.env` to customize the settings:

```env
PORT=3000
HOST=localhost
DATA_DIR=data
```

- `PORT`: Server port (default: 3000)
- `HOST`: Server host (default: localhost). Set to `0.0.0.0` to expose to external networks.
- `DATA_DIR`: Directory to save log files (default: `./data`)

## Usage

### Development Mode
```bash
npm run dev
```

### Production Start
```bash
npm start
```

## API Endpoint

### POST /log

Saves a JSON log entry.

**Request Body:**

```json
{
  "title": "my-log-title",
  "data": {
    "key": "value",
    "details": "example"
  }
}
```

**Response:**

```json
{
  "success": true,
  "fileName": "2026-01-04 12:00:00 - my_log_title.json"
}
```

## API Documentation

Interactive Swagger UI is available at `/ui` (e.g., `http://localhost:3000/ui`).
OpenAPI JSON is available at `/doc`.

**Saved File Format:**

```json
{
  "title": "my-log-title",
  "datetime": "2026-01-04 12:00:00",
  "data": {
    "key": "value",
    "details": "example"
  }
}
```
