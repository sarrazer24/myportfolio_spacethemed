import { siteConfig } from "@/config/site"

export default function FooterSection() {
  return (
    <footer className="relative z-10 mt-auto border-t border-gray-800 px-4 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-500">© 2026 Sarra Zerguerras.</p>
        <div className="flex flex-wrap gap-4 text-sm text-cocoa-600">
          <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href={siteConfig.social.substack} target="_blank" rel="noopener noreferrer">Substack</a>
        </div>
      </div>
    </footer>
  )
}