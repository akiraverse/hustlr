"use client";

import { FormEvent, useEffect, useState } from "react";
import { BASE_API_URL } from "../../../../global";
import { get, put } from "../../../../lib/api-bridge";
import { Button } from "@/components/ui/button";
import { InfoIcon, Trash2, Edit2} from "lucide-react";
import { PositionApplied } from "@/app/types";
import { getCookie } from "../../../../lib/client-cookies";
import { Navbar } from "@/components/header/header";
import { PositionStatus } from "@/app/types";
import Modal from "@/components/modal";
import EditApplication from "./edit";
import DeleteApplication from "./delete";
import Link from "next/link";

export default function ApplicantsTable() {
  	const [applicants, setApplicants] = useState<PositionApplied[]>([]);
	const [isShowInfo, setIsShowInfo] = useState(false)
	const [isShowEdit, setIsShowEdit] = useState(false)
	const [isShowDelete, setIsShowDelete] = useState(false)
	const [selectedApplicant, setSelectedApplicant] = useState<PositionApplied>()

	const getApplicants = async () => {
		try {
			const url = `${BASE_API_URL}/position-applied`
			const TOKEN = getCookie("token") || ""
			const { data } = await get(url, TOKEN);
			setApplicants(data.data);
		} catch (err) {
			console.error(err);
		}
	};

	useEffect(() => {
		getApplicants();
	}, []);

  	return (
		<main className="w-[90%] mx-auto relative top-[20vh]">
			<Navbar />
			<div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-200 bg-white">
				<table className="min-w-full text-sm text-left text-gray-600">
				<thead className="bg-gray-50 text-gray-800 text-xs uppercase font-semibold">
					<tr>
					<th className="px-6 py-3 text-left">Name</th>
					<th className="px-6 py-3 text-left">Contact</th>
					<th className="px-6 py-3 text-left">Position Applied</th>
					<th className="px-6 py-3 text-left">Status</th>
					<th className="px-6 py-3 text-left">Apply date</th>
					<th className="p-3 text-left">View</th>
					<th className="p-3 text-left">Edit</th>
					<th className="p-3 text-left">Delete</th>
					</tr>
				</thead>
				<tbody>
					
					{
						applicants.map((applicant, index) => (
							<tr key={applicant.id} className="border-b hover:bg-gray-50 transition">
								<td className="px-4 py-2 text-sm text-gray-700">
									<div className="flex flex-row gap-2 items-center m-auto">
										<img 
											className="w-[5vh] h-[5vh] object-cover rounded-full" 
											src={`${BASE_API_URL}/files/${applicant.society.file}`} alt="" 
										/>
										<p>{applicant.society.user.name}</p>
									</div>
								</td>

								<td className="px-4 py-2 text-sm text-gray-700 flex flex-col">
									<p>{applicant.society.user.email}</p>
									<p>{applicant.society.phone}</p>
								</td>

								<td className="px-4 py-2 text-sm text-gray-700">{applicant.availablePosition.position_name}</td>
								
								<td className="px-4 py-2 text-sm font-medium">
									<span
										className={`px-2 py-1 rounded-md ${
										applicant.status === PositionStatus.ACCEPTED
											? "bg-green-100 text-green-800"
											: applicant.status === PositionStatus.NOT_ACCEPTED
											? "bg-red-100 text-red-800"
											: "bg-yellow-100 text-yellow-800"
										}`}
									>
										{applicant.status}
									</span>
								</td>

								<td className="px-4 py-2 text-sm text-gray-700">
									{new Date(applicant.apply_date).toLocaleDateString("en-US", {
										year: "numeric",
										month: "long",
										day: "numeric",
									})}
								</td>

								<td className="text-center w-auto justify-center mx-auto">
									<Link href={`/company/applicants/${applicant.id}/${applicant.society.user.name.toLowerCase().replace(/[\s/]+/g, '-')}`}>
										<Button variant="secondary">
											<InfoIcon size={16}/>
										</Button>
									</Link>
								</td>

								{
									applicant.status === PositionStatus.PENDING  ? (
										<td className="text-center w-auto justify-center mx-auto">
											<Button onClick={() => {
												setSelectedApplicant(applicant)
												setIsShowEdit(true)
												}}>
												<Edit2 size={16}/>
											</Button>
										</td>
									): (
										<td className="text-center w-auto justify-center mx-auto">
											<Button variant="ghost">
												<Edit2 size={16}/>
											</Button>
										</td>
									)
								}

								<td className="text-center w-auto justify-center mx-auto ">
									<Button variant="destructive" onClick={() => {
										setSelectedApplicant(applicant)
										setIsShowDelete(true)
										}}>
										<Trash2 size={16}/>
									</Button>
								</td>
								</tr>								
						))
					
					}
				</tbody>
				</table>
			</div>


			<Modal isShow={isShowEdit} onClose={() => setIsShowEdit(false)}>
				{
					selectedApplicant && (
						<EditApplication selectedApplication={selectedApplicant}/>
					)
				}
			</Modal>

			<Modal isShow={isShowDelete} onClose={() => setIsShowDelete(false)}>
				{
					selectedApplicant && (
						<DeleteApplication selectedApplication={selectedApplicant}/>
					)
				}
			</Modal>
		</main>
		
  );
}
