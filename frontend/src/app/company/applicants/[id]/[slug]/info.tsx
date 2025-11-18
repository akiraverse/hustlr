"use client";

import { ExternalLink } from "lucide-react";
import { Portofolio } from "@/app/types";
import { BASE_API_URL } from "../../../../../../global";



export default function InfoPortofolio({ selectedPortofolio }: {selectedPortofolio: Portofolio}) {

	return (
		<main className="p-6">
			<div className="w-full h-fit bg-white flex flex-col gap-4">
				<img className="w-full h-[35vh] object-cover rounded-xl" src={`${BASE_API_URL}/files/${selectedPortofolio?.file}`} alt={selectedPortofolio?.file} />
				<div className="">
					<div className="flex justify-center items-center m-auto mb-5">
						<div className="w-fit flex flex-col mr-auto gap-y-2">
							<h3 className="text-lg font-semibold text-darkBlue">{selectedPortofolio?.title}</h3>
							<span className="w-fit bg-blue-100 text-mediumBlue px-2 py-0.5 rounded-full">
								{selectedPortofolio?.category?.toLocaleLowerCase()}
							</span>
						</div>
					</div>

					{/* Description */}
					<p className="text-gray-600 text-sm leading-relaxed mb-5">{selectedPortofolio?.description}</p>

					{/* Tags */}
					<div className="flex flex-wrap gap-2 mb-5">
					{selectedPortofolio?.skills.map((skill, index) => (
						<span
							key={index}
							className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
						>
						{skill}
						</span>
					))}
					</div>

					{/* Footer */}
					<div className="flex flex-col gap-2">
						<a
							href={selectedPortofolio?.link}
							target="_blank"
							rel="noopener noreferrer"
							className="w-full flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2 hover:bg-gray-50 transition"
						>
							<ExternalLink className="w-4 h-4" />
							<span className="text-sm font-semibold text-gray-800">View Project</span>
							
						</a>
					</div>
				</div>
			</div>
		</main>
	);
}
