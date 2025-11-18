"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { getCookie } from "../../../../../../lib/client-cookies";
import { BASE_API_URL } from "../../../../../../global";
import { get } from "../../../../../../lib/api-bridge";
import { Portofolio, PositionApplied } from "@/app/types";
import InfoPortofolio from "./info";
import { Mail, MapPin, LinkIcon, User2, Calendar, PhoneCallIcon, HouseIcon, ArrowLeftIcon } from "lucide-react";
import { Navbar } from "@/components/header/header";
import { useRouter } from "next/navigation";
import Link from "next/link";
import React from "react";
import Modal from "@/components/modal";

export default function positionAppliedDetailPage({ params }: { params: Promise<{ id: string; slug: string }> }) {

	const { id, slug } = React.use(params);
	const [portofolios, setPortofolios] = useState<Portofolio[]>([]);
	const [selectedPortofolio, setSelectedPortofolio] = useState<Portofolio>();
	const [positionApplied, setPositionApplied] = useState<PositionApplied>();
	const [isShowPortofolio, setIsShowPortofolio] = useState(false)

	const router = useRouter();

	const fetchPortofolio = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/portofolio`
			const res = await get(url, TOKEN)
			setPortofolios(res.data.data)
		} catch (err) {
			console.log(err);
		}
	};

	const fetchPositionApplied = async () => {
		try {
			const TOKEN = getCookie("token") || ""
			const url = `${BASE_API_URL}/position-applied/${id}`
			const res = await get(url, TOKEN)
			console.log("POSITION0-APPLIED: ", res.data.data)
			setPositionApplied(res.data.data)
		} catch (err) {
			console.log(err);
		}
	};

	useEffect(() => {
		fetchPortofolio()
		fetchPositionApplied()
	}, [])

	return (
		<main>
			<Navbar/>
			<div className="grid grid-cols-3 h-screen gap-6 p-6 mt-[15vh]">
				{/* Left Panel - Biodata */}
				<div className="h-auto col-span-1 overflow-y-hidden flex flex-col items-center py-6 px-6 text-center shadow-md rounded-2xl">

					<div className="absolute left-[8vh]">
						<Button variant="none" onClick={() => router.push(`/company/applicants`)}>
							<ArrowLeftIcon size={20}/>
							<p>back</p>
						</Button>
					</div>

					<div className="px-7 py-2 w-fit bg-gradient-to-r from-darkBlue to-mediumBlue rounded-full mb-5">
						<h2 className="text-xl font-semibold text-white">Biodata</h2>
					</div>
					
					<img
						src={`${BASE_API_URL}/files/${positionApplied?.society?.file}`}
						alt={positionApplied?.society?.user.name}
						className="w-48 h-48 rounded-full object-cover mb-4"
					/>
					<div>

					</div>
					<h2 className="text-darkBlue text-2xl font-semibold">{positionApplied?.society?.user.name}</h2>
					<p className="text-gray-500 text-sm mb-3">{positionApplied?.society?.user.role}</p>

					<div className="space-y-2 text-lg text-gray-700 text-left">
						<p className="flex items-center  gap-2">
							<Mail className="w-4 h-4" /> {positionApplied?.society?.user.email}
						</p>
						<p className="flex items-center gap-2">
							<MapPin className="w-4 h-4" /> {positionApplied?.society?.city_region}
						</p>
						<p className="flex items-center gap-2">
							<User2 className="w-4 h-4" /> {positionApplied?.society?.gender}
						</p>
						<p className="flex items-center gap-2">
							<Calendar className="w-4 h-4" /> {new Date(positionApplied?.society?.date_of_birth || "").toLocaleDateString()}
						</p>
						<p className="flex items-center gap-2">
							<PhoneCallIcon className="w-4 h-4" /> {positionApplied?.society?.phone}
						</p>
						<p className="flex items-center gap-2">
							<HouseIcon className="w-4 h-4" /> {positionApplied?.society?.address}
						</p>
					</div>
				</div>

				{/* Right Panel - Portfolio */}
				<div className="col-span-2 overflow-y-scroll space-y-4 py-6 px-6">
				<div className="px-7 py-2 w-fit bg-gradient-to-r from-darkBlue to-mediumBlue rounded-full">
					<h2 className="text-xl font-semibold text-white">Portfolios</h2>
				</div>
				{portofolios.length === 0 ? (
					<div className="p-6 text-center text-gray-500">
					<p>No portfolio items yet.</p>
					</div>
				) : (
					portofolios.map((p) => (
						<div key={p.id} className="w-full hover:shadow-lg border border-gray-200 transition-shadow rounded-2xl">
							<div className="w-full p-5">
								<div className="w-full h-[25vh] flex justify-between items-start gap-x-5">
									<div className="w-[30%] h-full">
										<img
											src={`${BASE_API_URL}/files/${p.file}`}
											alt={positionApplied?.society?.user.name}
											className="w-full h-full object-cover mb-4"
										/>
									</div>
									<div className="w-[70%] h-full">
										<div className="flex flex-row">
											<div className="mr-auto">
												<h3 className="text-lg font-semibold flex items-center gap-2">
													{p.icon} {p.title}
												</h3>
												<p className="text-gray-500 text-sm mb-2">{p.category}</p>	
											</div>
											<div>
												<div className="flex flex-row gap-x-2">
													{p.link && (
														<Button
															variant="outline"
															size="sm"
															onClick={() => window.open(p.link!, "_blank")}
														>
															<LinkIcon className="w-4 h-4 mr-1" /> Link
														</Button>
													)}
													{p.onOpenDelete && (
														<Button
															variant="destructive"
															size="sm"
															onClick={p.onOpenDelete}
														>
															Delete
														</Button>
													)}
													<Button variant="outline" size="sm" onClick={() => {
														setSelectedPortofolio(p)
														setIsShowPortofolio(true)
													}}>
														View	
													</Button>
												</div>
											</div>

											
										</div>
										<p className="text-gray-700 mb-3 h-[10vh] truncate">{p.description}</p>
										<div className="flex flex-wrap gap-2">
											{p.skills.map((skill, idx) => (
											<span
												key={idx}
												className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-600"
											>
												{skill}
											</span>
											))}
										</div>
									</div>
								</div>
							</div>
						</div>
					
					))
				)}
				</div>
			</div>

			<Modal isShow={isShowPortofolio} onClose={() => setIsShowPortofolio(false)}>
				<InfoPortofolio selectedPortofolio={selectedPortofolio as Portofolio}/>
			</Modal>
		</main>

  );
}