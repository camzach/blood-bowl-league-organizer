import { useContext } from "react";
import { useForm } from "react-hook-form";
import { authClient } from "~/app/utils/auth.client";
import { useNavigate } from "react-router";
import { notificationContext } from "~/app/components/notification-provider";
import { Button } from "~/app/components/button";
import styles from "./create-league.module.css";
import { Input } from "~/app/components/form";
import { Container } from "~/app/components/container";
import { PageTitle } from "~/app/components/page-title";

type Inputs = { leagueName: string };

export default function CreateLeaguePage() {
  const navigate = useNavigate();
  const sendNotification = useContext(notificationContext);
  const { register, handleSubmit, formState } = useForm<Inputs>();

  return (
    <Container>
      <PageTitle>Create New League</PageTitle>
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit(
          async ({ leagueName }) => {
            const name = leagueName.trim();
            try {
              const { error } = await authClient.organization.create({
                name,
                slug: name.toLowerCase().replace(/\s+/g, "-"),
              });
              if (error) {
                sendNotification({
                  text: error.message ?? "Failed to create league",
                  time: 5000,
                });
                return;
              }
              await navigate("/");
            } catch (error) {
              sendNotification({
                text:
                  error instanceof Error
                    ? error.message
                    : "Failed to create league",
                time: 5000,
              });
            }
          },
          ({ leagueName }) => {
            sendNotification({
              text: leagueName?.message ?? "League name is required",
              time: 5000,
            });
          },
        )}
      >
        <label className={styles.label} htmlFor="leagueName">
          League Name
        </label>
        <Input
          id="leagueName"
          type="text"
          placeholder="Type here"
          block
          {...register("leagueName", {
            validate: (value) =>
              value.trim() !== "" || "League name is required",
          })}
        />
        <Button
          type="submit"
          variant="primary"
          className={styles.submit}
          disabled={formState.isSubmitting}
        >
          Create League
        </Button>
      </form>
    </Container>
  );
}
