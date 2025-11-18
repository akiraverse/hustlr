export enum Role {
  society = "society",
  company = "company",
  admin = "admin",
}

export enum Gender {
  female = "female",
  male = "male",
}

export enum PositionStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  NOT_ACCEPTED = "NOT_ACCEPTED",
}

export enum Type {
  ONSITE_FULLTIME = "ONSITE_FULLTIME",
  ONSITE_PARTTIME = "ONSITE_PARTTIME",
  ONSITE_INTERNSHIP = "ONSITE_INTERNSHIP",
  ONSITE_FREELANCE = "ONSITE_FREELANCE",

  REMOTE_FULLTIME = "REMOTE_FULLTIME",
  REMOTE_PARTTIME = "REMOTE_PARTTIME",
  REMOTE_INTERNSHIP = "REMOTE_INTERNSHIP",
  REMOTE_FREELANCE = "REMOTE_FREELANCE",

  HYBRID_FULLTIME = "HYBRID_FULLTIME",
  HYBRID_PARTTIME = "HYBRID_PARTTIME",
  HYBRID_INTERNSHIP = "HYBRID_INTERNSHIP",
  HYBRID_FREELANCE = "HYBRID_FREELANCE",
}

export enum Category {
  WEBSITE = "WEBSITE",
  GRAPHIC_DESIGN = "GRAPHIC_DESIGN",
  APPLICATION = "APPLICATION",
  AI = "AI",
  SOFTWARE = "SOFTWARE",
  RESEARCH = "RESEARCH",
  CASE_STUDY = "CASE_STUDY",
  PHOTOGRAPHY = "PHOTOGRAPHY",
  ANIMATION = "ANIMATION",
  VIDEOGRAPHY = "VIDEOGRAPHY",
  ILLUSTRATION = "ILLUSTRATION",
  GAME = "GAME",
  FINANCE = "FINANCE",
  BUSINESS_PLAN = "BUSINESS_PLAN",
  OTHERS = "OTHERS",
}

export enum JobStatus {
  last_day = "last_day",
  upcoming = "upcoming",
  closed = "closed",
  open = "open"
}

// ---------------------
// MODELS
// ---------------------

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  company?: Company | null;
  society?: Society | null;
}

export interface Company {
  id: number;
  address: string;
  city_region: string;
  phone: string;
  file: string | File;
  description: string;
  user_id: number;
  user?: User;
  availablePosition: AvailablePosition[];
}

export interface AvailablePosition {
  id: number;
  position_name: string;
  filled: number;
  capacity: number;
  salary_min: number;
  salary_max: number;
  location: string;
  description: string;
  rules: string;
  type: Type;
  skills: string[];
  submission_start_date: string; // ISO datetime string
  submission_end_date: string;   // ISO datetime string
  company_id: number;
  company?: Company;
  positionApplied: PositionApplied[];
}

export interface Society {
  id: number;
  address: string;
  city_region: string;
  phone: string;
  file: string;
  date_of_birth: string; // ISO datetime string
  gender: string;
  user_id: number;
  user: User;
  portofolio: Portofolio[];
  positionApplied: PositionApplied[];
}

export interface Portofolio {
  id: number;
  icon?: React.ReactNode;
	title: string;
	category?: string;
  skills: string[];
  description: string;
  file: string;
  society_id?: number;
	link?: string;
	onOpenDelete?: () => void;
}

export interface PositionApplied {
  id: number;
  available_position: number;
  society_id: number;
  company_id: number;
  apply_date: string; // ISO datetime string
  status: PositionStatus;
  availablePosition: AvailablePosition;
  society: Society;
}

export interface City {
  id: number;
  regency: string;
  type: string;
}
