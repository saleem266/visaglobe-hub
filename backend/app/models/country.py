from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.types import JSON

from app.database import Base


class Country(Base):
    __tablename__ = "countries"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    slug: Mapped[str] = mapped_column(String(120), unique=True, nullable=False, index=True)
    name: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    code: Mapped[str] = mapped_column(String(3), nullable=False, index=True)
    region: Mapped[str] = mapped_column(String(80), nullable=False, index=True)
    flag_placeholder: Mapped[str | None] = mapped_column(String(255))

    profile: Mapped[dict] = mapped_column(JSON, nullable=False, default=dict)
    visa_policies: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    career: Mapped[dict] = mapped_column(JSON, nullable=False, default=dict)
    travel: Mapped[dict] = mapped_column(JSON, nullable=False, default=dict)
