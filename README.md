# SBI Agentic AI: Digital Adaptation Platform

Welcome to the **SBI Agentic AI** platform—a digital adaptation product built for India's largest bank, featuring autonomous AI agents that act as financial companions. This platform combines a premium white-and-blue banking aesthetic with powerful, simulated AI capabilities.

## 🚀 Features

- **SBI Themed Interface**: Clean, accessible, and premium UI (White and Dark Blue) using Vite + React.
- **Agent Ecosystem**: Demonstrations of specialized AI agents (Pathfinder, Guru, Kavach, Pragati) that guide users, provide financial advice, ensure security, and support businesses.
- **Python AI Backend**: A FastAPI server to power backend agentic workflows, such as analyzing transactions and monitoring the health of the AI ecosystem.
- **Digital Adoption Focus**: Empowering all demographics (Farmers, Students, Senior Citizens, SMEs) with seamless, AI-driven banking experiences.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, GSAP, Framer Motion.
- **Backend**: Python, FastAPI, Uvicorn, Pydantic.

## 📦 Getting Started

### 1. Frontend Setup
Navigate to the root directory and install dependencies, then run the Vite development server:
```bash
npm install
npm run dev
```

### 2. Backend Setup
Navigate to the `backend` folder, install the Python requirements, and run the FastAPI server:
```bash
cd backend
pip install -r requirements.txt
python main.py
```
The backend will run on `http://localhost:8000`. You can access the automatic API documentation at `http://localhost:8000/docs`.

## 🤖 Agentic AI Capabilities (Backend)

The included Python backend demonstrates how AI agents can operate autonomously. Currently implemented:
- `POST /api/agent/analyze-transaction`: Simulates the **Kavach (Security Agent)** analyzing a transaction to flag high-value anomalies.
- `GET /api/agent/health-check`: Monitors the online status of the ecosystem's specialized AI agents.

## 🎨 Design Notes

The frontend has been meticulously crafted to be "good looking and attractive," utilizing subtle glassmorphism, micro-animations, and dynamic data visualizations that adhere strictly to an SBI brand persona. No fake or placeholder elements—just a robust vision of the future of banking.
