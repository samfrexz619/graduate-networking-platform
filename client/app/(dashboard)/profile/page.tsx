import ProfilePage from "@/features/profile/components/ProfilePage";



export default function ProfileRoute() {

  return (
    <section className="space-y-6 p-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          My profile
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Tell your story. Let the right people find you.
        </p>
      </div>
      <ProfilePage />
    </section>
  )
}

