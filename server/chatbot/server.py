from fastapi import FastAPI
from pydantic import BaseModel
from app import ask_chatbot

app = FastAPI()

class ChatRequest(BaseModel):
    question: str

@app.post("/chat/question")
async def chat(req: ChatRequest):
    answer = ask_chatbot(req.question)
    return {"Question:": req.question,
            "Answer": answer}

@app.get("/chat")
async def home():
    return {"message": "How can I help you today?"}