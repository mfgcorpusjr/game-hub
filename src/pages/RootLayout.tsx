import { Outlet } from "react-router";

import Container from "@/components/Container";
import NavBar from "@/components/NavBar";

export default function RootLayout() {
  return (
    <Container className="space-y-8">
      <NavBar />

      <div className="pb-8">
        <Outlet />
      </div>
    </Container>
  );
}
