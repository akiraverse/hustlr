"use client"

import { FormEvent, useEffect, useState } from "react"
import { InputComponent, InputGroupComponent } from "@/components/ui/input"
import { Gender, City } from "@/app/types";
import ProfilePictureInput from "@/components/ui/profile-picture-input";
import { Navbar } from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { BASE_API_URL } from "../../../../global";
import { put, get } from "../../../../lib/api-bridge";
import { getCookie } from "../../../../lib/client-cookies";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { User, Society } from "@/app/types";
import axios from "axios";

export default function ProfileEdit({selectedUser, selectedRegions}: {selectedUser: User, selectedRegions: City[]}) {
	const [regions, setRegions] = useState<City[]>(selectedRegions)
	const [user, setUser] = useState(() => ({
		id: selectedUser?.id || 0,
		name: selectedUser?.name || "",
		email: selectedUser?.email || "",
		password: "",
		society: {
			address: selectedUser?.society?.address || "",
			city_region: selectedUser?.society?.city_region || "",
			phone: selectedUser?.society?.phone || "",
			file: selectedUser?.society?.file || null as File | null,
			date_of_birth: selectedUser?.society?.date_of_birth || "2001-01-01T00:00:00Z",
			gender: selectedUser?.society?.gender || "female"
		}
	}));

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const url = `${BASE_API_URL}/user/${selectedUser.id}`
			const { name, email, password, society } = user;
			const { address, city_region, phone, file, date_of_birth, gender } = society;
			const payload = new FormData()
			payload.append("name", name)
			payload.append("email", email)
			payload.append("password", password)
			payload.append("role", "society")
			payload.append("address", address)
			payload.append("city_region", city_region)
			payload.append("phone", phone)
			payload.append("date_of_birth", date_of_birth)
			payload.append("gender", gender)
			if (file) payload.append("file", file)
			console.log(email, address)
			const TOKEN = getCookie("token") || ""
			const data = await put(url, payload, TOKEN)
			if (data.data) {
				console.log("✅ User created successfully:", data.data);
				toast.success("✅ User created successfully")
			} else {
				console.error("❌ User creation failed:", data.message);
				toast.error("❌ User creation failed")
			}
		} catch (error) {
			console.log(error)
		}
	}

	return (
		<main className="">
			<Navbar></Navbar>


			<Toaster className="" position="top-right" />
			<form action="" onSubmit={handleSubmit}>
				<div className="w-[60%] h-auto items-center justify-center mx-auto px-10 py-16 bg-white border border-gray-300 rounded-2xl mt-[10vh]">
					<div className="mb-[5vh] w-full text-center justify-center items-center mx-auto">
						<h3 className="text-slate-700 text-4xl font-extralight tracking-tight mb-[2vh]">Sign up as <span className="text-darkBlue font-black italic underline">user</span> 💼</h3>
						<h5 className="text-slate-700 text-sm text-center">already have an account? <a href={`/login`} className="hover:text-darkBlue font-bold underline">login</a></h5>
					</div>

					<div className="mb-[3vh] w-fit justify-center items-center mx-auto text-center">
						<ProfilePictureInput 
						value={`${BASE_API_URL}/files/${user?.society.file}`} acceptTypes={["image/png", "image/jpeg", "image/jpg"]} 
						id="foto" 
						label="Upload Picture (Max 2MB, JPG/JPEG/PNG)" 
						onChange={(f) => setUser({...user, 
							society: {
								...user.society, file: f
							}
						})} 
						required={false} 
						className="w-[20vh] h-[20vh] justify-center items-center mx-auto"/>
						<label htmlFor="" className="text-gray-800 font-medium">Profile Picture</label>
					</div>
					
					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Name</label>
						<InputGroupComponent placeholder="e.g. Aqilah" value={user.name} onChange={(val) => setUser({...user, name: val})} type="text" id="name"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Email</label>
						<InputGroupComponent placeholder="e.g. aqilah@tech.com" value={user?.email as string} onChange={(val) => setUser({...user, email: val})} type="email" id="email"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Password</label>
						<InputGroupComponent placeholder="e.g. ***********" value={user.password} onChange={(val) => setUser({ ...user, password: val})} type="text" id="password"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Regions</label>
						<select
							name="regions"
							className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
								focus:outline-none focus:ring-2 focus:ring-mediumBlue 
								bg-white border border-gray-200 font-medium"
							value={user.society.city_region}
							onChange={(val) => setUser({...user, 
								society: {
									...user.society, city_region: val.target.value 
								}
							})} 
							id="regions"
						>
							<option value=""></option>
							{
								regions.map((data, index) => (
									<option key={data.id} value={`${data.type} ${data.regency}`}>{data.type} {data.regency}</option>
								))
							}
						</select>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Address</label>
						<InputGroupComponent placeholder="e.g. Address 123" value={user?.society.address} 
						onChange={(val) => setUser({...user, 
							society: {
								...user.society, address: val
							}
						})} 
						type="text" id="address"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Phone</label>
						<InputGroupComponent placeholder="e.g. 081**********" value={user?.society.phone} 
						onChange={(val) => setUser({...user, 
							society: {
								...user.society, phone: val
							}
						})} 
						type="text" id="phone"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Date of Birth</label>
						<InputGroupComponent placeholder="e.g. 01/01/2001" 
						value={
							user?.society.date_of_birth
							? new Date(user?.society.date_of_birth).toISOString().split("T")[0]
							: ""
						}
						onChange={(val) => setUser({...user, 
							society: {
								...user.society, date_of_birth: val
							}
						})} 
						type="date" id="dateOfBirth"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Gender</label>
						<select
							name="gender"
							className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
							focus:outline-none focus:ring-2 focus:ring-mediumBlue 
							bg-white border border-gray-200 font-medium"
							value={user?.society.gender}
							onChange={(val) => setUser({...user, 
								society: {
									...user.society, gender: val.target.value as Gender
								}
							})} 
							id="gender"
						>
							<option value={Gender.female}>Female</option>
							<option value={Gender.male}>Male</option>
						</select>
					</div>

					<Button className="w-full py-5 font-bold">Edit Profile</Button>
				</div>
			</form>
		</main>
	)
}