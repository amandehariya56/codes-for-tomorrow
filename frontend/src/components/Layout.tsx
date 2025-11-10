import Navbar from "./Navbar";

export default function Layout({ children }: { children: JSX.Element }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">{children}</div>
    </div>
  );
}
