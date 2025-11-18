"use client";

import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload } from "lucide-react";
import React from "react";
import { BASE_API_URL } from "../../../../../../global";
import { getCookie } from "cookies-next/client";
import { get, post } from "../../../../../../lib/api-bridge";
import { AvailablePosition, JobStatus } from "@/app/types";
import { Navbar } from "@/components/header/header";
import { MapPin, Building2, DollarSign, Clock } from "lucide-react";
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"

interface Company {
  id: number;
  name: string;
  logo?: string;
  website?: string;
}


export default function JobDetailPage({ params }: { params: Promise<{ id: string; slug: string }> }) {
	const [cv, setCv] = useState<File | null>(null);
	const [coverLetter, setCoverLetter] = useState<File | null>(null);
	const [loading, setLoading] = useState(false);
	const { id, slug } = React.use(params);
	const [availablePosition, setAvailablePosition] = useState<AvailablePosition>();
	const [submitted, setSubmitted] = useState(false)
	const [jobStatus, setJobStatus] = useState(``)
	const [jobMessage, setJobMessage] = useState(``)

	const getAvailablePosition = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/available-position/${id}`
			const {data} = await get(url, TOKEN)
			setAvailablePosition(data.data)
			setJobStatus(data.jobStatus as JobStatus)
			setJobMessage(data.message)
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		getAvailablePosition()
	}, [])

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/position-applied`
			const { data } = await post(url, JSON.stringify({ available_position: id }), TOKEN)
			if (data.data) {
				console.log(`✅ ${data.message}`)
				toast.success(`✅ ${data.message}`)
			} else {
				console.log(`❌ ${data.message}`)
				toast.error(`❌ ${data.message}`)
			}
			setTimeout(() => {
				window.location.reload()
			}, 2000)
		} catch (error) {
			console.log(error)
		}
	}

	const getPositionApplied = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/position-applied?queryJobId=${id}`
			console.log(url)
			const { data } = await get(url, TOKEN)
			console.log("data here:", data.data)
			if (data.data.length > 0) {
				setSubmitted(true)
				console.log("you have applied for this position")
			} else {
				setSubmitted(false)
			}
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		getPositionApplied()
	},[])


	return (
		<main>
			<Toaster position="top-right"/>
			<Navbar/>
			<div className="flex flex-col lg:flex-row gap-6 p-6 w-[90%] mx-auto relative top-[25vh]">
				{/* LEFT SIDE — JOB DETAILS */}
				<div className="flex-1 space-y-6">
				<div className="">
					<h1 className="text-3xl font-bold mb-2">{availablePosition?.position_name}</h1>
					<p className="text-lg text-gray-700">
					{availablePosition?.company?.user?.name} 
					</p>
					<div className="text-lg flex flex-row items-center my-auto gap-x-2">
						<MapPin className="text-gray-600"/>
						<p className="text-gray-600">
							{availablePosition?.location}
						</p>
					</div>
					<div className="text-base flex flex-row items-center my-auto gap-x-2">
						<p className="text-gray-500">
						{availablePosition?.type.replace("_", " ").toLocaleLowerCase()}
						</p>
					</div>
					
				</div>

				<Card className="border-slate-800">
					<CardContent className="p-8">
					<div className="mb-4">
					<h2 className="text-lg font-semibold mb-2">Job Description</h2>
					<p className="text-gray-700 whitespace-pre-line">{availablePosition?.description}</p>
					</div>

					<div className="mb-4">
					<h2 className="text-lg font-semibold mb-2">Company Rules</h2>
					<p className="text-gray-700 whitespace-pre-line">{availablePosition?.rules}</p>
					</div>

					<div className="mb-4">
					<h2 className="text-lg font-semibold mb-2">Skills Required</h2>
					<div className="flex flex-wrap gap-2">
						{availablePosition?.skills.map((skill, index) => (
						<span
							key={index}
							className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
						>
							{skill}
						</span>
						))}
					</div>
					</div>

					<div className="flex items-center justify-between mt-6">
					<div>
						<p className="text-sm text-gray-600">Salary Range</p>
						<p className="font-semibold">
						${availablePosition?.salary_min.toLocaleString()} – ${availablePosition?.salary_max.toLocaleString()}
						</p>
					</div>
					</div>
					</CardContent>
				</Card>
				</div>

				{/* RIGHT SIDE — FIXED APPLY BOX */}
				<div className="w-1/3">
				<div className="fixed top-[25vh]">
					<Card className="shadow-lg ">
					<CardContent className="p-6 space-y-4">
					<h2 className="text-xl font-semibold mb-2">Apply for this Job</h2>

					{/* CV Upload */}
					{/* <div>
						<label className="block text-sm font-medium mb-1">Upload CV *</label>
						<div className="flex items-center gap-2">
						<input
							type="file"
							accept=".pdf,.doc,.docx"
							onChange={(e) => setCv(e.target.files?.[0] || null)}
							className="text-sm"
						/>
						<Upload className="w-4 h-4 text-gray-500" />
						</div>
						{cv && <p className="text-xs text-green-600 mt-1">{cv.name}</p>}
					</div> */}

					{/* Cover Letter Upload */}
					{/* <div>
						<label className="block text-sm font-medium mb-1">Upload Cover Letter (optional)</label>
						<div className="flex items-center gap-2">
						<input
							type="file"
							accept=".pdf,.doc,.docx"
							onChange={(e) => setCoverLetter(e.target.files?.[0] || null)}
							className="text-sm"
						/>
						<Upload className="w-4 h-4 text-gray-500" />
						</div>
						{coverLetter && (
						<p className="text-xs text-green-600 mt-1">{coverLetter.name}</p>
						)}
					</div> */}

					<div>
						<p className="text-sm text-gray-600">Applicants</p>
						<p className="font-semibold">
						{availablePosition?.filled}/{availablePosition?.capacity} filled
						</p>
					</div>

					<div>
						<p className="text-sm text-gray-600">Start</p>
						<p className="font-normal italic">
						{availablePosition?.submission_start_date
							? new Date(availablePosition.submission_start_date.split("T")[0]).toLocaleDateString("en-US", {
								year: "numeric",
								month: "long",
								day: "numeric",
							})
						: "—"}
						</p>
					</div>
					<div>
						<p className="text-sm text-gray-600">Deadline</p>
						<p className="font-normal italic">
						{availablePosition?.submission_end_date
							? new Date(availablePosition.submission_end_date.split("T")[0]).toLocaleDateString("en-US", {
								year: "numeric",
								month: "long",
								day: "numeric",
							})
						: "—"}
						</p>
					</div>

					


					{
						submitted === true ? (
							<div>
								<Button
									className="w-full mt-4"
									variant="ghost"
								>
									<span className="italic">Submitted</span>
								</Button>
							</div>
						): jobStatus == JobStatus.closed ? (
							<div>
								<Button
									className="w-full mt-4"
									variant="ghost"
								>
									<span className="italic">Closed</span>
								</Button>
							</div>
						): jobStatus == JobStatus.last_day ? (
							<form action="" onSubmit={handleSubmit}>
								<Button
									className="w-full mt-4"
								>
									<span className="">Last Day of Submission!</span>
								</Button>
								<div className="text-sm text-center text-red-500 font-bold mt-[2vh]">
									{jobMessage.split("left ")[0]} left
								</div>
							</form>
						): jobStatus == JobStatus.upcoming ? (
							<div>
								<Button
									className="w-full mt-4"
									variant="secondary"
								>
									<span className="italic">Upcoming</span>
								</Button>
							</div>
						): (

							<form action="" onSubmit={handleSubmit}>
								<Button
									className="w-full mt-4"
									onSubmit={handleSubmit}
								>
									Submit Application
								</Button>
							</form>
						)
					}
					
					</CardContent>
					</Card>
				</div>
				</div>
			</div>
		</main>
	
	);
}


