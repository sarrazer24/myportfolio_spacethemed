import { getPosts } from "@/lib/posts"
import HeroSection from "@/components/home/sections/HeroSection"
import OverviewSection from "@/components/home/sections/OverviewSection"
import ProjectsSection from "@/components/home/sections/ProjectsSection"
import ToolkitSection from "@/components/home/sections/ToolkitSection"
import CertificatesSection from "@/components/home/sections/CertificatesSection"
import CommunitySection from "@/components/home/sections/CommunitySection"
import LatestNoteSection from "@/components/home/sections/LatestNoteSection"

export default function HomePage() {
  const latestPost = getPosts()[0]

  return (
    <main className="container mx-auto flex max-w-6xl flex-col px-6 pb-12 pt-24">
      <HeroSection />
      <OverviewSection />
      <ProjectsSection />
      <ToolkitSection />
      <CertificatesSection />
      <CommunitySection />
      <LatestNoteSection latestPost={latestPost} />
    </main>
  )
}
