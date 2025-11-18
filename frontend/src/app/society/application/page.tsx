"use client"

import { Navbar } from "@/components/header/header"
import { PositionApplied } from "@/app/types"
import { useState, useEffect } from "react"
import { getCookie } from "../../../../lib/client-cookies"
import { BASE_API_URL } from "../../../../global"
import { get } from "../../../../lib/api-bridge"
import PositionAppliedCard from "@/components/society/positionApplied"
import Modal from "@/components/modal"
import DeleteApplication from "./delete"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"


export default function Application() {
	const [positionsApplied, setPositionsApplied] = useState<PositionApplied[]>([])
	const [isShowDelete, setIsShowDelete] = useState(false)
	const [selectedApplicant, setSelectedApplicant] = useState<PositionApplied>()

	const getPositionApplied = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/position-applied`
			const {data} = await get(url, TOKEN)
			setPositionsApplied(data.data)
			console.log(data.data)
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		getPositionApplied()
	}, [])

	return (
		<main className="w-[90%] mx-auto mt-[25vh]">
			<Navbar/>

			<div className="flex flex-wrap gap-5">
				{
					positionsApplied.map((data, index) => (
						<div className="w-fit flex flex-col rounded-2xl shadow-md hover:shadow-lg transition-all border border-gray-100 bg-white/80 backdrop-blur-sm" key={data.id}>
							<PositionAppliedCard
								application={data}
							/>
							<Button className="m-5 mt-0" variant="destructive" onClick={() => {
								setIsShowDelete(true)
								setSelectedApplicant(data)
							}}>
								<Trash2 size={16}/>
								Delete
							</Button>
						</div>
					))
				}
			</div>

			<Modal isShow={isShowDelete} onClose={() => setIsShowDelete(false)}>
				{
					selectedApplicant && (
						<DeleteApplication selectedApplication={selectedApplicant}/>
					)
				}
			</Modal>
		</main>
	)
}