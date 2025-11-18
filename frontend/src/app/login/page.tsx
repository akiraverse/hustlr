"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/header/header"
import { User } from "../types"
import { InputComponent, InputGroupComponent } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FormEvent } from "react"
import { BASE_API_URL } from "../../../global"
import { post } from "../../../lib/api-bridge"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import axios from "axios"
import { setCookie } from "cookies-next/client"
import { Role } from "../types"
import { useRouter } from "next/navigation"

export default function Login() {
	const [user, setUser] = useState<User>({
		id: 0, role: ``, name: ``, email: ``, password: ``
	})

	const router = useRouter();

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const url = `${BASE_API_URL}/user/login`
			const { email, password } = user
			const payload = JSON.stringify({email: email, password})
			const { data } = await post(url, payload)
			
			setCookie("token", data?.token)
			setCookie("id", data?.data.id)
			setCookie("name", data?.data.name)
			setCookie("role", data?.data.role)

			if (data?.data.role == Role.society) {
				router.push(`/society/dashboard`)
			} else if (data?.data.role == Role.company) {
				router.push(`/company/dashboard`)
			}

			console.log(data?.token, data.data.id, data.data.name, data.data.role)

			if (data.status) {
				console.log("✅ User is logged in:", data.data);
				toast.success("✅ User is logged in")
			} else {
				console.error("❌ User is not logged in:", data.message);
				toast.error("❌ User is not logged in")
			}
		} catch (error) {
			console.log(error)
		}
	}

	return (
		<main>
			<Navbar />

			<Toaster position="top-right"/>

			<form action="" onSubmit={handleSubmit}>
				<div className="w-[60%] h-auto items-center justify-center mx-auto px-10 py-16 bg-white border border-gray-300 rounded-2xl mt-[10vh]">
				<div className="mb-[5vh] w-full text-center justify-center items-center mx-auto">
					<h3 className="text-darkBlue font-bold text-4xl tracking-tight mb-[2vh]">Login</h3>
					<h5 className="text-slate-700 text-sm text-center">don't have account yet? sign up as <a href={`/society/signup`} className="hover:text-darkBlue font-bold underline">society</a> or <a href={`/company/signup`} className="hover:text-darkBlue font-bold underline">company</a></h5>
				</div>

				<div className="mb-[3vh]">
					<label htmlFor="" className="text-gray-800 font-medium">Email</label>
					<InputGroupComponent placeholder="e.g. hello@gmail.com" value={user?.email} onChange={val => setUser({...user, email: val})} type="email" id="email"/>
				</div>

				<div className="mb-[3vh]">
					<label htmlFor="" className="text-gray-800 font-medium">Password</label>
					<InputGroupComponent placeholder="e.g. ***********" value={user?.password || ""} onChange={val => setUser({ ...user, password: val})} type="password" id="password"/>
				</div>

				<Button className="w-full py-5 font-bold">Sign Up</Button>
				</div>
			</form>
	
		</main>
	)
}