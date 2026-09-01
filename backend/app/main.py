from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Importando as rotas criadas
from app.api import tasks, finances

app = FastAPI(
    title="TimeUp API",
    description="API RESTful para gestão de tempo, casa e finanças do ambiente universitário.",
    version="1.0.0"
)

# Configuração CORS (Permite que o frontend React acesse a API)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://timeup-mu.vercel.app/login"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registrando os roteadores
app.include_router(tasks.router)
app.include_router(finances.router)

@app.get("/")
def read_root():
    return {"status": "TimeUp API rodando", "docs": "/docs"}