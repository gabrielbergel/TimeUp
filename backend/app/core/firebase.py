import firebase_admin
from firebase_admin import credentials, firestore
import os

# Caminho para o arquivo JSON de credenciais baixado do Firebase
CREDENTIALS_PATH = os.path.join(os.path.dirname(__file__), "../../firebase-credentials.json")

def get_db():
    if not firebase_admin._apps:
        cred = credentials.Certificate(CREDENTIALS_PATH)
        firebase_admin.initialize_app(cred)
    return firestore.client()

# Instância global do banco de dados
db = get_db()