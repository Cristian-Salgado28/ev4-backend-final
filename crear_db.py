import MySQLdb

conexion = MySQLdb.connect(
    host="db-reservas.cezomgwo7o4w.us-east-1.rds.amazonaws.com",
    user="admin",
    passwd="Cristian8764", 
    port=3306
)

cursor = conexion.cursor()
cursor.execute("CREATE DATABASE backend_db;")
conexion.commit()
conexion.close()

print("¡Base de datos backend_db creada con éxito en AWS!")