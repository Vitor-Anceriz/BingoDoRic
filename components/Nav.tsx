import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/logo.png";

const Nav: React.FC = () => {
  return (
    <nav>
      <Link href="../">
        <Image src={logo} alt="Logo of the game" width={55} />
      </Link>
    </nav>
  );
};

export default Nav;