"use client"

import { FormEvent, useEffect, useState } from "react"
import { InputComponent, InputGroupComponent } from "@/components/ui/input"
import { City } from "@/app/types";
import ProfilePictureInput from "@/components/ui/profile-picture-input";
import { Navbar } from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { BASE_API_URL } from "../../../../global";
import { put, get } from "../../../../lib/api-bridge";
import { getCookie } from "../../../../lib/client-cookies";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { User, Company } from "@/app/types";

export default function CompanyProfileEdit({selectedUser, selectedRegions}: {selectedUser: User, selectedRegions: City[]}) {
	const [regions, setRegions] = useState<City[]>(selectedRegions)
	const [user, setUser] = useState(() => ({
		id: selectedUser?.id || 0,
		name: selectedUser?.name || "",
		email: selectedUser?.email || "",
		password: "",
		company: {
			address: selectedUser?.company?.address || "",
			city_region: selectedUser?.company?.city_region || "",
			phone: selectedUser?.company?.phone || "",
			file: selectedUser?.company?.file || null as File | null,
			description: selectedUser?.company?.description || ""
		}
	}));

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const url = `${BASE_API_URL}/user/${selectedUser.id}`
			const { name, email, password, company } = user;
			const { address, city_region, phone, file, description } = company;
			const payload = new FormData()
			payload.append("name", name)
			payload.append("email", email)
			payload.append("password", password)
			payload.append("role", "company")
			payload.append("address", address)
			payload.append("city_region", city_region)
			payload.append("phone", phone)
			payload.append("description", description)
			if (file) payload.append("file", file)

			console.log("DARARARA", city_region, name)
			
			const TOKEN = getCookie("token") || ""
			const data = await put(url, payload, TOKEN)

			console.log(data.data)

			if (data.data) {
				console.log("✅ Company profile updated successfully:", data.data);
				toast.success("✅ Company profile updated successfully")
			} else {
				console.error("❌ Company profile update failed:", data.message);
				toast.error("❌ Company profile update failed")
			}
		} catch (error) {
			console.log(error)
			toast.error("❌ An error occurred")
		}
	}

	return (
		<main className="">
			<Navbar></Navbar>

			<Toaster className="" position="top-right" />
			<form action="" onSubmit={handleSubmit}>
				<div className="w-[60%] h-auto items-center justify-center mx-auto px-10 py-16 bg-white border border-gray-300 rounded-2xl mt-[10vh]">
					<div className="mb-[5vh] w-full text-center justify-center items-center mx-auto">
						<h3 className="text-slate-700 text-4xl font-extralight tracking-tight mb-[2vh]">Edit <span className="text-darkBlue font-black italic underline">Company</span> Profile 🏢</h3>
					</div>

					<div className="mb-[3vh] w-fit justify-center items-center mx-auto text-center">
						<ProfilePictureInput 
						value={`${BASE_API_URL}/files/${user?.company.file}`} 
						acceptTypes={["image/png", "image/jpeg", "image/jpg"]} 
						id="foto" 
						label="Upload Company Logo (Max 2MB, JPG/JPEG/PNG)" 
						onChange={(f) => setUser({...user, 
							company: {
								...user.company, file: f
							}
						})} 
						required={false} 
						className="w-[20vh] h-[20vh] justify-center items-center mx-auto"/>
						<label htmlFor="" className="text-gray-800 font-medium">Company Logo</label>
					</div>
					
					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Company Name</label>
						<InputGroupComponent placeholder="e.g. Tech Solutions Inc." value={user.name} onChange={(val) => setUser({...user, name: val})} type="text" id="name"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Email</label>
						<InputGroupComponent placeholder="e.g. contact@company.com" value={user?.email as string} onChange={(val) => setUser({...user, email: val})} type="email" id="email"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Password</label>
						<InputGroupComponent placeholder="Leave blank to keep current password" value={user.password} onChange={(val) => setUser({ ...user, password: val})} type="password" id="password"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Regions</label>
						<select
							name="regions"
							className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
								focus:outline-none focus:ring-2 focus:ring-mediumBlue 
								bg-white border border-gray-200 font-medium"
							value={user.company.city_region}
							onChange={(val) => setUser({...user, 
								company: {
									...user.company, city_region: val.target.value 
								}
							})} 
							id="regions"
						>
							<option value="">Select Region</option>
							{
								regions.map((data, index) => (
									<option key={data.id} value={`${data.type} ${data.regency}`}>{data.type} {data.regency}</option>
								))
							}
						</select>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Address</label>
						<InputGroupComponent placeholder="e.g. 123 Business Street" value={user?.company.address} 
						onChange={(val) => setUser({...user, 
							company: {
								...user.company, address: val
							}
						})} 
						type="text" id="address"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Phone</label>
						<InputGroupComponent placeholder="e.g. 021**********" value={user?.company.phone} 
						onChange={(val) => setUser({...user, 
							company: {
								...user.company, phone: val
							}
						})} 
						type="text" id="phone"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Company Description</label>
						<textarea
							name="description"
							className="w-full px-4 py-3 rounded-lg text-black placeholder-slate-500 
								focus:outline-none focus:ring-2 focus:ring-mediumBlue 
								bg-white border border-gray-200 font-medium min-h-[15vh]"
							placeholder="e.g. We are a leading technology company..."
							value={user?.company.description}
							onChange={(e) => setUser({...user, 
								company: {
									...user.company, description: e.target.value
								}
							})} 
							id="description"
						/>
					</div>

					<Button className="w-full py-5 font-bold">Update Company Profile</Button>
				</div>
			</form>
		</main>
	)
}