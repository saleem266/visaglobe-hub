from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.country import Country
from app.schemas.country import CountryDetail, CountrySummary

router = APIRouter(prefix="/countries", tags=["countries"])


@router.get("", response_model=list[CountrySummary])
async def list_countries(
    q: str | None = Query(None, description="Search by name, code, or region"),
    db: AsyncSession = Depends(get_db),
) -> list[CountrySummary]:
    stmt = select(Country).order_by(Country.name)
    if q:
        pattern = f"%{q.strip()}%"
        stmt = stmt.where(
            or_(
                Country.name.ilike(pattern),
                Country.code.ilike(pattern),
                Country.region.ilike(pattern),
            )
        )

    result = await db.execute(stmt)
    rows = result.scalars().all()
    return [
        CountrySummary(
            slug=row.slug,
            name=row.name,
            code=row.code,
            region=row.region,
            flag_placeholder=row.flag_placeholder,
        )
        for row in rows
    ]


@router.get("/{country_slug}", response_model=CountryDetail)
async def get_country(
    country_slug: str,
    db: AsyncSession = Depends(get_db),
) -> CountryDetail:
    result = await db.execute(select(Country).where(Country.slug == country_slug))
    row = result.scalar_one_or_none()
    if not row:
        raise HTTPException(status_code=404, detail="Country not found")

    return CountryDetail(
        slug=row.slug,
        profile=row.profile,
        visa_policies=row.visa_policies,
        career=row.career,
        travel=row.travel,
    )
