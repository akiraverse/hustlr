import Emoji from "../society/emojiLayout"

export default function Intro() {
	return (
		<div className="w-[90%] h-fit flex flex-row mx-auto mt-[30vh]">
			<div className="w-full text-center">
			<h1 className="text-8xl font-black italic w-full mb-3">Hustlr</h1>
			<div className="px-12 py-2 mx-auto justify-center w-fit rounded-full bg-gradient-to-tr from-lightBlue to-darkBlue mb-5">
				<h3 className="text-xl font-bold text-white italic">Your Next Big Break Starts Here.</h3>
			</div>
				<p className="w-[70%] mx-auto justify-center text-xl text-gray-600 font-light tracking-wide">Hustlr is a modern jobseeker platform designed to connect <span className="font-extrabold">ambitious individuals</span> with meaningful <span className="font-extrabold">career opportunities</span> through an engaging and personalized experience.</p>
			</div>
			<Emoji emoji="💼" size="text-8xl" rotate="-20deg" top="-7vw" right="0vw" left="-18vw" bottom="10vw"/>
			<Emoji emoji="💻" size="text-7xl" rotate="-20deg" top="2vw" right="0vw" left="-85vw" bottom="10vw"/>
			<Emoji emoji="📊" size="text-8xl" rotate="10deg" top="2vw" right="0vw" left="-80vw" bottom="10vw"/>
			<Emoji emoji="📃" size="text-7xl" rotate="5deg" top="24vw" right="0vw" left="-30vw" bottom="10vw"/>
			<Emoji emoji="🧠" size="text-7xl" rotate="-5deg" top="20vw" right="0vw" left="-60vw" bottom="10vw"/>
			<Emoji emoji="🎯" size="text-8xl" rotate="12deg" top="15vw" right="0vw" left="-10vw" bottom="10vw"/>
		</div>
	)
}