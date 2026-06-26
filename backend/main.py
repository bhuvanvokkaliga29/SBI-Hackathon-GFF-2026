from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import time
import random

app = FastAPI(title="SBI Agentic AI Backend", description="Backend for the SBI Digital Adaptation AI Product")

# Add CORS middleware to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the exact frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TransactionRequest(BaseModel):
    transaction_id: str
    amount: float
    description: str

class AgentResponse(BaseModel):
    agent_name: str
    status: str
    message: str
    confidence_score: float

@app.get("/")
def read_root():
    return {"message": "Welcome to the SBI Agentic AI API"}

@app.post("/api/agent/analyze-transaction", response_model=AgentResponse)
def analyze_transaction(tx: TransactionRequest):
    """
    Simulates an Agentic AI workflow for transaction analysis (Fraud Detection / Pattern Recognition).
    """
    # Simulate processing time
    time.sleep(1.5)
    
    # Mock logic for demonstration
    if tx.amount > 500000:
        return AgentResponse(
            agent_name="Kavach (Security Agent)",
            status="FLAGGED",
            message="High value transaction detected. Manual verification recommended.",
            confidence_score=0.92
        )
    else:
        return AgentResponse(
            agent_name="Pathfinder (Analysis Agent)",
            status="CLEARED",
            message="Transaction pattern matches typical customer behavior.",
            confidence_score=0.98
        )

@app.get("/api/agent/health-check")
def agent_health():
    """
    Returns the status of all active AI agents in the ecosystem.
    """
    agents = [
        {"name": "Pathfinder", "role": "Navigation & Support", "status": "Online"},
        {"name": "Guru", "role": "Financial Advice", "status": "Online"},
        {"name": "Kavach", "role": "Security & Fraud", "status": "Online"},
        {"name": "Pragati", "role": "SME Growth", "status": "Online"},
    ]
    return {"active_agents": agents, "ecosystem_status": "Healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
