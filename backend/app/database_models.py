from sqlalchemy import Column, Integer, String
from app.database import Base


class PatientDB(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    diagnosis = Column(String)
    therapy_goal = Column(String)

    triggers = Column(String)
    safe_objects = Column(String)