"use client"

import { FormEvent, useState } from "react"
import { PositionApplied } from "@/app/types"
import { Button } from "@/components/ui/button"
import { BASE_API_URL } from "../../../../global"
import { drop } from "../../../../lib/api-bridge"
import { getCookie } from "cookies-next"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"

export default function DeleteApplication({ selectedApplication }: { selectedApplication: PositionApplied }) {
	const handleSubmit = async (e: FormEvent) => {
		try { 
			e.preventDefault()
			const TOKEN = getCookie('token') || ""
			const url = `${BASE_API_URL}/position-applied/${selectedApplication.id}`
			const res = await drop(url, TOKEN as string)
			if (res.data) {
				console.log(res.data)
				toast.success("application deleted 🗑️✅")
			} else {
				console.log(res.message)
				toast.success(`something's wrong ⚠️ ${res.message}`)
			}

			setTimeout(() => {
				window.location.reload();
			}, 1000);
		} catch (error) {
			console.error(error)
		} 
	}

	return (
		<form action="" onSubmit={handleSubmit}>
			<Toaster position="top-right"/>
			<div className="bg-white p-5">
				{/* modal body */}
				<div className="p-5 text-center">
				Are you sure you want to delete the application of:
				<br />
				company: {selectedApplication.society.user.name}
				<br />
				make sure you have coordinated with the user!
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
