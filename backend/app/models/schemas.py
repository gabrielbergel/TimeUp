from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

# --- TASKS ---
class TaskBase(BaseModel):
    title: str = Field(..., min_length=3, description="Título da tarefa")
    deadline: datetime = Field(..., description="Prazo final da tarefa")
    status: str = Field(default="pending", pattern="^(pending|in_progress|completed)$")
    assignedTo: Optional[str] = Field(None, description="ID do usuário responsável")
    category: str = Field(..., pattern="^(academic|home)$", description="Categoria da tarefa")

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=3)
    deadline: Optional[datetime] = None
    status: Optional[str] = Field(None, pattern="^(pending|in_progress|completed)$")
    assignedTo: Optional[str] = None
    category: Optional[str] = Field(None, pattern="^(academic|home)$")

class TaskResponse(TaskBase):
    id: str

# --- FINANCES ---
class FinanceBase(BaseModel):
    amount: float = Field(..., gt=0, description="Valor da despesa (deve ser maior que zero)")
    dueDate: datetime = Field(..., description="Data de vencimento")
    paymentStatus: str = Field(default="pending", pattern="^(pending|paid)$")
    paidBy: Optional[str] = Field(None, description="ID do usuário que pagou")
    splitBetween: List[str] = Field(default_factory=list, description="Lista de IDs para rateio")

class FinanceCreate(FinanceBase):
    title: str = Field(..., min_length=2, description="Descrição da despesa")

class FinanceUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2)
    amount: Optional[float] = Field(None, gt=0)
    dueDate: Optional[datetime] = None
    paymentStatus: Optional[str] = Field(None, pattern="^(pending|paid)$")
    paidBy: Optional[str] = None
    splitBetween: Optional[List[str]] = None

class FinanceResponse(FinanceBase):
    id: str
    title: str