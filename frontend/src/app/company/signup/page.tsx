"use client"

import { useEffect, useState } from "react"
import { InputComponent, InputGroupComponent, TextGroupComponent } from "@/components/ui/input"
import ProfilePictureInput from "@/components/ui/profile-picture-input";
import { Navbar } from "@/components/header/header";
import { Button } from "@/components/ui/button";
import { BASE_API_URL } from "../../../../global";
import { City } from "@/app/types";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { post } from "../../../../lib/api-bridge";
import { FormEvent } from "react";

export default function SignUp() {
	const [regions, setRegions] = useState<City[]>([])
	const [user, setUser] = useState({
		id: 0, name: ``, email: ``, password: ``, address: ``, city_region: `Kota Jakarta`, phone: ``, file: null as File | null, description: ``
	})

	useEffect(() => {
		const fetchCities = async () => {
			const res = await fetch(`${BASE_API_URL}/region`);
			const data = await res.json();
			console.log(data?.data)
			setRegions(data?.data);
		};
	fetchCities();
	}, []);

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const url = `${BASE_API_URL}/user`
			const { name, email, password, address, city_region, phone, file, description} = user
			const payload = new FormData()
			payload.append("name", name)
			payload.append("email", email)
			payload.append("password", password)
			payload.append("role", "company")
			payload.append("address", address)
			payload.append("city_region", city_region)
			payload.append("phone", phone)
			payload.append("description", description)
			console.log(name, email, password, address, city_region, phone, description, file)
			console.log(file == null)
			if (file) payload.append("file", file)
			const { data } = await post(url, payload)
			if (data.status) {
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
						<h3 className="text-slate-700 text-4xl font-extralight tracking-tight mb-[2vh]">Sign up as <span className="text-darkBlue font-black italic underline">Company</span> 🏢</h3>
						<h5 className="text-slate-700 text-sm text-center">already have an account? <a href={`/login`} className="hover:text-darkBlue font-bold underline">login</a></h5>
					</div>

					<div className="mb-[3vh] w-fit h-fit justify-center items-center mx-auto text-center">
						<ProfilePictureInput acceptTypes={["image/png", "image/jpeg", "image/jpg"]} id="foto" label="Upload Picture (Max 2MB, JPG/JPEG/PNG)"
						onChange={f => setUser({...user, file: f})} required={false} className="w-full justify-center items-center mx-auto"/>
						<label htmlFor="" className="text-gray-800 font-medium">Profile Picture</label>
					</div>
					
					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Name</label>
						<InputGroupComponent placeholder="e.g. NVIDIA" value={user.name} onChange={(e) => setUser({...user, name: e})} type="text" id="name"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Email</label>
						<InputGroupComponent placeholder="e.g. nvidia@tech.com" value={user.email} onChange={(e) => setUser({...user, email: e})} type="email" id="email"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Password</label>
						<InputGroupComponent placeholder="e.g. ***********" value={user.password} onChange={(e) => setUser({...user, password: e})} type="text" id="password"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Regions</label>
						<select
							name="regions"
							className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
							focus:outline-none focus:ring-2 focus:ring-mediumBlue 
							bg-white border border-gray-200 font-medium"
							value={user.city_region}
							onChange={(val) => setUser({ ...user, city_region: val.target.value})}
							id="regions"
						>
							<option value=""></option>
							{
								regions.map((data, index) => (
									<option value={`${data.type} ${data.regency}`}>{data.type} {data.regency}</option>
								))
							}
						</select>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Address</label>
						<InputGroupComponent placeholder="e.g. Address 123" value={user.address} onChange={(e) => setUser({...user, address: e})} type="text" id="address"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Phone</label>
						<InputGroupComponent placeholder="e.g. 081**********" value={user.phone} onChange={(e) => setUser({...user, phone: e})} type="text" id="phone"/>
					</div>

					<div className="mb-[3vh]">
						<label htmlFor="" className="text-gray-800 font-medium">Description</label>
						<TextGroupComponent placeholder="e.g. we are a company focusing on technology and sustainability..." value={user.description} onChange={(e) => setUser({...user, description: e})} type="text" id="dateOfBirth"/>
					</div>

					<Button className="w-full py-5 font-bold">Sign Up</Button>
				</div>
			</form>

		</main>
	)
}