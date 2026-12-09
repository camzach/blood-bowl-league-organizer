import { Card, CardBody, CardTitle } from "~/app/components/card";
import { Link, redirect, useFetcher } from "react-router";
import { isAPIError } from "better-auth/api";
import { z } from "zod";
import { auth } from "~/app/utils/auth.server";
import { db } from "~/app/utils/drizzle";
import { createValidatedAction } from "~/app/utils/action";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import type { Route } from "./+types/accept-invite";
import { Button, buttonClassName } from "~/app/components/button";
import styles from "./accept-invite.module.css";

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);

  const inviteId = url.searchParams.get("id");
  if (!inviteId) {
    return { invitation: null, error: "This invite link has no invite ID." };
  }

  try {
    const invitation = await auth.api.getInvitation({
      headers: request.headers,
      query: { id: inviteId },
    });
    const inviter = await db.query.user.findFirst({
      where: { id: invitation.inviterId },
    });
    if (!inviter) {
      throw new Error("Inviter not found");
    }
    return {
      invitation: {
        id: invitation.id,
        leagueName: invitation.organizationName,
        inviterName: inviter.name,
      },
      error: null,
    };
  } catch (error) {
    if (isAPIError(error)) {
      return { invitation: null, error: error.message };
    }
    throw error;
  }
}

export const action = createValidatedAction(
  z.object({ invitationId: z.string() }),
  async ({ invitationId }, { request }: Route.ActionArgs) => {
    await auth.api.acceptInvitation({
      headers: request.headers,
      body: { invitationId },
    });
    throw redirect("/");
  },
);

export default function AcceptInvitePage({ loaderData }: Route.ComponentProps) {
  const { invitation, error } = loaderData;
  const fetcher = useFetcher();
  useFetcherErrorNotification(fetcher);

  return (
    <div className={styles.page}>
      <Card className={styles.card}>
        <CardBody>
          {invitation ? (
            <>
              <CardTitle>Join {invitation.leagueName}</CardTitle>
              <p>
                {invitation.inviterName} has invited you to join{" "}
                {invitation.leagueName}.
              </p>
              <fetcher.Form method="post">
                <input
                  type="hidden"
                  name="invitationId"
                  value={invitation.id}
                />
                <Button
                  type="submit"
                  block
                  variant="primary"
                  disabled={fetcher.state !== "idle"}
                >
                  {fetcher.state !== "idle" ? "Joining..." : "Accept invite"}
                </Button>
              </fetcher.Form>
            </>
          ) : (
            <>
              <CardTitle>Invite unavailable</CardTitle>
              <p>{error}</p>
              <Link to="/" className={buttonClassName({ block: true })}>
                Go to home page
              </Link>
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
