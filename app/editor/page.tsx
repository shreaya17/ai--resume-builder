export default function EditorPage() {
  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Resume Editor
      </h1>

      <p className="mb-4">
        Fill in your details to generate your resume.
      </p>

      <form className="space-y-4 max-w-lg">

        <input
          type="text"
          placeholder="Full Name"
          className="border p-2 w-full rounded"
        />

        <input
          type="text"
          placeholder="Email"
          className="border p-2 w-full rounded"
        />

        <textarea
          placeholder="Skills"
          className="border p-2 w-full rounded"
        />

        <textarea
          placeholder="Experience"
          className="border p-2 w-full rounded"
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Generate Resume
        </button>

      </form>

    </main>
  );
}