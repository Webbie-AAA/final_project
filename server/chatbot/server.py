from fastapi import FastAPI
from pydantic import BaseModel
from app import ask_chatbot

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8081",
        "http://127.0.0.1:8081"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    question: str

@app.post("/chat/question")
async def chat(req: ChatRequest):
    result = ask_chatbot(req.question)
    return {"question:": req.question,
            "answer": result["answer"],
            "tasks": result["tasks"]}

@app.get("/chat")
async def home():
    return {"message": "How can I help you today?"}