import { useRouteError, isRouteErrorResponse } from "react-router";

import Container from "@/components/Container";
import NavBar from "@/components/NavBar";

export default function ErrorPage() {
  const error = useRouteError();

  let message = "An unknown error occurred.";

  if (isRouteErrorResponse(error)) {
    message = "Page not found.";
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <Container className="space-y-8">
      <NavBar />

      <main>
        <h3 className="text-lg font-bold">Oops...</h3>

        <p className="text-muted-foreground">{message}</p>
      </main>
    </Container>
  );
}
