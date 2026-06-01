"""Build consistent country seed records with visa, career, travel, and culture data."""


def make_visa_policies(
    visit_link: str,
    work_link: str,
    student_link: str,
    country_name: str,
) -> list[dict]:
    return [
        {
            "type": "visit",
            "requirements": [
                "Valid passport (typically 6+ months validity)",
                "Completed visa application (if required for your nationality)",
                "Proof of accommodation and return travel",
                "Financial means for stay",
            ],
            "fees": "Varies by nationality and visa type",
            "processing_time": "1–4 weeks (typical)",
            "official_link": visit_link,
        },
        {
            "type": "work",
            "requirements": [
                "Job offer or employer sponsorship (where applicable)",
                "Qualifications and experience proof",
                "Medical check and background clearance (if required)",
                "Valid work authorization documents",
            ],
            "fees": "Varies by permit category",
            "processing_time": "2–8 weeks (typical)",
            "official_link": work_link,
        },
        {
            "type": "student",
            "requirements": [
                "Admission letter from recognized institution",
                "Proof of tuition and living funds",
                "Health insurance",
                "Passport and photographs",
            ],
            "fees": "Varies by program and nationality",
            "processing_time": "2–6 weeks (typical)",
            "official_link": student_link,
        },
        {
            "type": "entertainment",
            "requirements": [
                "Event invitation, performance contract, or tourism itinerary",
                "Valid passport and entry visa (if required)",
                "Sponsor or organizer details where applicable",
                "Compliance with local media/performance regulations",
            ],
            "fees": "Varies by event and stay duration",
            "processing_time": "1–3 weeks (typical)",
            "official_link": visit_link,
        },
        {
            "type": "digital_nomad",
            "requirements": [
                "Proof of remote employment or freelance income",
                "Health insurance coverage",
                "Accommodation proof",
                "Check if dedicated remote-work visa exists",
            ],
            "fees": "Depends on available remote-work route",
            "processing_time": "2–6 weeks (if available)",
            "official_link": visit_link,
        },
    ]


def make_country(
    *,
    slug: str,
    name: str,
    code: str,
    region: str,
    capital: str,
    currency: str,
    languages: list[str],
    religions: list[str],
    timezone: str,
    population: str,
    summary: str,
    visit_link: str,
    work_link: str,
    student_link: str,
    in_demand_jobs: list[str],
    job_portals: list[dict],
    top_places: list[dict],
    best_time: str,
    avg_temp: float,
    rainy_days: int,
    climate: str,
    entertainment: list[str],
    customs: list[str],
    work_summary: str,
    work_eligibility: list[str],
    work_link_rules: str,
) -> dict:
    return {
        "slug": slug,
        "name": name,
        "code": code,
        "region": region,
        "flag_placeholder": f"/flags/{code.lower()}.svg",
        "profile": {
            "name": name,
            "code": code,
            "region": region,
            "flag_placeholder": f"/flags/{code.lower()}.svg",
            "languages": languages,
            "currency": currency,
            "capital": capital,
            "timezone": timezone,
            "population": population,
            "summary": summary,
            "religions": religions,
        },
        "visa_policies": make_visa_policies(visit_link, work_link, student_link, name),
        "career": {
            "in_demand_jobs": in_demand_jobs,
            "top_job_portals": job_portals,
            "work_permit_rules": {
                "summary": work_summary,
                "eligibility": work_eligibility,
                "official_link": work_link_rules,
            },
        },
        "travel": {
            "top_places": top_places,
            "best_time_to_visit": best_time,
            "weather_metrics": {
                "avg_temp_c": avg_temp,
                "rainy_days_per_year": rainy_days,
                "climate_summary": climate,
            },
            "entertainment": entertainment,
            "local_customs": customs,
        },
    }
