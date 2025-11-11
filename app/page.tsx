export default function Home() {
  return (
    <main className="container">
      <h1>Class 10 CBSE Maths Project</h1>
      <h2>Difference in Temperature between Ladakh and Karnataka</h2>
      <p>
        Click the button below to generate and download a ready-to-print PDF. It
        includes a temperature table, two linear equations (for elimination
        method), and empty space reserved for your graph.
      </p>
      <a className="button" href="/api/project" target="_blank" rel="noreferrer">
        Download PDF
      </a>
      <p className="note">
        Tip: If your browser previews the PDF, use the download icon to save it.
      </p>
    </main>
  );
}
