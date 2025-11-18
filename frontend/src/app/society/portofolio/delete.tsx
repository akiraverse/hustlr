"use client"

import { FormEvent, useState } from "react"
import { Portofolio } from "@/app/types"
import { Button } from "@/components/ui/button"
import { BASE_API_URL } from "../../../../global"
import { drop } from "../../../../lib/api-bridge"
import { getCookie } from "cookies-next"
import axios from "axios"

export default function DeletePortofolio({ selectedPortofolio }: { selectedPortofolio: Portofolio }) {
	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const TOKEN = getCookie('token') || ""
			const url = `${BASE_API_URL}/portofolio/${selectedPortofolio.id}`
			const res = await drop(url, TOKEN as string)
			if (res.status) {
				console.log(res.data)
			} else {
				console.log(res.message)
			}
			window.location.reload();
		} catch (error) {
			console.error(error)
		} 
	}

	return (
		<form action="" onSubmit={handleSubmit}>
			<div className="bg-white p-5">
				{/* modal body */}
				<div className="p-5 text-center">
				Are you sure you want to delete this portofolio?
				name: {selectedPortofolio.title}
				</div>
				{/* end modal body */}

				{/* modal footer */}
				<div className="w-full p-5 flex rounded-b-2xl shadow">
					<div className="flex ml-auto gap-2">
						<Button variant="destructive" type="button" onClick={() => window.location.reload()}>
							Cancel
						</Button>
						<Button variant="default" type="submit">
							Delete
						</Button>
					</div>
				</div>
			</div>
		</form>
  	)
}
