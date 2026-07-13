import uuid
import os
from datetime import datetime, timezone
from azure.data.tables import TableServiceClient
from dotenv import load_dotenv

load_dotenv()

CONNECTION_STRING = os.getenv('AZURE_CONNECTION_STRING')
TABLE_NAME = "ReservaLogs"

def logEvento(accion, cliente, detalle=""):
    if not CONNECTION_STRING:
        print("No se encontró la conexión a Azure")
        return

    try:
        service = TableServiceClient.from_connection_string(CONNECTION_STRING)
        table_client = service.get_table_client(TABLE_NAME)
        
        entity = {
            "PartitionKey": accion,                 
            "RowKey": str(uuid.uuid4()),             
            "cliente": str(cliente),
            "detalle": str(detalle),
            "fecha": datetime.now(timezone.utc).isoformat(),
        }
        table_client.create_entity(entity=entity)
        print("Log guardado en Azure con éxito")
    except Exception as e:
        print("Error al guardar log:", e)