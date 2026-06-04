import { MagazineClientWrapper } from "./components/MagazineClientWrapper";

export default function Home() {
  return (
    <main className="magazine-scene">
      <div className="magazine-header">
        <h1>MY SPACES</h1>
      </div>
      <MagazineClientWrapper />
    </main>
  );
}
