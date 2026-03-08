 import Link from "next/link"
 export default function TemplatesPage() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Choose a Resume Template</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "20px", marginTop: "30px" }}>
        <Link href="/editor">
  <div className="card">Minimal</div>
</Link>
        <div className="card">Modern</div>
        <div className="card">Professional</div>
        <div className="card">Creative</div>
        <div className="card">Classic</div>
        <div className="card">Elegant</div>
        <div className="card">Simple</div>
        <div className="card">Bold</div>
      </div>
    </div>
  )
}