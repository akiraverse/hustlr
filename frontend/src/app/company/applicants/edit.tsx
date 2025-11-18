"use client"

import { FormEvent, useState } from "react"
import { BASE_API_URL } from "../../../../global"

import { Button } from "@/components/ui/button"
import { getCookie } from "../../../../lib/client-cookies"
import { put } from "../../../../lib/api-bridge"
import { PositionStatus } from "@/app/types"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { PositionApplied } from "@/app/types"

export default function EditApplication({ selectedApplication }: {selectedApplication: PositionApplied}) {
  	const [selectedApplicant, setSelectedApplicant] = useState({
		id: 0, status: selectedApplication.status || ``
	});

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const url = `${BASE_API_URL}/position-applied/${selectedApplication.id}`
			const TOKEN = getCookie("token") || ""
			const { status } = selectedApplicant
			const payload = {
				status
			}
			const data = await put(url, JSON.stringify(payload), TOKEN);

			if (data) {
				toast.success("succesfully updated status ✅")
				console.log("success ✅: ", data)
			} else {
				toast.success("something wrong ⚠️ ")
				console.log("something wrong ⚠️")
			}

			setTimeout(() => {
				window.location.reload()
			}, 1000)
		} catch (error) {
			console.log("error: ", error)
			toast.success("error in updating status ❌")
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-3">
			<Toaster position="top-right"/>
			<div className="py-16 px-12 flex flex-col gap-y-5">
				<div>
					<h3 className="text-slate-700 text-4xl text-center font-extralight tracking-tight mb-[2vh]">
					Edit <span className="italic underline">{selectedApplication.society.user.name}</span> 
					Status<span className="text-darkBlue font-black italic underline"></span> 
					💼</h3>
				</div>

				<div>
					<label className="text-base font-extrabold text-gray-600 block mb-1">
						Change Status 📃
					</label>
					<select
						name="status"
						className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
						focus:outline-none focus:ring-2 focus:ring-mediumBlue 
						bg-white border border-gray-200 shadow-sm font-bold"
						value={selectedApplicant.status} 
						onChange={(val) => setSelectedApplicant({...selectedApplicant, status: val.target.value as PositionStatus})}
						id="status"
					>
						<option value={PositionStatus.ACCEPTED}>Accepted</option>
						<option value={PositionStatus.NOT_ACCEPTED}>Not Accepted</option>
						<option value={PositionStatus.PENDING}>Pending</option>
					</select> 
					
				</div>

				
				{/* end modal body */}

				{/* modal footer */}
				<div className="flex ml-auto gap-2">
					<Button variant="destructive" type="button" onClick={() => window.location.reload()}>
						Cancel
					</Button>
					<Button variant="default" type="submit">
						Save
					</Button>
				</div>
			</div>
		</form>
  )
}
