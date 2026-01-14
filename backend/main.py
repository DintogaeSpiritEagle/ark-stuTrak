from fastapi import FastAPI, Depends
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import os
import csv
import io

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:pass@db:5432/tracker")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Progress(Base):
    __tablename__ = "progress"
    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String)
    module_number = Column(Integer)
    red_completed = Column(Boolean, default=False)
    blue_completed = Column(Boolean, default=False)

Base.metadata.create_all(bind=engine)

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/students")
def get_students(db: Session = Depends(get_db)):
    return db.query(Progress).all()

@app.post("/update")
def update_progress(data: dict, db: Session = Depends(get_db)):
    record = db.query(Progress).filter(
        Progress.student_name == data['name'], 
        Progress.module_number == data['module']
    ).first()
    if not record:
        record = Progress(student_name=data['name'], module_number=data['module'])
        db.add(record)
    
    if data['type'] == 'red': record.red_completed = data['status']
    else: record.blue_completed = data['status']
    
    db.commit()
    return {"status": "success"}

@app.get("/export-csv")
def export_csv(db: Session = Depends(get_db)):
    data = db.query(Progress).all()
    
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Student Name", "Module", "Red Team Completed", "Blue Team Completed"])
    
    for row in data:
        writer.writerow([row.student_name, row.module_number, row.red_completed, row.blue_completed])
    
    output.seek(0)
    return StreamingResponse(
        output, 
        media_type="text/csv", 
        headers={"Content-Disposition": "attachment; filename=spirit3agle_graduation_report.csv"}
    )

@app.get("/certificate/{name}")
def get_certificate_data(name: str, db: Session = Depends(get_db)):
    records = db.query(Progress).filter(Progress.student_name == name).all()
    
    # Logic: 6 Modules * 2 Tasks (Red/Blue) = 12 total
    red_total = sum(1 for r in records if r.red_completed)
    blue_total = sum(1 for r in records if r.blue_completed)
    
    if red_total + blue_total < 12:
        return {"error": "Incomplete training. All 12 sectors must be secured."}
    
    return {
        "name": name,
        "date": "JANUARY 2026",
        "hash": f"SHA256:{hash(name)}", # Mock validation hash
        "status": "CERTIFIED_OPERATIVE"
    }