import chromadb

client = chromadb.PersistentClient(path="E:/ragproj/chromadb_data")
client.delete_collection(name="documents")
