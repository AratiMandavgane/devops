# ${{ values.name }}

${{ values.description }}

## Overview

This is a Python-based microservice generated using the Platform Hub FastAPI Service template.

It provides a standardized starting point for developing, testing, containerizing, and deploying API services.

## Technology Stack

- Python 3.12
- FastAPI
- Uvicorn
- Pytest
- Docker
- GitHub Actions

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yaml
├── app/
│   └── main.py
├── tests/
│   └── test_main.py
├── requirements.txt
├── requirements-dev.txt
├── Dockerfile
├── catalog-info.yaml
└── README.md
```

## Prerequisites

- Python 3.12 or later
- pip
- Docker (optional, for containerized execution)
- Git

## Local Development

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-name>
```

### 2. Create a Python virtual environment

```bash
python3 -m venv venv
source venv/bin/activate
```

For Windows PowerShell:

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

### 3. Install dependencies

For local development and testing:

```bash
pip install -r requirements-dev.txt
```

The dependency files serve different purposes:

- `requirements.txt`: Runtime dependencies required by the application.
- `requirements-dev.txt`: Includes runtime dependencies along with testing dependencies such as pytest and httpx.

### 4. Start the application

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 5. Access the application

| Endpoint | Description |
|---|---|
| `/` | Service information |
| `/health` | Health check |
| `/docs` | Swagger API documentation |
| `/redoc` | ReDoc API documentation |

Local application URL: http://localhost:8000

Swagger documentation: http://localhost:8000/docs

## Testing

The project includes automated endpoint tests using Pytest and FastAPI TestClient.

### Run tests locally

Ensure the virtual environment is activated and development dependencies are installed.

```bash
python -m pytest -v
```

The tests validate:

- Root endpoint response and service information.
- Health endpoint response and HTTP status.

## Continuous Integration (CI)

This repository includes a GitHub Actions workflow located at:

`.github/workflows/ci.yaml`

The workflow automatically executes when:

- Code is pushed to the `main` branch.
- A pull request targets the `main` branch.
- The workflow is manually triggered through GitHub Actions.

### CI pipeline stages

1. Checkout the source code.
2. Set up Python 3.12.
3. Install dependencies from `requirements-dev.txt`.
4. Execute automated tests using Pytest.

The workflow provides automated test validation for code changes before they proceed further in the development and deployment process.

To check execution results, navigate to the repository's GitHub Actions tab.

## Docker

The Docker image installs only runtime dependencies from `requirements.txt`. Testing dependencies are not included in the production container.

### Build the Docker image

```bash
docker build -t <service-name>:1.0 .
```

### Run the Docker container

```bash
docker run -d -p 8000:8000 --name <service-name> <service-name>:1.0
```

### Verify the application

```bash
curl http://localhost:8000/health
```

Expected response:

```json
{
  "status": "healthy"
}
```

## Configuration

Application-specific configuration and environment variables can be added as the service evolves.

Do not commit passwords, API keys, access tokens, or other secrets to the repository.

## Backstage Software Catalog

This repository contains a `catalog-info.yaml` descriptor that allows the service to be registered and discovered in the Platform Hub Software Catalog.

## Development Guidelines

- Add business logic and API endpoints as required.
- Write unit and integration tests for new functionality.
- Update `requirements.txt` whenever new runtime dependencies are introduced.
- Update `requirements-dev.txt` whenever development or testing dependencies are introduced.
- Keep the Dockerfile updated when runtime requirements change.
- Follow the organization's coding, security, and deployment standards.

## License

Specify the applicable project license here.
