import "./wdyr";
import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { Card, CardActions } from "./components/card";
import { buttonClassName } from "./components/button";
import { NotificationProvider } from "./components/notification-provider";
import "./app.css";
import styles from "./root.module.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  // Signals that React has hydrated and event handlers are attached. The e2e
  // tests wait on this so they don't click on server-rendered, inert HTML.
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Links />
      </head>
      <body>
        <NotificationProvider>{children}</NotificationProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "404 - Not Found" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className={styles.errorRoot}>
      <Card className={styles.card}>
        <h1 className={styles.heading}>{title}</h1>
        <p className={styles.details}>{details}</p>
        {stack && (
          <pre className={styles.stack}>
            <code>{stack}</code>
          </pre>
        )}
        <CardActions className={styles.actions}>
          <Link to="/" className={buttonClassName({ variant: "primary" })}>
            Back to Home
          </Link>
        </CardActions>
      </Card>
    </main>
  );
}
