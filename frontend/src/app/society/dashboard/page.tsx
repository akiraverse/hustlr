"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AvailablePosition } from "@/app/types";
import JobCard from "@/components/company/jobCard"
import { Navbar } from "@/components/header/header"
import { BASE_API_URL } from "../../../../global";
import { FormEvent } from "react";
import { get } from "../../../../lib/api-bridge";
import { User, BuildingIcon, MapPinIcon, SearchIcon, Link2 } from "lucide-react";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Intro from "@/components/intro/intro";
import { getCookie } from "cookies-next/client";
import Link from "next/link";

export default function Dashboard() {
	const [search, setSearch] = useState('');
	const [contract, setContract] = useState('');
	const [type, setType] = useState('');
	const [availablePositions, setAvailablePositions] = useState<AvailablePosition[]>([]);
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const getAvailablePositions = async (search: string, contract: string, type: string) => {
		try {
			setLoading(true);
			const params = new URLSearchParams();
		
			// Construct type_contract only when both type and contract exist
			if (type && contract) {
				params.append("searchType", `${type}_${contract}`.toUpperCase());
			}
		
			if (search) {
				params.append("searchJob", search);
			}
		
			const type_contract = `${type.toUpperCase()}_${contract.toUpperCase()}`
			console.log(type_contract)
			const TOKEN = getCookie("token")
			const url = `${BASE_API_URL}/available-position?${params}`;
			const data = await get(url, TOKEN);
		
			setAvailablePositions(data?.data?.data || []);
			console.log("✅ API Request:", data.data);
		} catch (error) {
			console.error("❌ Error fetching available positions:", error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		getAvailablePositions("", "", "");
	}, []);
		
	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		await getAvailablePositions(search, contract, type);
	};

	return (
		<main>
			<Navbar></Navbar>

			<Intro/>

			<div className="mt-[30vh]">
				
			</div>

			<div className="w-[90%] mt-[20vh] justify-center mx-auto">
			<div className="w-full flex flex-col items-center justify-center bg-gradient-to-tr from-mediumBlue to-darkBlue p-8 rounded-2xl border border-gray-100">
				<div className="w-full flex items-center gap-3 mb-6">
				<div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
					<MapPinIcon className="w-6 h-6 text-darkBlue" />
				</div>
				<div className="">
					<h2 className="text-2xl font-bold text-white">Find your dream jobs</h2>
					<p className="text-base text-gray-100">Discover opportunities that match your skills and aspirations</p>
				</div>
				</div>

				<form action="" onSubmit={handleSubmit} className="w-full">
				<div className="w-full flex flex-row items-center justify-center gap-x-2 mx-auto">
				<div className="w-[60%]">
				<label className="text-base font-extrabold text-gray-100 block mb-1">
					Search 🔍
				</label>
				<input type="text" 
					className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 shadow-sm font-bold"
					value={search}
					onChange={(e) => setSearch(e.target.value)}/>
				</div>

				<div className="w-[20%] h-full">
				<label className="text-base font-extrabold text-gray-100 block mb-1">
					Work Type 🍀
				</label>
				<select
					name="work-type"
					className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 shadow-sm font-bold"
					value={type}
					onChange={(e) => setType(e.target.value)}
				>
					<option value="">all</option>
					<option value="onsite">onsite</option>
					<option value="remote">remote</option>
					<option value="hybrid">hybrid</option>
				</select>
				</div>

				<div className="w-[20%] h-full">
				<label className="text-base font-extrabold text-gray-100 block mb-1">
					Work Contract 💼
				</label>
				<select
					name="work-contract"
					className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 shadow-sm font-bold"
					value={contract}
					onChange={(e) => setContract(e.target.value)}
				>
					<option value="">all</option>
					<option value="fulltime">full time</option>
					<option value="parttime">Part time</option>
					<option value="internship">Internship</option>
					<option value="freelance">Freelance</option>
				</select>
				</div>

				<div className="w-[10%] mt-auto justify-end">
				<Button variant="outline" className="bg-white hover:bg-lightBlue"
				>
					<SearchIcon className="text-darkBlue"></SearchIcon>
				</Button>
				</div>
				</div>
				</form>
			</div>
			</div>
			
			<div className="mt-[5vh]">
				{loading ? (
					<p className="text-center text-gray-500">Loading...</p>
				) : availablePositions.length > 0 ? (
					availablePositions.map((data, index) => (
						<div className="w-[90%] flex flex-row mx-auto mb-[2.5vh]" key={index}>
							<JobCard
								selectedAvailablePosition={data}
								redirect={`/society/dashboard/${data.id}/${data.position_name.toLowerCase().replace(/[\s/]+/g, '-')}`}
							/>
						</div>
					))
				) : (
					<p className="text-center text-gray-500 mt-10">No positions available.</p>
				)}
			</div>
		</main>
	)
}