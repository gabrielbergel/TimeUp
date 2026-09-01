from fastapi import Header, HTTPException
from firebase_admin import auth as firebase_auth

async def get_current_user(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Token não fornecido ou inválido")
    
    token = authorization.split("Bearer ")[1]
    try:
        # O Firebase Admin verifica se o token é legítimo
        decoded_token = firebase_auth.verify_id_token(token)
        return decoded_token['uid'] # Retorna o ID único do usuário
    except Exception:
        raise HTTPException(status_code=401, detail="Token inválido ou expirado")