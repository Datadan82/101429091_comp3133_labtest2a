// src/app/models/mission.ts
// Interface defining the SpaceX launch data structure (v3 API)
// COMP3133 Lab Test 2 - Student ID: 101429091

export interface MissionLinks {
  mission_patch: string | null;
  mission_patch_small: string | null;
  article_link: string | null;
  wikipedia: string | null;
  video_link: string | null;
}

export interface RocketFirstStage {
  cores: Array<{
    core_serial: string | null;
    flight: number | null;
    block: number | null;
    gridfins: boolean;
    legs: boolean;
    reused: boolean;
    land_success: boolean | null;
    landing_intent: boolean;
    landing_type: string | null;
    landing_vehicle: string | null;
  }>;
}

export interface RocketSecondStage {
  block: number | null;
  payloads: Array<{
    payload_id: string;
    norad_id: number[];
    reused: boolean;
    customers: string[];
    nationality: string | null;
    manufacturer: string | null;
    payload_type: string;
    payload_mass_kg: number | null;
    payload_mass_lbs: number | null;
    orbit: string | null;
    orbit_params: {
      reference_system: string | null;
      regime: string | null;
      longitude: number | null;
      semi_major_axis_km: number | null;
      eccentricity: number | null;
      periapsis_km: number | null;
      apoapsis_km: number | null;
      inclination_deg: number | null;
      period_min: number | null;
      lifespan_years: number | null;
      epoch: string | null;
      mean_motion: number | null;
      raan: number | null;
      arg_of_pericenter: number | null;
      mean_anomaly: number | null;
    };
  }>;
}

export interface Rocket {
  rocket_id: string;
  rocket_name: string;
  rocket_type: string;
  first_stage: RocketFirstStage;
  second_stage: RocketSecondStage;
  fairings: {
    reused: boolean | null;
    recovery_attempt: boolean | null;
    recovered: boolean | null;
    ship: string | null;
  } | null;
}

export interface LaunchSite {
  site_id: string;
  site_name: string;
  site_name_long: string;
}

export interface Timeline {
  webcast_liftoff?: number | null;
  [key: string]: number | null | undefined;
}

export interface Mission {
  flight_number: number;
  mission_name: string;
  mission_id: string[];
  upcoming: boolean;
  launch_year: string;
  launch_date_unix: number;
  launch_date_utc: string;
  launch_date_local: string;
  is_tentative: boolean;
  tentative_max_precision: string;
  tbd: boolean;
  launch_window: number | null;
  rocket: Rocket;
  ships: string[];
  telemetry: { flight_club: string | null };
  launch_site: LaunchSite;
  launch_success: boolean | null;
  launch_failure_details?: {
    time: number | null;
    altitude: number | null;
    reason: string | null;
  };
  links: MissionLinks;
  details: string | null;
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  timeline: Timeline | null;
}
