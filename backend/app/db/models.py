from sqlalchemy import Column, String, JSON
from app.db.database import Base
import uuid

class AssessmentDB(Base):
    __tablename__ = "assessments"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    qp_path = Column(String, nullable=False)
    as_path = Column(String, nullable=False)
    qp_filename = Column(String, nullable=False)
    as_filename = Column(String, nullable=False)
    
    # Store the complex AssessmentStatus and AssessmentResult as JSON
    status = Column(JSON, nullable=True)
    result = Column(JSON, nullable=True)
