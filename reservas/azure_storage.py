import uuid
import os
from azure.storage.blob import BlobServiceClient
from dotenv import load_dotenv

load_dotenv()

CONNECTION_STRING = os.getenv('AZURE_CONNECTION_STRING')
CONTAINER_NAME = "comprobantes"

def subirArchivo(archivo, extension="pdf"):
    if not CONNECTION_STRING:
        return "Error: No hay credenciales de Azure"

    try:
        service = BlobServiceClient.from_connection_string(CONNECTION_STRING)
        container_client = service.get_container_client(CONTAINER_NAME)
        
        nombre_blob = f"{uuid.uuid4()}.{extension}"
        
        container_client.upload_blob(name=nombre_blob, data=archivo)
        
        return f"https://{service.account_name}.blob.core.windows.net/{CONTAINER_NAME}/{nombre_blob}"
    except Exception as e:
        return f"Error: {e}"
    


    