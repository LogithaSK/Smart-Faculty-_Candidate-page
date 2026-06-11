import os
import uuid
from datetime import datetime, timezone
from typing import Optional

from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import JSON, DateTime, ForeignKey, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:password@localhost:5432/cit_careers")

engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    applications: Mapped[list["Application"]] = relationship(back_populates="user")


class Application(Base):
    __tablename__ = "applications"

    id: Mapped[int] = mapped_column(primary_key=True)
    ref_id: Mapped[str] = mapped_column(String(24), unique=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    status: Mapped[str] = mapped_column(String(40), default="Form has been submitted.")
    vacancy: Mapped[dict] = mapped_column(JSON)
    personal: Mapped[dict] = mapped_column(JSON)
    professional: Mapped[dict] = mapped_column(JSON)
    final_details: Mapped[dict] = mapped_column(JSON)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    user: Mapped[User] = relationship(back_populates="applications")


class LoginRequest(BaseModel):
    email: EmailStr


class VacancyPayload(BaseModel):
    categoryId: str
    position: str
    department: str


class PersonalPayload(BaseModel):
    firstName: str = Field(min_length=1)
    lastName: str = Field(min_length=1)
    email: EmailStr
    mobileCode: str = "+91"
    mobile: str = Field(min_length=10, max_length=15)
    gender: str
    nationality: str
    dob: str
    maritalStatus: str
    address: Optional[str] = None
    state: Optional[str] = None
    city: Optional[str] = None
    zipCode: Optional[str] = None


class ProfessionalPayload(BaseModel):
    highestQualification: str = Field(min_length=1)
    specialization: str = Field(min_length=1)
    experienceYears: str
    currentEmployer: Optional[str] = None
    currentDesignation: Optional[str] = None
    expectedSalary: Optional[str] = None
    noticePeriod: Optional[str] = None
    resumeLink: Optional[str] = None
    portfolioLink: Optional[str] = None


class FinalDetailsPayload(BaseModel):
    workAddress: str = Field(min_length=1)
    aadhaarNumber: str = Field(min_length=4)
    tenthMarks: Optional[str] = None
    twelfthMarks: Optional[str] = None
    ugDetails: Optional[str] = None
    pgDetails: Optional[str] = None
    declaration: bool


class ApplicationPayload(BaseModel):
    vacancy: VacancyPayload
    personal: PersonalPayload
    professional: ProfessionalPayload
    finalDetails: FinalDetailsPayload


app = FastAPI(title="CIT Careers API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://127.0.0.1:5173,http://localhost:5173").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def make_token(user_id: int) -> str:
    return f"demo-{user_id}-{uuid.uuid4().hex}"


def user_from_token(authorization: str | None, db: Session) -> User:
    if not authorization or not authorization.startswith("Bearer demo-"):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization token")
    try:
        user_id = int(authorization.split("-")[1])
    except (IndexError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid authorization token")
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


@app.on_event("startup")
def startup() -> None:
    Base.metadata.create_all(bind=engine)


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == payload.email))
    if not user:
        user = User(email=str(payload.email))
        db.add(user)
        db.commit()
        db.refresh(user)
    return {"token": make_token(user.id), "user": {"id": user.id, "email": user.email}}


@app.post("/api/applications")
def create_application(payload: ApplicationPayload, authorization: str | None = Header(default=None), db: Session = Depends(get_db)):
    user = user_from_token(authorization, db)
    if not payload.finalDetails.declaration:
        raise HTTPException(status_code=422, detail="Declaration must be accepted")

    application = Application(
        ref_id=f"CIT-{uuid.uuid4().hex[:8].upper()}",
        user_id=user.id,
        vacancy=payload.vacancy.model_dump(),
        personal=payload.personal.model_dump(),
        professional=payload.professional.model_dump(),
        final_details=payload.finalDetails.model_dump(),
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    return {
        "id": application.id,
        "refId": application.ref_id,
        "status": application.status,
        "message": "Form has been submitted."
    }


@app.get("/api/applications/me")
def my_applications(authorization: str | None = Header(default=None), db: Session = Depends(get_db)):
    user = user_from_token(authorization, db)
    rows = db.scalars(select(Application).where(Application.user_id == user.id).order_by(Application.created_at.desc())).all()
    return {
        "data": [
            {
                "refId": row.ref_id,
                "status": row.status,
                "vacancy": row.vacancy,
                "createdAt": row.created_at.isoformat()
            }
            for row in rows
        ]
    }
