import Game from "@/components/Game/Game";
import Rules from "@/components/Rules";
import StoreProvider from "./StoreProvider";

export default function Home() {
  return (
    <main>
      <h1 className="title">BINGO DO RIC</h1>
      <StoreProvider>
        <Game />
      </StoreProvider>
      <Rules />
    </main>
  );
}
