"use client"

import { FormEvent, useState } from "react"
import { BASE_API_URL } from "../../../../global"
import Portfolio from "./page"
import { Portofolio } from "@/app/types"
import { InputGroupComponent, TagsInputComponent, TextGroupComponent } from "@/components/ui/input"
import { Category } from "@/app/types"
import FileInput from "@/components/ui/file-input"
import { Button } from "@/components/ui/button"
import { getCookie } from "../../../../lib/client-cookies"
import axios from "axios"

export default function EditPortofolio({ selectedPortofolio }: { selectedPortofolio: Portofolio }) {
	const [portofolio, setPortofolio] = useState<Portofolio>({
		id: 0,
		title: selectedPortofolio.title || "",
		category: Category.OTHERS,
		skills: selectedPortofolio.skills || [],
		file: `${BASE_API_URL}/files/${selectedPortofolio.file}` || "",
		description: selectedPortofolio.description || "",
		link: selectedPortofolio.link || "",
	})
	const [isLoading, setIsLoading] = useState(false)
	const [file, setFile] = useState<File | null>(selectedPortofolio.file ? null : null)

	const handleSubmit = async (e: FormEvent) => {
		try {
			e.preventDefault()
			const TOKEN = getCookie('token') 
			const {title, category, description, skills, link} = portofolio
			const url = `${BASE_API_URL}/portofolio/${selectedPortofolio.id}`
			const payload = new FormData()
			payload.append("title", title || "")
			payload.append("category", category as string || "")
			payload.append("description", description || "")
			payload.append("skills", JSON.stringify(skills) || "")
			payload.append("link", link as string || "")
			if (file) payload.append("file", file)
			console.log("Payload file:", file)
			const res = await axios.patch(url, payload, {
				headers: {
					Authorization: `Bearer ${TOKEN}`,
					'Content-Type': 'multipart/form-data',
				},
			})
			if (res.status) {
				console.log(res.data)
				setFile(null)
				window.location.reload();
			} else {
				console.log(res.data.message)
			}
		} catch (error) {
			console.error(error)
		} finally {
			setIsLoading(false)
		}
	}

	return (
	<form onSubmit={handleSubmit} className="flex flex-col gap-3">
		<div className="py-16 px-12 flex flex-col gap-y-5">
			<div>
				<h3 className="text-slate-700 text-4xl text-center font-extralight tracking-tight mb-[2vh]">Edit your <span className="text-darkBlue font-black italic underline">Portofolio</span> 💻</h3>
			</div>
			<div className="">
				<label htmlFor="" className="text-gray-800 font-medium">Project Title</label>
				<InputGroupComponent placeholder="e.g. Diabetes AI Detector" value={portofolio.title} onChange={(val) => setPortofolio({...portofolio, title: val})} type="text" id="title"/>
			</div>
			<div className="">
				<label htmlFor="" className="text-gray-800 font-medium">Category</label>
				<select 
					name="category"
					className="w-full px-4 h-[5vh] rounded-lg text-black placeholder-slate-500 
					focus:outline-none focus:ring-2 focus:ring-mediumBlue 
					bg-white border border-gray-200 font-medium"
					value={portofolio.category} 
					onChange={(val) => setPortofolio({...portofolio, category: val.target.value as Category})}
					id="category">
					<option value={Category.AI}>AI</option>
					<option value={Category.APPLICATION}>Application</option>
					<option value={Category.ANIMATION}>Animation</option>
					<option value={Category.BUSINESS_PLAN}>Business Plan</option>
					<option value={Category.CASE_STUDY}>Case Study</option>
					<option value={Category.FINANCE}>Finance</option>
					<option value={Category.GAME}>Game</option>
					<option value={Category.GRAPHIC_DESIGN}>Graphic Design</option>
					<option value={Category.ILLUSTRATION}>Illustration</option>
					<option value={Category.OTHERS}>Others</option>
					<option value={Category.PHOTOGRAPHY}>Photography</option>
					<option value={Category.RESEARCH}>Research</option>
				</select>
			</div>
			<div>
				<label htmlFor="" className="text-gray-800 font-medium">description</label>
				<TextGroupComponent placeholder="e.g. Typescript, HTML, CSS" type="text" value={portofolio.description} 
					onChange={(val) => setPortofolio({...portofolio, description: val})}
					id='description'
				/>
			</div>
			<div>
				<label htmlFor="" className="text-gray-800 font-medium">Skills</label>
				<TagsInputComponent placeholder="e.g. Typescript, HTML, CSS" values={portofolio.skills} onChange={(val) => setPortofolio({...portofolio, skills: val})}/>
			</div>

			<div>
				<label htmlFor="" className="text-gray-800 font-medium">Mock up (for thumbnail)</label>
				<FileInput 
				acceptTypes={['image/jpeg', 'image/jpg', 'image/png']} 
				maxSize={2 * 2048 * 2048} label="No more than 2MB, type: ['.jpeg', '.jpg', '.png']" 
				required={false}
				onChange={(val) => setFile(val)} 
				id="file"/>
			</div>

			<div>
				<label htmlFor="" className="text-gray-800 font-medium">Link</label>
				<InputGroupComponent placeholder="e.g. www.github.com/yourproject" 
				value={portofolio.link as string} 
				onChange={(val) => setPortofolio({...portofolio, link: val})} type="text" id="link"/>
			</div>

			<div className="w-full gap-x-1 flex flex-row justify-center items-center mt-4">
				<Button className="w-1/2 m-2" type="submit" variant="default">Save</Button>
				<Button className="w-1/2 m-2" variant="destructive">Cancel</Button>
			</div>
		</div>
	</form>
  )
}
