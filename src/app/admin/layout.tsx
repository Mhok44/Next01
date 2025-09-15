export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      {children}
    </div>
  );
}