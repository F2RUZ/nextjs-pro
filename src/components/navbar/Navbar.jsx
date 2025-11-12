import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav
      style={{
        border: "1px solid white",
        padding: "10px",
        display: "flex",
        alignItems: "center",
        gap: "50px",
        fontSize: "40px",
      }}
    >
      <Link href={"/"}>Home</Link>
      <Link href={"/product"}>Product</Link>
      <Link href={"/contact"}>Contact</Link>
    </nav>
  );
};

export default Navbar;
