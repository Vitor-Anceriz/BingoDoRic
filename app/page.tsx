import Game from "@/components/Game/Game";
import Rules from "@/components/Rules";

export default function Home() {
  return (
    <main>
      <h1 className="title">BINGO DO RIC</h1>
      <Game />
      <Rules />
    </main>
  );
}
