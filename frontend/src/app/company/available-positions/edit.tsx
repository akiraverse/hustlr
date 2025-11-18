"use client"

import { FormEvent, useState } from "react"
import { BASE_API_URL } from "../../../../global"

import { Button } from "@/components/ui/button"
import { getCookie } from "../../../../lib/client-cookies"
import { put } from "../../../../lib/api-bridge"
import { PositionStatus } from "@/app/types"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { AvailablePosition } from "@/app/types"
import { InputGroupComponent, TextGroupComponent, TagsInputComponent } from "@/components/ui/input"
import { Type } from "@/app/types"
import axios from "axios"

export default function EditAvailablePositions({ selectedAvailablePosition }: {selectedAvailablePosition: AvailablePosition}) {
	const [selectedPosition, setSelectedPosition] = useState<AvailablePosition>({
		id: selectedAvailablePosition?.id || 0,
		position_name: selectedAvailablePosition?.position_name || "",
		filled: selectedAvailablePosition?.filled || 0,
		capacity: selectedAvailablePosition?.capacity || 0,
		salary_min: selectedAvailablePosition?.salary_min || 0,
		salary_max: selectedAvailablePosition?.salary_max || 0,
		location: selectedAvailablePosition?.location || "",
		description: selectedAvailablePosition?.description || "",
		rules: selectedAvailablePosition?.rules || "",
		type: selectedAvailablePosition?.type || "ONSITE_FULLTIME",
		skills: selectedAvailablePosition?.skills || [],
		submission_start_date: selectedAvailablePosition?.submission_start_date || new Date().toISOString(),
		submission_end_date: selectedAvailablePosition?.submission_end_date || new Date().toISOString(),
		company_id: selectedAvailablePosition?.company_id || 0,
		company: selectedAvailablePosition.company,
		positionApplied: []
	});

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault();
			const TOKEN = getCookie("token") || "";
			const url = `${BASE_API_URL}/available-position/${selectedPosition.id}`;
			const { position_name, location, description, rules, type, skills } = selectedPosition
			const payload = {
				position_name,
				location,
				description,
				rules,
				type,
				skills,
			};
			const data = await put(url, JSON.stringify(payload), TOKEN)
			
			if (data.data) {
				toast.success("Position updated successfully ✅");
				setTimeout(() => window.location.reload(), 2000);
			} else {
				console.log("something wrong")
				toast.warning("Position cannot be updated ❌");
			}
		} catch (err) {
			console.error(err);
			toast.error("Failed to update position ❌");
		}
	};

	return (
		<form
			className="flex flex-col gap-3 p-16 w-full max-w-2xl mx-auto"
			onSubmit={handleSubmit}
		>
			<Toaster position="top-right"/>
			{/* --- Title --- */}
			<div>
				<h3 className="text-slate-700 text-4xl text-center font-extralight tracking-tight mb-[2vh]">
					Edit your{" "}
					<span className="text-darkBlue font-black italic underline">
						Available Position
					</span>{" "}
					💼
				</h3>
			</div>

			{/* --- Position Name --- */}
			<div>
				<label className="text-gray-800 font-medium">Position Name</label>
				<InputGroupComponent placeholder="e.g. Diabetes AI Detector" 
				value={selectedPosition.position_name} 
				onChange={(val) => setSelectedPosition({...selectedPosition, position_name: val})} 
				type="text" id="title"/>
				{selectedPosition.position_name}
			</div>

			{/* --- Type --- */}
			<div>
				<label className="text-gray-800 font-medium">Type</label>
				<select
					name="type"
					className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 font-medium"
					value={selectedPosition.type}
					onChange={(val) =>
						setSelectedPosition({
							...selectedPosition,
							type: val.target.value as Type,
						})
					}
					id="type"
				>
					<option value={Type.ONSITE_FULLTIME}>Onsite Full-time</option>
					<option value={Type.HYBRID_FULLTIME}>Hybrid Full-time</option>
					<option value={Type.REMOTE_FULLTIME}>Remote Full-time</option>
					<option value={Type.ONSITE_PARTTIME}>Onsite Part-time</option>
					<option value={Type.HYBRID_PARTTIME}>Hybrid Part-time</option>
					<option value={Type.REMOTE_PARTTIME}>Remote Part-time</option>
					<option value={Type.ONSITE_FREELANCE}>Onsite Freelance</option>
					<option value={Type.HYBRID_FREELANCE}>Hybrid Freelance</option>
					<option value={Type.REMOTE_FREELANCE}>Remote Freelance</option>
					<option value={Type.ONSITE_INTERNSHIP}>Onsite Internship</option>
					<option value={Type.HYBRID_INTERNSHIP}>Hybrid Internship</option>
					<option value={Type.REMOTE_INTERNSHIP}>Remote Internship</option>

					
				</select>
			</div>

			{/* --- Location --- */}
			<div>
				<label className="text-gray-800 font-medium">Location</label>
				<InputGroupComponent
					placeholder="e.g. Jakarta, Indonesia"
					value={selectedPosition.location}
					onChange={(val) =>
						setSelectedPosition({ ...selectedPosition, location: val })
					}
					type="text"
					id="location"
				/>
			</div>

			{/* --- Description --- */}
			<div>
				<label className="text-gray-800 font-medium">Description</label>
				<TextGroupComponent
					placeholder="Describe the job position, requirements, etc."
					value={selectedPosition.description}
					onChange={(val) =>
						setSelectedPosition({ ...selectedPosition, description: val })
					}
					type="text"
					id="description"
				/>
			</div>

			{/* --- Rules --- */}
			<div>
				<label className="text-gray-800 font-medium">Rules</label>
				<TextGroupComponent
					placeholder="e.g. Must have a Bachelor's degree in Computer Science..."
					value={selectedPosition.rules}
					onChange={(val) =>
						setSelectedPosition({ ...selectedPosition, rules: val })
					}
					type="text"
					id="rules"
				/>
			</div>

			{/* --- Skills --- */}
			<div>
				<label className="text-gray-800 font-medium">Skills</label>
				<TagsInputComponent
					placeholder="e.g. React, Typescript, Node.js"
					values={selectedPosition.skills}
					onChange={(val) =>
						setSelectedPosition({ ...selectedPosition, skills: val })
					}
				/>
			</div>


			{/* --- Buttons --- */}
			<div className="w-full gap-x-1 flex flex-row justify-center items-center mt-4">
				<Button className="w-1/2 m-2" type="submit" variant="default">
					Save
				</Button>
				<Button
					className="w-1/2 m-2"
					variant="destructive"
					onClick={() => window.location.reload()}
				>
					Cancel
				</Button>
			</div>
		</form>
	);
}
