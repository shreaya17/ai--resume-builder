import ModernTemplate from "./templates/modern"
import MinimalTemplate from "./templates/minimal"
import ProfessionalTemplate from "./templates/professional"
import CreativeTemplate from "./templates/creative"
import CorporateTemplate from "./templates/corporate"
import DeveloperTemplate from "./templates/developer"
import StartupTemplate from "./templates/startup"
import ExecutiveTemplate from "./templates/executive"

export default function Home() {
  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        AI Resume Builder
      </h1>

      <p className="mb-8">
        Choose a resume template
      </p>

      <div className="grid grid-cols-2 gap-6">

        <ModernTemplate />
        <MinimalTemplate />
        <ProfessionalTemplate />
        <CreativeTemplate />
        <CorporateTemplate />
        <DeveloperTemplate />
        <StartupTemplate />
        <ExecutiveTemplate />

      </div>

    </main>
  )
}