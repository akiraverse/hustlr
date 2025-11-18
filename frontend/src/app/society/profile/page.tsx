"use client"

import { useState, useEffect } from "react";
import { getCookie } from "../../../../lib/client-cookies";
import { BASE_API_URL } from "../../../../global";
import { get } from "../../../../lib/api-bridge";
import { Navbar } from "@/components/header/header";
import ProfileEdit from "./edit";
import { User, City } from "@/app/types";

export default function Profile() {
	const [selectedUser, setSelectedUser] = useState<User>()
	const [selectedRegions, setSelectedRegions] = useState<City[]>([])

	const fetchUser = async () => {
		const userId = getCookie("id")
		const res = await get(`${BASE_API_URL}/user/${userId}`);
		setSelectedUser(res.data.data)
	};

	const fetchCities = async () => {
		const url = `${BASE_API_URL}/region`
		const res = await get(url);
		setSelectedRegions(res.data.data)
		console.log("region",res)
	};

	useEffect(() => {
		fetchUser()
		fetchCities()
	fetchUser();
	}, []);

	console.log("regions", selectedRegions)
	console.log("user id", getCookie("id"))


	return (
		<main className="">
			<Navbar/>

			{selectedUser && selectedRegions.length > 0 ? (
				<ProfileEdit selectedUser={selectedUser} selectedRegions={selectedRegions} />
			) : (
				<p>Loading...</p>
			)}
		</main>
	)
}