export type VisaType = "visit" | "work" | "student" | "digital_nomad" | "entertainment";

export interface VisaPolicy {
  type: VisaType;
  requirements: string[];
  fees?: string | null;
  processing_time?: string | null;
  official_link?: string | null;
}

export interface JobPortal {
  name: string;
  url: string;
  description?: string | null;
}

export interface WorkPermitRules {
  summary: string;
  eligibility: string[];
  official_link?: string | null;
}

export interface CareerInfo {
  in_demand_jobs: string[];
  top_job_portals: JobPortal[];
  work_permit_rules?: WorkPermitRules | null;
}

export interface TouristPlace {
  name: string;
  description: string;
  image_placeholder?: string | null;
}

export interface WeatherMetrics {
  avg_temp_c?: number | null;
  rainy_days_per_year?: number | null;
  climate_summary?: string | null;
}

export interface TravelInfo {
  top_places: TouristPlace[];
  best_time_to_visit?: string | null;
  weather_metrics?: WeatherMetrics | null;
  entertainment?: string[];
  local_customs?: string[];
}

export interface CountryProfile {
  name: string;
  code: string;
  region: string;
  flag_placeholder?: string | null;
  languages: string[];
  currency?: string | null;
  capital?: string | null;
  timezone?: string | null;
  population?: string | null;
  summary?: string | null;
  religions?: string[];
}

export interface CountryDetail {
  slug: string;
  profile: CountryProfile;
  visa_policies: VisaPolicy[];
  career: CareerInfo;
  travel: TravelInfo;
}

export interface CountrySummary {
  slug: string;
  name: string;
  code: string;
  region: string;
  flag_placeholder?: string | null;
}

export const VISA_TYPE_LABELS: Record<VisaType, string> = {
  visit: "Visit / Tourist",
  work: "Work",
  student: "Student",
  digital_nomad: "Digital Nomad",
  entertainment: "Entertainment / Events",
};
