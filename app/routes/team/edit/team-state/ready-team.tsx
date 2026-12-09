import { Die } from "~/app/components/die";
import { Modal } from "~/app/components/modal";
import { useEffect, useState } from "react";
import useTooltip from "~/app/components/tooltip";
import { useFetcher, useNavigate } from "react-router";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import {
  expensiveMistakesTier,
  getExpensiveMistake,
} from "~/app/utils/expensive-mistakes";
import { Button } from "~/app/components/button";
import { Badge } from "~/app/components/badge";
import { BaseTable } from "~/app/components/table";
import styles from "./team-state.module.css";

type Props = {
  teamId: string;
  treasury: number;
};

const mistakeBadges = {
  "Crisis Averted": <CrisisAverted />,
  "Minor Incident": <MinorIncident />,
  "Major Incident": <MajorIncident />,
  Catastrophe: <Catastrophe />,
};

export default function ReadyButton({ teamId, treasury }: Props) {
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const [warningOpen, setWarningOpen] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const tableOffset = expensiveMistakesTier(treasury);

  useFetcherErrorNotification(fetcher);

  const result = fetcher.data?.data;
  const isSubmitting =
    fetcher.state === "submitting" || fetcher.state === "loading";

  useEffect(() => {
    // Navigate to view page on success (after showing result modal if needed)
    if (fetcher.data?.success && !showResult) {
      navigate(`/team/${teamId}`, { replace: true });
    }
  }, [fetcher.data?.success, showResult, navigate, teamId]);

  return (
    <>
      {treasury >= 100000 && result && showResult && (
        <Modal
          isOpen
          onRequestClose={() => setShowResult(false)}
          title="Expensive Mistakes Result"
        >
          <div className={styles.mistakeResult}>
            <Die result={result.expensiveMistakeRoll} />
            {result.expensiveMistake}
            {" - Lost "}
            {result.expensiveMistakesCost}
            {" gold!"}
            <Button
              type="button"
              variant="primary"
              onClick={(): void => {
                setShowResult(false);
              }}
            >
              OK
            </Button>
          </div>
        </Modal>
      )}
      <Modal
        isOpen={warningOpen}
        onRequestClose={() => setWarningOpen(false)}
        title="Expensive Mistakes Warning"
      >
        <p className={styles.paragraph}>
          Warning: You have more than {tableOffset}00k in your treasury!
        </p>
        <p className={styles.paragraph}>
          You are at risk of losing money to Expensive Mistakes. Spend some more
          to reduce your risk.
        </p>
        <BaseTable className={styles.resultTable}>
          <thead>
            <tr>
              <th>Die Roll</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {Array.from(Array(6), (_, i) => {
              return (
                <tr key={i}>
                  <td>
                    <Die result={i + 1} />
                  </td>
                  <td>{mistakeBadges[getExpensiveMistake(treasury, i + 1)]}</td>
                </tr>
              );
            })}
          </tbody>
        </BaseTable>
        <div className={styles.buttonRow}>
          <Button
            type="button"
            variant="warning"
            className={styles.buttonGrow}
            onClick={() => {
              setWarningOpen(false);
              fetcher.submit(
                { action: "ready" },
                {
                  defaultShouldRevalidate: false,
                  method: "post",
                  action: `/team/${teamId}/edit/state`,
                },
              );
              if (treasury >= 100000) setShowResult(true);
            }}
          >
            Continue Anyways
          </Button>
          <Button
            type="button"
            variant="primary"
            className={styles.buttonGrow}
            onClick={() => setWarningOpen(false)}
          >
            Return to Editor
          </Button>
        </div>
      </Modal>
      {isSubmitting ? (
        "Submitting..."
      ) : (
        <Button
          type="button"
          variant={treasury >= 100000 ? "warning" : "primary"}
          onClick={() => {
            if (treasury >= 100000) {
              setWarningOpen(true);
            } else {
              fetcher.submit(
                { action: "ready" },
                { method: "post", action: `/team/${teamId}/edit/state` },
              );
            }
          }}
        >
          Ready for next game
        </Button>
      )}
    </>
  );
}

function CrisisAverted() {
  const [Tooltip, tooltipId] = useTooltip();
  return (
    <>
      <a data-tooltip-id={tooltipId}>
        <Badge variant="success">Crisis Averted</Badge>
      </a>
      <Tooltip>No gold lost</Tooltip>
    </>
  );
}

function MinorIncident() {
  const [Tooltip, tooltipId] = useTooltip();
  return (
    <>
      <a data-tooltip-id={tooltipId}>
        <Badge variant="info">Minor Incident</Badge>
      </a>
      <Tooltip>Lose D3 x 10,000 gold</Tooltip>
    </>
  );
}

function MajorIncident() {
  const [Tooltip, tooltipId] = useTooltip();
  return (
    <>
      <a data-tooltip-id={tooltipId}>
        <Badge variant="warning">Major Incident</Badge>
      </a>
      <Tooltip>Lose half of your treasury (rounded down)</Tooltip>
    </>
  );
}

function Catastrophe() {
  const [Tooltip, tooltipId] = useTooltip();
  return (
    <>
      <a data-tooltip-id={tooltipId}>
        <Badge variant="error">Catastrophe</Badge>
      </a>
      <Tooltip>Lose all but 2D6 x 10,000 gold</Tooltip>
    </>
  );
}
