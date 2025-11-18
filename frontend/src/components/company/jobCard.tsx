"use client";
import { Briefcase, MapPin, Clock, DollarSign, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { BASE_API_URL } from "../../../global";
import Link from "next/link";
import { AvailablePosition } from "@/app/types";

export default function JobCard({ selectedAvailablePosition, redirect }: { selectedAvailablePosition: AvailablePosition, redirect: string }) {
  return (
    <div className="w-full bg-white border border-gray-300 rounded-2xl p-6 shadow-sm flex flex-col gap-3">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-5">
          <div className="rounded-xl">
            <img src={`${BASE_API_URL}/files/${selectedAvailablePosition?.company?.file}`} alt="" className="w-[10vh] h-[10vh] object-cover rounded-full"/>
          </div>
          <div>
            <h3 className="text-lg font-semibold">{selectedAvailablePosition?.position_name}</h3>
            <p className="text-gray-600 text-sm">{selectedAvailablePosition?.company?.user?.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 5v14l7-7 7 7V5H5z" />
            </svg>
          </button>
          <Link href={redirect}>
            <Button className="bg-darkBlue hover:bg-extraDarkBlue text-white px-4 py-2 text-sm font-medium rounded-lg">
              Apply Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Job details */}
      <div className="flex flex-wrap gap-5 text-gray-500 text-sm">
        <div className="flex items-center gap-1">
          <MapPin size={16} /> {selectedAvailablePosition?.location}
        </div>
        <div className="flex items-center gap-1">
          <Building2 size={16} /> {selectedAvailablePosition?.type?.toLowerCase().replace("_", " ")}
        </div>
        <div className="flex items-center gap-1">
          <DollarSign size={16} /> {selectedAvailablePosition?.salary_min} - {selectedAvailablePosition?.salary_max}
        </div>
        <div className="flex items-center gap-1">
          <Clock size={16} /> {selectedAvailablePosition?.submission_start_date.split("T")[0]} - {selectedAvailablePosition?.submission_end_date.split("T")[0]}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 truncate max-w-[90%] text-sm leading-relaxed">{selectedAvailablePosition?.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {selectedAvailablePosition?.skills.map((tag, i) => (
          <span
            key={i}
            className="bg-blue-50 text-darkBlue text-xs font-medium px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
