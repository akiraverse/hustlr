"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { AvailablePosition, PositionApplied } from "@/app/types";
import { PositionStatus } from "@/app/types";
import { BASE_API_URL } from "../../../global";
import { Button } from "../ui/button";



export default function PositionAppliedCard({ application }: {application: PositionApplied}) {
	const formattedDate = format(new Date(application.apply_date), "MMMM d, yyyy");

	return (
	<Card className="w-[60vh] flex flex-col border-0">
		<CardHeader className="flex flex-col text-left items-center justify-start mr-auto">
		<div className="flex flex-row items-center gap-5">
			<div className="rounded-xl">
				<img src={`${BASE_API_URL}/files/${application?.availablePosition?.company?.file}`} alt="" className="w-[8vh] h-[8vh] object-cover rounded-full"/>
			</div>
			<div>
				<h3 className="text-base font-normal">{application?.availablePosition?.company?.user?.name}</h3>
			</div>
		</div>
		<div className="flex mr-auto items-center gap-2">
			<Briefcase className="w-5 h-5 text-blue-600" />
			<CardTitle className="text-lg font-semibold">{application.availablePosition.position_name}</CardTitle>
		</div>
		</CardHeader>

		<CardContent className="flex flex-col mr-auto text-gray-700 text-sm gap-2">
		<div className="flex items-cente gap-2">
			<MapPin className="w-4 h-4 text-gray-500" />
			<span>{application.availablePosition.location}</span>
		</div>

		<div className="flex items-center gap-2">
			<Clock className="w-4 h-4 text-gray-500" />
			<span>{application.availablePosition.type.replaceAll("_", " ")}</span>
		</div>

		<div className="flex items-center gap-2">
			<Calendar className="w-4 h-4 text-gray-500" />
			<span>Applied on {formattedDate}</span>
		</div>

		<div className="mt-2">
			<p className="text-gray-600 text-sm">
			<strong>Salary:</strong> $ {application.availablePosition.salary_min.toLocaleString()} – $ {application.availablePosition.salary_max.toLocaleString()}
			</p>
		</div>
		</CardContent>

		<CardFooter>
			<label className="italic mr-2">Status: {' '}</label>
			<Badge
				className={`text-sm px-3 py-1 rounded-full mr-auto ${
				application.status === PositionStatus.ACCEPTED
				? "bg-green-100 text-green-700"
				: application.status === PositionStatus.NOT_ACCEPTED
				? "bg-red-100 text-red-700"
				: "bg-yellow-100 text-yellow-700"
				}`}
			>
				{application.status}
			</Badge>
		</CardFooter>
	</Card>
  );
}
