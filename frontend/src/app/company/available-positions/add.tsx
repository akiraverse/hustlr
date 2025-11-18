"use client"

import { useState, useEffect, FormEvent } from "react"
import { InputGroupComponent, TextGroupComponent, TagsInputComponent } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Type, AvailablePosition, Company } from "@/app/types"
import { getCookie } from "../../../../lib/client-cookies"
import { BASE_API_URL } from "../../../../global"
import { post } from "../../../../lib/api-bridge"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"


export default function AddAvailablePositions() {
	const [position, setPosition] = useState<AvailablePosition>({
		id: 0,
		position_name: ``,
		filled: 0,
		capacity: 0,
		salary_min: 0,
		salary_max: 0,
		location: ``,
		description: ``,
		rules: ``,
		type: Type.ONSITE_FULLTIME,
		skills: [],
		submission_start_date: ``,
		submission_end_date: ``,
		company_id: 0,
		positionApplied: []
	});

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const { 
				position_name, 
				capacity, 
				salary_min, 
				salary_max, 
				location, 
				description, 
				rules, 
				type, 
				skills, 
				submission_start_date, 
				submission_end_date } = position
			const TOKEN = getCookie("token") || "";
			const url = `${BASE_API_URL}/available-position`;
			const payload = {
				position_name,
				capacity,
				salary_min,
				salary_max,
				location,
				description,
				rules, 
				type, 
				skills,
				submission_start_date,
				submission_end_date
			};
			const data = await post(url, JSON.stringify(payload), TOKEN)
			if (data.data) {
				console.log("success")
				toast.success("Position added successfully ✅");
				setTimeout(() => window.location.reload(), 2000);
			} else {
				console.log("something wrong")
				toast.warning("Connot add position ❌");
			}
		} catch (error) {
			console.log("error: ", error)
		}
	}

	return (
		<form className="p-16" onSubmit={handleSubmit}>
			<Toaster position="top-right"/>

			<div>
				<h3 className="text-slate-700 text-4xl text-center font-extralight tracking-tight mb-[2vh]">
					Add New{" "}
					<span className="text-darkBlue font-black italic underline">
						Job Position
					</span>{" "}
					💼
				</h3>
			</div>

			<div>
				<label className="text-gray-800 font-medium">Position Name</label>
				<InputGroupComponent placeholder="e.g. Graphic Designer" 
				value={position.position_name} 
				onChange={(val) => setPosition({...position, position_name: val})} 
				type="text" id="title"
				required={true}/>
				
			</div>

			<div>
				<label className="text-gray-800 font-medium">Capacity</label>
				<InputGroupComponent placeholder="e.g. 5" 
				value={String(position.capacity)} 
				onChange={(val) => setPosition({...position, capacity: Number(val)})} 
				type="number" id="capacity"
				required={true}/>
			</div>

			<div className="w-full flex flex-row gap-x-2">
				<div className="w-full">
					<label className="text-gray-800 font-medium">Min. Salary</label>
					<InputGroupComponent placeholder="e.g. 5" 
					value={String(position.salary_min)} 
					onChange={(val) => setPosition({...position, salary_min: Number(val)})} 
					type="number" id="salary_min"
					required={true}/>
				</div>
				<div className="w-full">
					<label className="text-gray-800 font-medium">Max. Salary</label>
					<InputGroupComponent placeholder="e.g. 5" 
					value={String(position.salary_max)} 
					onChange={(val) => setPosition({...position, salary_max: Number(val)})} 
					type="number" id="salary_max"
					required={true}/>
				</div>
			</div>

			{/* --- Type --- */}
			<div>
				<label className="text-gray-800 font-medium">Type</label>
				<select
					name="type"
					className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 font-medium"
					value={position.type}
					onChange={(val) =>
						setPosition({
							...position,
							type: val.target.value as Type,
						})
					}
					id="type"
					required={true}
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
					value={position.location}
					onChange={(val) =>
						setPosition({ ...position, location: val })
					}
					type="text"
					id="location"
					required={true}
				/>
			</div>

			{/* --- Description --- */}
			<div>
				<label className="text-gray-800 font-medium">Description</label>
				<TextGroupComponent
					placeholder="Describe the job position, requirements, etc."
					value={position.description}
					onChange={(val) =>
						setPosition({ ...position, description: val })
					}
					type="text"
					id="description"
					required={true}
				/>
			</div>

			{/* --- Rules --- */}
			<div>
				<label className="text-gray-800 font-medium">Rules</label>
				<TextGroupComponent
					placeholder="e.g. Must have a Bachelor's degree in Computer Science..."
					value={position.rules}
					onChange={(val) =>
						setPosition({ ...position, rules: val })
					}
					type="text"
					id="rules"
					required={false}
				/>
			</div>

			{/* --- Skills --- */}
			<div>
				<label className="text-gray-800 font-medium">Skills</label>
				<TagsInputComponent
					placeholder="e.g. React, Typescript, Node.js"
					values={position.skills}
					onChange={(val) =>
						setPosition({ ...position, skills: val })
					}
					required={true}
				/>
			</div>

			<div className="mb-[3vh]">
				<label htmlFor="" className="text-gray-800 font-medium">Start</label>
				<InputGroupComponent placeholder="e.g. 01/01/2001" 
				value={position.submission_start_date} 
				onChange={(val) => setPosition({ ...position, submission_start_date: val})} 
				type="date" id="submission_start_date"
				required={true}/>
			</div>

			<div className="mb-[3vh]">
				<label htmlFor="" className="text-gray-800 font-medium">End</label>
				<InputGroupComponent placeholder="e.g. 01/01/2001" 
				value={position.submission_end_date} 
				onChange={(val) => setPosition({ ...position, submission_end_date: val})} 
				type="date" id="submission_end_date"
				required={true}/>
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
	)
}