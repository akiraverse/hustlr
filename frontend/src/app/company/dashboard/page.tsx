"use client";

import { useState, useEffect, useMemo } from "react";
import DashboardCard from "@/components/company/dashboard/DashboardCard";
import ApplicationsOverTime from "@/components/company/dashboard/ApplicationOverTime";
import ApplicationStatus from "@/components/company/dashboard/ApplicationStatus";
import ApplicationsByPosition from "@/components/company/dashboard/ApplicationsByPosition";
import { Users, Briefcase, Eye, BarChart3 } from "lucide-react";
import { PositionApplied, PositionStatus } from "@/app/types";
import { Navbar } from "@/components/header/header";
import { getCookie } from "../../../../lib/client-cookies";
import { BASE_API_URL } from "../../../../global";
import { get } from "../../../../lib/api-bridge";



export default function DashboardPage() {
	const [positionApplied, setPositionApplied] = useState<PositionApplied[]>([])

	const fetchPositionApplied = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/position-applied`
			const res = await get(url, TOKEN)
			setPositionApplied(res.data.data)
		} catch (err) {
			console.log(err);
		}
	};

	const data = useMemo(() => {
		const generalData = {
			totalApplications: positionApplied.length,
			activePositions: 0,
			acceptanceRate: 0,
		};

		generalData.activePositions = new Set(
			positionApplied
				.filter(app => app.availablePosition?.submission_end_date <= Date() ) // or whatever field indicates active
				.map(app => app.available_position)
		).size;

		const acceptedCount = positionApplied.filter(app => app.status === PositionStatus.ACCEPTED).length;
		generalData.acceptanceRate = generalData.totalApplications > 0 
			? Math.round((acceptedCount / generalData.totalApplications) * 100) 
			: 0;

		return generalData;
	}, [positionApplied]);

	useEffect(() => {
		fetchPositionApplied()
	}, [])


	return (
		<main className="w-[90%] mx-auto bg-gray-50 min-h-screen">
			<Navbar/>
			<div className="relative top-[25vh]">
				<div className="py-5 px-12 bg-gradient-to-tr from-mediumBlue to-darkBlue rounded-xl relative flex flex-row justify-center items-center my-auto mb-[5vh]">
					<div className="mr-auto">
						<h2 className="text-2xl font-bold text-white">Dashboard 📊</h2>
						<p className="text-base text-gray-100">check the latest trend!</p>
					</div>
				</div>

				{/* Cards */}
				<div className="w-full flex flex-col sm:flex-row lg:flex-row gap-5 mb-6">
					<DashboardCard
						title="Total Applicants"
						value={data.totalApplications}
						icon={<Users className="text-blue-500" />}
					/>
					<DashboardCard
						title="Active Positions"
						value={data.activePositions}
						icon={<Briefcase className="text-purple-500" />}
					/>
					<DashboardCard
						title="Acceptance Rate"
						value={`${data.acceptanceRate}%`}
						icon={<BarChart3 className="text-orange-500" />}
					/>
				</div>

				{/* Graphs */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
					<ApplicationsOverTime selectedApplications={positionApplied}/>
					<ApplicationStatus selectedApplications={positionApplied}/>
				</div>

				{/* Bottom Chart */}
				<ApplicationsByPosition selectedApplications={positionApplied} />
			</div>
			
		</main>
	);
}
