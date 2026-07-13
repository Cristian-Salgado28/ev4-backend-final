import requests

url = "http://127.0.0.1:8000/api/comprobante/"

with open("azure.txt", "rb") as archivoPrueba:
    datos = {"archivo": archivoPrueba}
    
    respuesta = requests.post(url, files=datos)
    
    print("Código de estado:", respuesta.status_code)
    print("Respuesta del servidor:", respuesta.text)






    