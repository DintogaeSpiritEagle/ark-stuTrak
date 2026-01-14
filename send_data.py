import requests

API_URL = "http://localhost:8000/update"
students = ["John Doe", "Jane Smith", "David Tekwie", "Alice Security"]

for name in students:
    for mod in range(1, 7):
        requests.post(API_URL, json={"name": name, "module": mod, "type": "red", "status": False})
        requests.post(API_URL, json={"name": name, "module": mod, "type": "blue", "status": False})

print("Successfully seeded 4 students across 6 modules.")