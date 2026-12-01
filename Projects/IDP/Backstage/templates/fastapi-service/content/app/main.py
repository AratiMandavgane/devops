from fastapi import FastAPI

app = FastAPI(
    title="${{ values.name }}",
    description="${{ values.description }}",
    version="1.0.0",
)


@app.get("/")
async def root():
    return {
        "service": "${{ values.name }}",
        "message": "Service is running",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
