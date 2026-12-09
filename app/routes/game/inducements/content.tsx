"use client";
import { useEffect, useState } from "react";
import InducementSelector from "./inducement-selector";
import { toggleStar } from "./star-selection";
import type { SelectableStar } from "./star-selection";
import { useFetcher, useNavigate } from "react-router";
import { useFetcherErrorNotification } from "~/app/hooks/use-fetcher-error-notification";
import { Button } from "~/app/components/button";

type InducementArray = Array<{ name: string; price: number; max: number }>;
type StarsArray = SelectableStar[];

type Props = {
  inducements: [InducementArray, InducementArray];
  stars: [StarsArray, StarsArray];
  pettyCash: [number, number];
  treasury: [number, number];
  gameId: string;
  teams: [string, string];
};

type ChoicesType = {
  stars: string[];
  inducements: Record<string, number>;
};

export default function Content(props: Props) {
  const [homeInducements, awayInducements] = props.inducements;
  const [homeStars, awayStars] = props.stars;
  const [homePettyCash, awayPettyCash] = props.pettyCash;
  const [homeTreasury, awayTreasury] = props.treasury;
  const [homeTeam, awayTeam] = props.teams;
  const fetcher = useFetcher();
  const navigate = useNavigate();

  useFetcherErrorNotification(fetcher);

  const [homeChoices, setHomeChoices] = useState<ChoicesType>({
    stars: [],
    inducements: {},
  });
  const [awayChoices, setAwayChoices] = useState<ChoicesType>({
    stars: [],
    inducements: {},
  });

  function handleChooseInducement(options: {
    team: "home" | "away";
    choice:
      | {
          inducement: string;
          quantity: number;
        }
      | {
          star: string;
          chosen: boolean;
        };
  }) {
    const func = options.team === "home" ? setHomeChoices : setAwayChoices;
    const teamStars = options.team === "home" ? homeStars : awayStars;
    func((old) => {
      const inducements = old.inducements;
      let stars = old.stars;
      if ("inducement" in options.choice) {
        inducements[options.choice.inducement] = options.choice.quantity;
      } else {
        const { star: starName, chosen } = options.choice;
        const star = teamStars.find((s) => s.name === starName);
        if (star) stars = toggleStar(stars, star, chosen);
      }
      return { ...old, inducements, stars };
    });
  }

  const submit = () => {
    fetcher.submit(
      {
        action: "purchase-inducements",
        gameId: props.gameId,
        home: {
          stars: homeChoices.stars,
          inducements: Object.entries(homeChoices.inducements)
            .filter(([, quantity]) => quantity > 0)
            .map(([name, quantity]) => ({ name, quantity })),
        },
        away: {
          stars: awayChoices.stars,
          inducements: Object.entries(awayChoices.inducements)
            .filter(([, quantity]) => quantity > 0)
            .map(([name, quantity]) => ({ name, quantity })),
        },
      },
      {
        action: `/game/${props.gameId}/action`,
        method: "post",
        encType: "application/json",
      },
    );
  };

  useEffect(() => {
    // Navigate when successful - loader will handle showing correct state
    if (fetcher.data?.success) {
      navigate(`/game/${props.gameId}`, { replace: true });
    }
  }, [fetcher.data?.success, props.gameId, navigate]);

  const calculateTotalCost = (from: "home" | "away"): number => {
    const choices = from === "home" ? homeChoices : awayChoices;
    const inducements = from === "home" ? homeInducements : awayInducements;
    const stars = from === "home" ? homeStars : awayStars;
    const inducementCosts = Object.entries(choices.inducements).reduce(
      (acc, [name, qty]) => {
        return (
          acc + (inducements.find((i) => i.name === name)?.price ?? 0) * qty
        );
      },
      0,
    );
    const starCosts = choices.stars.reduce((acc, name) => {
      return acc + (stars.find((s) => s.name === name)?.hiringFee ?? 0);
    }, 0);
    return starCosts + inducementCosts;
  };

  const homeInducementCost = calculateTotalCost("home");
  const awayInducementCost = calculateTotalCost("away");

  let treasuryCostHome = 0;
  let homeFinalPettyCash = homePettyCash;
  let treasuryCostAway = 0;
  let awayFinalPettyCash = awayPettyCash;

  if (homePettyCash > 0) {
    treasuryCostAway = Math.max(0, awayInducementCost - awayPettyCash);
    treasuryCostHome = Math.max(
      0,
      homeInducementCost - (homePettyCash + treasuryCostAway),
    );
    homeFinalPettyCash += treasuryCostAway;
  } else if (awayPettyCash > 0) {
    treasuryCostHome = Math.max(0, homeInducementCost - homePettyCash);
    treasuryCostAway = Math.max(
      0,
      awayInducementCost - (awayPettyCash + treasuryCostHome),
    );
    awayFinalPettyCash += treasuryCostHome;
  }

  const isLoading = fetcher.state !== "idle";

  return (
    <>
      <div
        className="mx-auto grid w-3/5 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)]"
        style={{ placeItems: "start center" }}
      >
        <div>
          <h2 className="text-bold text-2xl">{homeTeam}</h2>
          {homePettyCash > 0 ? (
            <>
              Petty Cash:{" "}
              {Math.max(0, homeFinalPettyCash - calculateTotalCost("home"))}
            </>
          ) : (
            <>
              Treasury:{" "}
              {homeTreasury -
                Math.max(0, calculateTotalCost("home") - homeFinalPettyCash)}
            </>
          )}
          <br />
          Total Cost: {calculateTotalCost("home")}
        </div>
        <div>
          Treasury Transfer
          <br />
          {homePettyCash > 0 ? "<==" : "==>"}
          <br />
          {homePettyCash > 0 ? treasuryCostAway : treasuryCostHome}
        </div>
        <div>
          <h2 className="text-bold text-2xl">{awayTeam}</h2>
          {awayPettyCash > 0 ? (
            <>
              Petty Cash:{" "}
              {Math.max(0, awayFinalPettyCash - calculateTotalCost("away"))}
            </>
          ) : (
            <>
              Treasury:{" "}
              {awayTreasury -
                Math.max(0, calculateTotalCost("away") - awayFinalPettyCash)}
            </>
          )}
          <br />
          Total Cost: {calculateTotalCost("away")}
        </div>
        <section aria-label={`${homeTeam} inducements`}>
          <InducementSelector
            inducements={homeInducements}
            stars={homeStars}
            choices={homeChoices}
            onUpdate={(choice): void => {
              handleChooseInducement({ team: "home", choice });
            }}
          />
        </section>
        <Button type="button" onClick={submit} disabled={isLoading}>
          {isLoading ? "Submitting..." : "Done :)"}
        </Button>
        <section aria-label={`${awayTeam} inducements`}>
          <InducementSelector
            inducements={awayInducements}
            stars={awayStars}
            choices={awayChoices}
            onUpdate={(choice): void => {
              handleChooseInducement({ team: "away", choice });
            }}
          />
        </section>
      </div>
    </>
  );
}
