from fastapi import APIRouter, HTTPException, status, Depends
from app.models.schemas import TaskCreate, TaskUpdate, TaskResponse
from app.core.firebase import db
from app.core.auth import get_current_user
from typing import List

router = APIRouter(prefix="/tasks", tags=["Tasks"])
collection = db.collection("tasks")

@router.post("/", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(task: TaskCreate, user_id: str = Depends(get_current_user)):
    task_data = task.model_dump()
    task_data["userId"] = user_id 
    
    doc_ref = collection.document()
    doc_ref.set(task_data)
    return {**task_data, "id": doc_ref.id}

@router.get("/", response_model=List[TaskResponse])
def get_tasks(user_id: str = Depends(get_current_user)):
    docs = collection.where("userId", "==", user_id).stream()
    return [{**doc.to_dict(), "id": doc.id} for doc in docs]

@router.get("/{task_id}", response_model=TaskResponse)
def get_task(task_id: str, user_id: str = Depends(get_current_user)):
    doc = collection.document(task_id).get()
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    return {**doc.to_dict(), "id": doc.id}

@router.put("/{task_id}", response_model=TaskResponse)
def update_task(task_id: str, task_update: TaskUpdate, user_id: str = Depends(get_current_user)):
    doc_ref = collection.document(task_id)
    doc = doc_ref.get()
    
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    
    update_data = {k: v for k, v in task_update.model_dump().items() if v is not None}
    if update_data:
        doc_ref.update(update_data)
        
    updated_doc = doc_ref.get()
    return {**updated_doc.to_dict(), "id": updated_doc.id}

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: str, user_id: str = Depends(get_current_user)):
    doc_ref = collection.document(task_id)
    doc = doc_ref.get()
    
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    
    doc_ref.delete()
    return None