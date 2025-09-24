import { ProfileHeader } from "@/components/profile-header"
import { SocialGallery } from "@/components/social-gallery"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <ProfileHeader />
        <SocialGallery />
        <Footer />
      </div>
    </main>
  )
}
