import styles from "./route-error-boundary.module.css";
import { Card, CardActions } from "./card";
import { buttonClassName } from "./button";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export function ErrorBoundary() {
  const error = useRouteError();
  const is404 = isRouteErrorResponse(error) && error.status === 404;
  const message = is404 ? "404 - Not Found" : "Something went wrong";
  const details = is404
    ? "The requested resource could not be found."
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <Card className={styles.card}>
      <h2 className={styles.heading}>{message}</h2>
      <p className={styles.details}>{details}</p>
      <CardActions className={styles.actions}>
        <Link to="/" className={buttonClassName({ variant: "primary" })}>
          Back to Home
        </Link>
      </CardActions>
    </Card>
  );
}
