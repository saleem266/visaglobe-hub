from typing import Literal

from pydantic import BaseModel, Field

VisaType = Literal["visit", "work", "student", "digital_nomad", "entertainment"]


class VisaPolicy(BaseModel):
    type: VisaType
    requirements: list[str] = Field(default_factory=list)
    fees: str | None = None
    processing_time: str | None = None
    official_link: str | None = None


class JobPortal(BaseModel):
    name: str
    url: str
    description: str | None = None


class WorkPermitRules(BaseModel):
    summary: str
    eligibility: list[str] = Field(default_factory=list)
    official_link: str | None = None


class CareerInfo(BaseModel):
    in_demand_jobs: list[str] = Field(default_factory=list)
    top_job_portals: list[JobPortal] = Field(default_factory=list)
    work_permit_rules: WorkPermitRules | None = None


class TouristPlace(BaseModel):
    name: str
    description: str
    image_placeholder: str | None = None


class WeatherMetrics(BaseModel):
    avg_temp_c: float | None = None
    rainy_days_per_year: int | None = None
    climate_summary: str | None = None


class TravelInfo(BaseModel):
    top_places: list[TouristPlace] = Field(default_factory=list)
    best_time_to_visit: str | None = None
    weather_metrics: WeatherMetrics | None = None
    entertainment: list[str] = Field(default_factory=list)
    local_customs: list[str] = Field(default_factory=list)


class CountryProfile(BaseModel):
    name: str
    code: str
    region: str
    flag_placeholder: str | None = None
    languages: list[str] = Field(default_factory=list)
    currency: str | None = None
    capital: str | None = None
    timezone: str | None = None
    population: str | None = None
    summary: str | None = None
    religions: list[str] = Field(default_factory=list)


class CountryDetail(BaseModel):
    slug: str
    profile: CountryProfile
    visa_policies: list[VisaPolicy] = Field(default_factory=list)
    career: CareerInfo
    travel: TravelInfo


class CountrySummary(BaseModel):
    slug: str
    name: str
    code: str
    region: str
    flag_placeholder: str | None = None
