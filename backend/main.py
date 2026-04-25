from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
import uvicorn

from admin_src.core.model_config import configure_models
from admin_src.core.docs_auth import DocsAuthMiddleware
from admin_src.api import api_router as admin_api_router
from user_src.api import api_router as user_api_router

configure_models()

app = FastAPI(title="Sharq Admissions API", description="Unified admin + user API")

app.mount("/uploads", StaticFiles(directory="uploads/"), name="uploads")

app.include_router(admin_api_router)
app.include_router(user_api_router)

app.add_middleware(DocsAuthMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://qabul2.sharqedu.uz",
        "https://qabul.sharqedu.uz",
        "https://admin.sharqedu.uz",
        "https://qabul.nsumt.uz",
        "https://marketing.nsumt.uz",
        "http://dashboard.sharqedu.uz",
        "https://dashboard.sharqedu.uz",
        "https://www.dashboard.sharqedu.uz",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", include_in_schema=False)
def health_check():
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
def root():
    return RedirectResponse(url="/docs")


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=False)
