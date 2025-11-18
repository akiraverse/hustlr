// "use client"

// import { Button } from "../ui/button";
// import { useState, useEffect } from "react";
// import { MapPinIcon, SearchIcon } from "lucide-react";

// export default function filterization() {
// 	const [search, setSearch] = useState("");
// 	const [type, setType] = useState("");
// 	const [contract, setContract] = useState("");
// 	const [location, setLocation] = useState("");

// 		return (
// 		<div className="w-[90%] mt-[20vh] justify-center mx-auto">
// 			<div className="w-full flex flex-col items-center justify-center bg-gradient-to-tr from-mediumBlue to-darkBlue p-8 rounded-2xl border border-gray-100">
// 			{/* Header */}
// 				<div className="w-full flex items-center gap-3 mb-6">
// 					<div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
// 					<MapPinIcon className="w-6 h-6 text-darkBlue" />
// 					</div>
// 					<div>
// 					<h2 className="text-2xl font-bold text-white">Find your dream jobs</h2>
// 					<p className="text-base text-gray-100">
// 					Discover opportunities that match your skills and aspirations
// 					</p>
// 					</div>
// 				</div>

// 				{/* Form */}
// 				<form onSubmit={handleSubmit} className="w-full">
// 					<div className="w-full flex flex-row items-center justify-center gap-x-2 mx-auto">
// 					{fields.map((field, index) => (
// 					<div key={index} className={`${field.width} h-full`}>
// 						<label className="text-base font-extrabold text-gray-100 block mb-1">
// 						{field.label}
// 						</label>

// 						{field.type === "input" ? (
// 						<input
// 							type="text"
// 							value={field.value}
// 							onChange={(e) => field.setValue(e.target.value)}
// 							className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
// 							focus:outline-none focus:ring-2 focus:ring-mediumBlue 
// 							bg-white border border-gray-200 shadow-sm font-bold"
// 							placeholder="Search..."
// 						/>
// 						) : (
// 						<select
// 							value={field.value}
// 							onChange={(e) => field.setValue(e.target.value)}
// 							className="w-full px-4 h-[5vh] rounded-lg text-gray-600 placeholder-gray-400 
// 							focus:outline-none focus:ring-2 focus:ring-mediumBlue 
// 							bg-white border border-gray-200 shadow-sm font-bold"
// 						>
// 							{field.options?.map((opt, i) => (
// 							<option key={i} value={opt.value}>
// 							{opt.label}
// 							</option>
// 							))}
// 						</select>
// 						)}
// 					</div>
// 					))}

// 					<div className="w-[10%] mt-auto justify-end">
// 					<Button variant="outline" className="bg-white hover:bg-lightBlue">
// 						<SearchIcon className="text-darkBlue" />
// 					</Button>
// 					</div>
// 					</div>
// 				</form>
// 			</div>
// 		</div>
//   );
// }