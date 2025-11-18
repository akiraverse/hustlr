'use client'

import { useState, useEffect } from "react"
import { Navbar } from "@/components/header/header"
import AvailablePositionCard from "@/components/company/availablePositions"
import { getCookie } from "../../../../lib/client-cookies"
import { BASE_API_URL } from "../../../../global"
import { get } from "../../../../lib/api-bridge"
import { AvailablePosition } from "@/app/types"
import { Button } from "@/components/ui/button"
import { Edit2, Trash2 } from "lucide-react"
import Modal from "@/components/modal"
import EditAvailablePositions from "./edit"
import AddAvailablePositions from "./add"
import DeleteAvailablePositions from "./delete"

export default function availablePositions() {
	const [positions, setPositions] = useState<AvailablePosition[]>([])
	const [selectedPosition, setSelectedPosition] = useState<AvailablePosition>()
	const [isShowEdit, setIsShowEdit] = useState(false)
	const [isShowDelete, setIsShowDelete] = useState(false)
	const [isShowAdd, setIsShowAdd] = useState(false)

	const fetchAvailablePosition = async () => {
		try {
			const TOKEN = getCookie('token') || ""
			const url = `${BASE_API_URL}/available-position`
			const { data } = await get(url, TOKEN)
			setPositions(data?.data)
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		fetchAvailablePosition()
	}, [])

	const openModal = () => {
		setIsShowAdd(true)
	}

	return (
		<main className="w-[90%] justify-center mx-auto">
			<Navbar />

			<div className="py-5 px-12 bg-gradient-to-tr from-mediumBlue to-darkBlue rounded-xl relative flex flex-row justify-center items-center my-auto top-[25vh] mb-[5vh]">
				<div className="mr-auto">
					<h2 className="text-2xl font-bold text-white">Available Positions 📃</h2>
					<p className="text-base text-gray-100">Discover <span className="font-bold">opportunities</span> that match your <span className="italic">skills</span> and <span className="italic">aspirations</span></p>
				</div>
				<Button variant="outline" className="bg-white text-darkBlue font-bold hover:bg-gray-300" onClick={() => openModal()}>+ Create New</Button>
			</div>

			<div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-200 bg-white relative top-[25vh]">
				<table className="min-w-full text-sm text-left text-gray-600">
					<thead className="bg-gray-50 text-gray-800 text-xs uppercase font-semibold">
					<tr>
						<th className="px-6 py-3 text-left">ID</th>
						<th className="px-6 py-3 text-left">Position Name</th>
						<th className="px-6 py-3 text-left">Filled</th>
						<th className="px-6 py-3 text-left">Capacity</th>
						<th className="px-6 py-3 text-left">Location</th>
						<th className="px-6 py-3 text-left">Type</th>
						<th className="px-6 py-3 text-left">Start Date</th>
						<th className="px-6 py-3 text-left">End Date</th>
						<th className="p-3 text-left">Edit</th>
						<th className="p-3 text-left">Delete</th>
					</tr>
					</thead>

					<tbody className="divide-y divide-gray-100">
					{positions.map((data, index) => (
						<tr key={index} className="hover:bg-gray-50 transition">
						<td className="px-4 py-2 text-gray-700">{data.id}</td>
						<td className="px-4 py-2 text-gray-700 font-medium">{data.position_name}</td>
						<td className="px-4 py-2 text-gray-700">{data.filled}</td>
						<td className="px-4 py-2 text-gray-700">{data.capacity}</td>
						<td className="px-4 py-2 text-gray-700">{data.location}</td>
						<td className="px-4 py-2 text-gray-700 capitalize">{data.type}</td>
						<td className="px-4 py-2 text-gray-700">
							{new Date(data.submission_start_date).toLocaleDateString("en-US", {
							year: "numeric",
							month: "short",
							day: "numeric",
							})}
						</td>
						<td className="px-4 py-2 text-gray-700">
							{new Date(data.submission_end_date).toLocaleDateString("en-US", {
							year: "numeric",
							month: "short",
							day: "numeric",
							})}
						</td>

						<td className="text-center w-auto justify-center mx-auto">
							<Button
								onClick={() => {
								setSelectedPosition(data);
								setIsShowEdit(true);
								}}
							>
								<Edit2 size={16} />
							</Button>
						</td>

						<td className="text-center w-auto justify-center mx-auto">
							<Button
								variant="destructive"
								onClick={() => {
								setSelectedPosition(data);
								setIsShowDelete(true);
								}}
							>
								<Trash2 size={16} />
							</Button>
						</td>
						</tr>
					))}
					</tbody>
				</table>
			</div>
			
			
			<Modal isShow={isShowEdit} onClose={() => setIsShowEdit(false)}>
				{
					selectedPosition && (
						<EditAvailablePositions selectedAvailablePosition={selectedPosition as AvailablePosition}/>
					)
				}
			</Modal>

			<Modal isShow={isShowAdd} onClose={() => setIsShowAdd(false)}>
				<AddAvailablePositions />
			</Modal>	

			<Modal isShow={isShowDelete} onClose={() => setIsShowDelete(false)}>
				{
					selectedPosition && (
						<DeleteAvailablePositions selectedAvailablePosition={selectedPosition}/>
					)
				}
			</Modal>
		</main>
	)
}