"use client"

import { useState, useEffect, use } from "react"
import ProjectCard from "@/components/society/projectCard"
import { BASE_API_URL } from "../../../../global"
import { getCookie } from "../../../../lib/client-cookies"
import { Navbar } from "@/components/header/header"
import axios from "axios"
import { drop, post } from "../../../../lib/api-bridge"
import { Portofolio } from "@/app/types"
import { Button } from "@/components/ui/button"
import Modal from "@/components/modal"
import { InputGroupComponent, TextGroupComponent, TagsInputComponent } from "@/components/ui/input"
import { Category } from "@/app/types"
import FileInput from "@/components/ui/file-input"
import { useRouter } from "next/navigation"
import EditPortofolio from "./edit"
import DeletePortofolio from "./delete"
import { Edit } from "lucide-react"
import { FileText, Trash2 } from "lucide-react"


export default function Portfolio() {
	// FUNCTION TO GET THE MENU
	const [portofolio, setPortofolio] = useState<Portofolio>({
		id: 0,
		title: "",
		category: Category.OTHERS,
		skills: [],
		file: "",
		description: "",
		link: "",
	})

	const [selectedPortofolio, setSelectedPortofolio] = useState<Portofolio[]>([])
	const [file, setFile] = useState<File | null>(null)
	const [loading, setLoading] = useState<boolean>(false)
	const [error, setError] = useState<string | null>(null)
	const [isShow, setIsShow] = useState(false)
	const router = useRouter()
	const [isShowDelete, setIsShowDelete] = useState(false)
	const [deletingPortofolio, setDeletingPortofolio] = useState<Portofolio | null>(null)
	const [isShowEdit, setIsShowEdit] = useState(false)
	const [editingPortofolio, setEditingPortofolio] = useState<Portofolio | null>(null)
	const [deleteId, setDeleteId] = useState<number | null>(null)

	
	const fetchPortofolio = async () => {
		try {
			setLoading(true)
			const token = getCookie("token")
			console.log(token)
			const url = `${BASE_API_URL}/portofolio`
			const res = await axios.get(url, {
				headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			console.log(res.data.data)
			setSelectedPortofolio(res.data.data)
		} catch (err: any) {
			console.error(err)
			setError("Failed to fetch portfolio data.")
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchPortofolio()
	}, [])

	const openModal = () => {
		setIsShow(true)
	}

	const HandleSubmit = async () => {
		try {
			const url = `${BASE_API_URL}/portofolio`
			const TOKEN = getCookie('token') || ""
			const payload = new FormData()
			payload.append("title", portofolio.title)
			payload.append("category", portofolio.category as string)
			payload.append("description", portofolio.description)
			payload.append("skills", JSON.stringify(portofolio.skills))
			if (file) payload.append("file", file)
			if (portofolio.link) payload.append("project_link", portofolio.link)
			const res = await post(url, payload, TOKEN)
			setIsShow(false)
			await fetchPortofolio()
			setFile(null)
			setPortofolio({
				id: 0,
				title: "",
				category: Category.OTHERS,
				skills: [],
				file: "",
				description: "",
				link: "",
			})
			console.log(res.data)
		} catch (error) {
			console.log(error)
		}
	}

	return (
		<div className="w-[90%] justify-center mx-auto">
			<Navbar></Navbar>

			<div className="py-5 px-12 bg-gradient-to-tr from-mediumBlue to-darkBlue rounded-xl flex flex-row justify-center items-center my-auto mt-[30vh] mb-[5vh]">
				<div className="mr-auto">
					<h2 className="text-2xl font-bold text-white">My Portofolio 📃</h2>
					<p className="text-base text-gray-100">Discover <span className="font-bold">opportunities</span> that match your <span className="italic">skills</span> and <span className="italic">aspirations</span></p>
				</div>
				<Button variant="outline" className="bg-white text-darkBlue font-bold hover:bg-gray-300" onClick={() => openModal()}>+ Create New</Button>
			</div>

			<div className="flex flex-wrap gap-5">
				{
					selectedPortofolio.map((data, index) => (
						<div key={index}>
							<div className="bg-white p-5 border border-gray-200 rounded-xl shadow-md flex flex-col" key={index}>
								<ProjectCard portofolio={data}/>

								<Button
									onClick={() => {
										setEditingPortofolio(data)
										setIsShowEdit(true)
									}}
									className="w-full flex items-center justify-center gap-2 border border-gray-200 py-2 hover:bg-lightBlue transition"
								>
									<FileText className="w-4 h-4" />
									<span className="text-sm font-semibold text-white">Edit Project</span>
								</Button>	

								<Button
									onClick={() => {
										setDeletingPortofolio(data)
										setIsShowDelete(true)
									}}
									variant="destructive"
									className="bg-red-500 hover:bg-red-300"
								>
									<Trash2 className="w-4 h-4" />
									<span className="text-sm font-semibold text-white">Delete</span>
								</Button>	
							</div>
						</div>
					))

				}
			</div>

	

			<Modal isShow={isShow} onClose={state => setIsShow(state)}>
				<form action="" onSubmit={HandleSubmit}>
					<div className="py-16 px-12 bg-white rounded-lg flex flex-col gap-y-5">
						<div>
							<h3 className="text-slate-700 text-4xl text-center font-extralight tracking-tight mb-[2vh]">Add your <span className="text-darkBlue font-black italic underline">Portofolio</span> 💻</h3>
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
								<option value={Category.OTHERS}>Others</option>
								<option value={Category.AI}>AI</option>
								<option value={Category.APPLICATION}>Application</option>
								<option value={Category.ANIMATION}>Animation</option>
								<option value={Category.BUSINESS_PLAN}>Business Plan</option>
								<option value={Category.CASE_STUDY}>Case Study</option>
								<option value={Category.FINANCE}>Finance</option>
								<option value={Category.GAME}>Game</option>
								<option value={Category.GRAPHIC_DESIGN}>Graphic Design</option>
								<option value={Category.ILLUSTRATION}>Illustration</option>
								<option value={Category.PHOTOGRAPHY}>Photography</option>
								<option value={Category.RESEARCH}>Research</option>
							</select>
						</div>

						<div className="">
							<label htmlFor="" className="text-gray-800 font-medium">Description</label>
							<TextGroupComponent placeholder="e.g. A website-based system to predict the risk of people getting diabetes" value={portofolio.description} onChange={(val) => setPortofolio({...portofolio, description: val})} type="text" id="description"/>
						</div>

						<div>
							<label htmlFor="" className="text-gray-800 font-medium">Skills</label>
							<TagsInputComponent placeholder="e.g. Typescript, HTML, CSS" values={portofolio.skills} onChange={(val) => setPortofolio({...portofolio, skills: val})}/>
						</div>

						<div>
							<label htmlFor="" className="text-gray-800 font-medium">Mock up (for thumbnail)</label>
							<FileInput acceptTypes={['image/jpeg', 'image/jpg', 'image/png']} maxSize={2 * 2048 * 2048} label="No more than 2MB, type: ['.jpeg', '.jpg', '.png']" required={true} onChange={(val) => setFile(val)} id="file"/>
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
			</Modal>

			<Modal isShow={isShowEdit} onClose={() => setIsShowEdit(false)}>
				{editingPortofolio && (
					<EditPortofolio selectedPortofolio={editingPortofolio}/>
				)}
			</Modal>

			<Modal isShow={isShowDelete} onClose={() => setIsShowDelete(false)}>
				{deletingPortofolio && (
					<DeletePortofolio selectedPortofolio={deletingPortofolio}/>
				)}
			</Modal>
		</div>
	)
}