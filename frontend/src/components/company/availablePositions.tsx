"use client";

import { ExternalLink, MapPin, Wallet, Briefcase, Clock } from "lucide-react";
import { BASE_API_URL } from "../../../global";
import { Button } from "../ui/button";

export type AvailablePosition = {
  id: number;
  position_name: string;
  filled: number;
  capacity: number;
  salary_min: number;
  salary_max: number;
  location: string;
  description: string;
  type: string; // e.g., "ONSITE_FULLTIME"
  skills: string[];
  submission_start_date: string;
  submission_end_date: string;
  company: {
    id: number;
    name: string;
    file?: string | null;
  };
  onViewDetails?: () => void
};

export default function AvailablePositionCard({
  id,
  position_name,
  filled,
  capacity,
  salary_min,
  salary_max,
  location,
  description,
  type,
  skills,
  submission_start_date,
  submission_end_date,
  company: {
    id: company_id,
    name: company_name,
    file
  },
  onViewDetails
}: AvailablePosition) {
  const remainingSlots = capacity - filled;

  return (
    <div className="w-full h-[60vh] bg-white flex flex-col gap-4 rounded-xl shadow-sm hover:shadow-md transition p-4">
      {/* Company Header */}

      {/* Job Info */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-darkBlue">
          {position_name}
        </h2>
        <span className="text-xs bg-blue-100 text-mediumBlue w-fit px-2 py-0.5 rounded-full">
          {type.replace(/_/g, " ")}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
        {description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Salary + Capacity Info */}
      <div className="flex justify-between items-center text-sm text-gray-700 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-1">
          <Wallet className="w-4 h-4 text-darkBlue" />
          <span>
            $ {salary_min.toLocaleString()} -{" "}
            $ {salary_max.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Briefcase className="w-4 h-4 text-darkBlue" />
          <span>
            {remainingSlots > 0
              ? `${remainingSlots} slot${remainingSlots > 1 ? "s" : ""} left`
              : "Full"}
          </span>
        </div>
      </div>

      {/* Deadline */}
      <div className="flex items-center gap-1 text-xs text-gray-500">
        <Clock className="w-3 h-3" />
        <span>
          Apply by{" "}
          {new Date(submission_end_date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      {/* Action */}
      <Button
        onClick={onViewDetails}
        className="w-full flex items-center justify-center gap-2 mt-2"
      >
        <ExternalLink className="w-4 h-4" />
        <span>View Details</span>
      </Button>
    </div>
  );
}
