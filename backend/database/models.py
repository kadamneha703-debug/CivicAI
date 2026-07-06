from sqlalchemy import Column, String, Float, Boolean

from database.database import Base
from sqlalchemy import Text

class Complaint(Base):

    __tablename__ = "complaints"

    complaintId = Column(String, primary_key=True, index=True)

    status = Column(String)

    description = Column(String)

    latitude = Column(Float)

    longitude = Column(Float)

    imagePath = Column(String)

    audioPath = Column(String, nullable=True)

    issue = Column(String, nullable=True)

    department = Column(String, nullable=True)

    priority = Column(String, nullable=True)

    duplicate = Column(Boolean, nullable=True)

    confidence = Column(Float, nullable=True)

    summary = Column(String, nullable=True)

    assignedEngineer = Column(String, nullable=True)
    estimatedTime = Column(String, nullable=True)
    aiAnalysis = Column(Text, nullable=True)