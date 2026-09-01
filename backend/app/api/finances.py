from fastapi import APIRouter, HTTPException, status, Depends
from app.models.schemas import FinanceCreate, FinanceUpdate, FinanceResponse
from app.core.firebase import db
from app.core.auth import get_current_user
from typing import List

router = APIRouter(prefix="/finances", tags=["Finances"])
collection = db.collection("finances")

@router.post("/", response_model=FinanceResponse, status_code=status.HTTP_201_CREATED)
def create_finance(finance: FinanceCreate, user_id: str = Depends(get_current_user)):
    finance_data = finance.model_dump()
    finance_data["userId"] = user_id 
    
    doc_ref = collection.document()
    doc_ref.set(finance_data)
    return {**finance_data, "id": doc_ref.id}

@router.get("/", response_model=List[FinanceResponse])
def get_finances(user_id: str = Depends(get_current_user)):
    docs = collection.where("userId", "==", user_id).stream()
    return [{**doc.to_dict(), "id": doc.id} for doc in docs]

@router.get("/{finance_id}", response_model=FinanceResponse)
def get_finance(finance_id: str, user_id: str = Depends(get_current_user)):
    doc = collection.document(finance_id).get()
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Despesa não encontrada")
    return {**doc.to_dict(), "id": doc.id}

@router.put("/{finance_id}", response_model=FinanceResponse)
def update_finance(finance_id: str, finance_update: FinanceUpdate, user_id: str = Depends(get_current_user)):
    doc_ref = collection.document(finance_id)
    doc = doc_ref.get()
    
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Despesa não encontrada")
    
    update_data = {k: v for k, v in finance_update.model_dump().items() if v is not None}
    if update_data:
        doc_ref.update(update_data)
        
    updated_doc = doc_ref.get()
    return {**updated_doc.to_dict(), "id": updated_doc.id}

@router.delete("/{finance_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_finance(finance_id: str, user_id: str = Depends(get_current_user)):
    doc_ref = collection.document(finance_id)
    doc = doc_ref.get()
    
    if not doc.exists or doc.to_dict().get("userId") != user_id:
        raise HTTPException(status_code=404, detail="Despesa não encontrada")
    
    doc_ref.delete()
    return None