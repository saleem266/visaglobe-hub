from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.country import Country
from app.seed.seed_data import SEED_COUNTRIES


async def seed_countries(session: AsyncSession) -> int:
    result = await session.execute(select(Country))
    existing_by_slug = {row.slug: row for row in result.scalars().all()}
    changed = 0

    for item in SEED_COUNTRIES:
        row = existing_by_slug.get(item["slug"])
        if row:
            row.name = item["name"]
            row.code = item["code"]
            row.region = item["region"]
            row.flag_placeholder = item["flag_placeholder"]
            row.profile = item["profile"]
            row.visa_policies = item["visa_policies"]
            row.career = item["career"]
            row.travel = item["travel"]
            changed += 1
            continue

        session.add(
            Country(
                slug=item["slug"],
                name=item["name"],
                code=item["code"],
                region=item["region"],
                flag_placeholder=item["flag_placeholder"],
                profile=item["profile"],
                visa_policies=item["visa_policies"],
                career=item["career"],
                travel=item["travel"],
            )
        )
        changed += 1

    await session.commit()
    return changed
