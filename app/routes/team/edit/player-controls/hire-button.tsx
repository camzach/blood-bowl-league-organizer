import { useFetcher } from "react-router";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Button } from "~/app/components/button";

type Props = {
  player: string;
  number: number;
  teamId: string;
};

export default function PlayerHirer({ player, number, teamId }: Props) {
  const fetcher = useFetcher();

  useFetcherErrorNotification(fetcher);

  const isSubmitting =
    fetcher.state === "submitting" || fetcher.state === "loading";

  if (isSubmitting) return <>Hiring...</>;

  return (
    <Button
      type="button"
      variant="primary"
      size="sm"
      onClick={() => {
        fetcher.submit(
          { action: "existing", player, number: number.toString() },
          { method: "post", action: `/team/${teamId}/edit/hire-player` },
        );
      }}
    >
      Hire!
    </Button>
  );
}
