"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import {
	courseAchievements,
	eventParticipation,
	officialCertificates,
} from "@/data/certificates"

// Sort by most recent (descending by date, then original order)
const sortedAchievements = [...courseAchievements].sort((a, b) => {
	if (b.date !== a.date) return b.date.localeCompare(a.date)
	return 0
})

const timelineSections = [
	{
		label: "Official Certificates",
		key: "certificates",
		description: "Recognized certifications from institutions.",
		data: officialCertificates,
	},
	{
		label: "Event Participation",
		key: "participation",
		description: "Workshops, hackathons, and community events.",
		data: eventParticipation,
	},
	{
		label: "Course Achievements",
		key: "achievements",
		description: "Completed online courses and learning paths.",
		data: sortedAchievements,
	},
]

export default function CertificatesSection() {
	const [activeSection, setActiveSection] = useState("certificates")
	const [showAll, setShowAll] = useState(false)
	const [query, setQuery] = useState("")

	const currentSection =
		timelineSections.find((s) => s.key === activeSection) ||
		timelineSections[0]
	const isAchievements = activeSection === "achievements"
	const filteredData = currentSection.data.filter((item) =>
		[item.title, item.issuer, item.date].join(" ").toLowerCase().includes(query.toLowerCase().trim())
	)
	const displayedData = isAchievements && !showAll
		? filteredData.slice(0, 4)
		: filteredData

	return (
		<motion.section
			id="certificates"
			className="relative px-6 pb-12 pt-32 md:pt-36"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.7, ease: "easeOut" }}
		>
			<div className="container mx-auto max-w-4xl">
				<p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa-600">Continuous learning</p>
				<h2 className="text-3xl font-bold tracking-[-0.04em] text-gray-900 md:text-4xl">Certificates</h2>
				<p className="mb-7 mt-2 text-sm leading-relaxed text-gray-600">Credentials in AI, data science, cloud, SQL, and responsible technology.</p>
				<label className="mb-5 flex items-center gap-2 border-b border-cocoa-700/20 pb-2 text-gray-500">
					<Search className="h-4 w-4" />
					<input
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder="Search certificates, issuers, or skills..."
						aria-label="Search certificates"
						className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500 dark:text-white"
					/>
				</label>
				<div className="mb-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-cocoa-700/20 pb-3">
					{timelineSections.map((section) => (
						<button
							key={section.key}
							onClick={() => {
								setActiveSection(section.key)
								setShowAll(false)
							}}
							className={`text-xs transition-colors ${activeSection === section.key ? "font-semibold text-cocoa-700 underline underline-offset-4" : "text-gray-500 hover:text-cocoa-600"}`}
						>
							{section.label}
						</button>
					))}
				</div>
				<div className="flex-1">
						<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
							{displayedData.length === 0 ? (
								<div className="col-span-full text-center text-gray-400 py-8">
									No items in this category yet.
								</div>
							) : (
								displayedData.map((course, idx) => (
									<motion.div
										key={idx}
										className="bg-gray-900/70 p-3 rounded-lg border border-cocoa-700/20 hover:border-cocoa-400/60 transition-all duration-200 shadow group flex flex-col"
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ delay: idx * 0.02 }}
									>
										<div className="flex-1">
											<div className="text-xs text-gray-400">
												{course.date}
											</div>
											<div className="font-semibold text-sm text-white leading-tight mb-1">
												{course.title}
											</div>
											<div className="text-xs text-cocoa-300 mb-2">
												{course.issuer}
											</div>
										</div>
										<a
											href={course.link}
											target="_blank"
											rel="noopener noreferrer"
											className="text-cocoa-400 hover:underline text-xs mt-auto"
										>
											View →
										</a>
									</motion.div>
								))
							)}
						</div>
						{/* More/Less Button */}
						{isAchievements && filteredData.length > 4 && (
							<div className="flex justify-center mt-6">
								<Button
									variant="outline"
									className="border-cocoa-400 text-cocoa-400 hover:bg-cocoa-500/10 hover:text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300"
									onClick={() => setShowAll((v) => !v)}
								>
									{showAll ? "Show Less" : "Show More"}
								</Button>
							</div>
						)}
					</div>
				</div>
		</motion.section>
	)
}