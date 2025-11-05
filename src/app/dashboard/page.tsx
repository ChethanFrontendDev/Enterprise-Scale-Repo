export default function Dashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-semibold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg">Widget 1</div>
        <div className="p-4 border rounded-lg">Widget 2</div>
        <div className="p-4 border rounded-lg">Widget 3</div>
      </div>
    </main>
  );
}
