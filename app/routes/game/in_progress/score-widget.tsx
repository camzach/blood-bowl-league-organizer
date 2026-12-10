"use client";
import classNames from "classnames";
import { RefObject, useMemo } from "react";
import { useEffect, useRef } from "react";
import { z } from "zod";
import InjuryButton from "./injury-button";
import SPPButton from "./spp-button";
import TDButton from "./touchdown-button";
import { Fireworks } from "fireworks-js";
import SubmitButton from "./submit-button";
import PlayerUpdatesButton from "./player-updates-button";
import { nanoid } from "nanoid";
import { gameEvent } from "../game-events";
import { useSearchParams } from "react-router";
import { Join } from "~/app/components/join";
import styles from "./in-progress.module.css";

type BasePlayer = {
  id: string;
  name: string | null;
  number: number;
  missNextGame: boolean;
  keywords: { name: string; canBeHated: boolean }[];
};

type StarPlayer = {
  name: string;
  keywords: { name: string; canBeHated: boolean }[];
};

type Props = {
  gameId: string;
} & Record<
  "home" | "away",
  {
    id: string;
    name: string;
    rerolls: number;
    fanFactor: number;
    assistantCoaches: number;
    cheerleaders: number;
    song?: string;
    starPlayers: StarPlayer[];
  } & Record<
    "players" | "journeymen",
    Array<BasePlayer & { nigglingInjuries: number }>
  >
>;

export type GameState = Array<z.infer<typeof gameEvent> & { eventId: string }>;

export default function ScoreWidget({ home, away, gameId }: Props) {
  const homeSongRef = useRef<HTMLAudioElement>(null);
  const awaySongRef = useRef<HTMLAudioElement>(null);

  const [searchParams, setSearchParams] = useSearchParams();

  const gameState: GameState = useMemo(() => {
    const param = searchParams.get("gameState");
    if (!param) return [];
    try {
      return JSON.parse(atob(decodeURIComponent(param)));
    } catch {
      return [];
    }
  }, [searchParams]);

  const setGameState = (updater: (old: GameState) => GameState) => {
    const newState = updater(gameState);
    const encoded = encodeURIComponent(btoa(JSON.stringify(newState)));
    setSearchParams({ gameState: encoded });
  };

  const playerToTeamMap = useMemo(() => {
    const map = new Map<string, "home" | "away">();
    for (const player of [...home.players, ...home.journeymen]) {
      map.set(player.id, "home");
    }
    for (const player of home.starPlayers) {
      map.set(player.name, "home");
    }
    for (const player of [...away.players, ...away.journeymen]) {
      map.set(player.id, "away");
    }
    for (const player of away.starPlayers) {
      map.set(player.name, "away");
    }
    return map;
  }, [
    away.journeymen,
    away.players,
    away.starPlayers,
    home.journeymen,
    home.players,
    home.starPlayers,
  ]);
  const idToPlayerMap = useMemo(() => {
    const map = new Map<string, BasePlayer>();
    for (const player of [
      ...home.players,
      ...home.journeymen,
      ...away.players,
      ...away.journeymen,
    ]) {
      map.set(player.id, player);
    }
    for (const player of [...home.starPlayers, ...away.starPlayers]) {
      map.set(player.name, {
        name: player.name,
        id: player.name,
        number: 0,
        missNextGame: false,
        keywords: player.keywords,
      });
    }
    return map;
  }, [
    away.journeymen,
    away.players,
    away.starPlayers,
    home.journeymen,
    home.players,
    home.starPlayers,
  ]);

  function dispatchEvent(e: z.infer<typeof gameEvent>) {
    setGameState((old) => [...old, { ...e, eventId: nanoid() }]);
  }

  const fireworksCanvas = useRef<HTMLCanvasElement>(null);
  const fireworks: RefObject<Fireworks | null> = useRef(null);
  useEffect(() => {
    if (!fireworksCanvas.current) return;
    fireworks.current = new Fireworks(fireworksCanvas.current);
  }, []);

  const onTD = (
    team: "home" | "away",
    player: string,
    playerType: "player" | "star",
  ): void => {
    dispatchEvent({
      type: "touchdown",
      player: player,
      playerType,
    });

    const fw = fireworks.current;
    fw?.start();
    const audio = team === "home" ? homeSongRef.current : awaySongRef.current;
    const otherAudio =
      team === "home" ? awaySongRef.current : homeSongRef.current;
    if (otherAudio) {
      otherAudio.pause();
      otherAudio.currentTime = 0;
    }
    if (audio) {
      audio.play().catch(() => {
        setTimeout(() => {
          fw?.stop();
        }, 5000);
      });
      audio.onended = () => {
        fw?.stop();
      };
    } else {
      setTimeout(() => fw?.stop(), 5000);
    }
    if (player === undefined) return;
  };

  const [touchdowns, casualties] = gameState.reduce(
    (acc, curr) => {
      const [touchdowns, casualties] = acc;

      if (curr.type === "touchdown") {
        const team = playerToTeamMap.get(curr.player) === "home" ? 0 : 1;
        touchdowns[team] += 1;
      }
      if (curr.type === "casualty" && curr.injury.causedBy?.type === "player") {
        const team =
          playerToTeamMap.get(curr.injury.causedBy.player) === "home" ? 0 : 1;
        casualties[team] += 1;
      }

      return acc;
    },
    [
      [0, 0],
      [0, 0],
    ],
  );

  return (
    <div className={styles.widget}>
      <div className={styles.fireworks}>
        <canvas ref={fireworksCanvas} className={styles.fireworksCanvas} />
      </div>

      <div className={classNames(styles.team, styles.home)}>
        <h2 className={styles.teamName}>{home.name}</h2>
        <span className={classNames(styles.stats, styles.statsReverse)}>
          <span>Rerolls: {home.rerolls}</span>
          <span>Coaches: {home.assistantCoaches}</span>
          <span>Cheerleaders: {home.cheerleaders}</span>
          <span>Fan Factor: {home.fanFactor}</span>
        </span>
        <span className={styles.counter}>
          <TDButton
            outline
            variant="accent"
            size="sm"
            className={styles.inlineButton}
            ariaLabel={`Record touchdown for ${home.name}`}
            onSubmit={(player, type) => onTD("home", player, type)}
            players={home.players}
            journeymen={home.journeymen}
            stars={home.starPlayers.map((p) => p.name)}
          >
            +1
          </TDButton>
          Touchdowns {touchdowns[0]}
        </span>
        <span className={styles.counter}>
          <InjuryButton
            outline
            variant="accent"
            size="sm"
            className={styles.inlineButton}
            ariaLabel={`Record casualty caused by ${home.name}`}
            onSubmit={dispatchEvent}
            actors={{
              players: home.players,
              journeymen: home.journeymen,
              stars: home.starPlayers,
            }}
            targets={{
              players: away.players,
              journeymen: away.journeymen,
              stars: away.starPlayers,
            }}
          >
            +1
          </InjuryButton>
          Casualties {casualties[0]}
        </span>
        <SPPButton
          onSubmit={dispatchEvent}
          players={home.players}
          journeymen={home.journeymen}
          outline
          variant="accent"
          size="sm"
          ariaLabel={`Record SPP for ${home.name}`}
        >
          SPP
        </SPPButton>
        {home.song && <audio src={`/songs/${home.id}`} ref={homeSongRef} />}
      </div>
      <div className={classNames(styles.team, styles.away)}>
        <h2 className={styles.teamName}>{away.name}</h2>
        <span className={styles.stats}>
          <span>Rerolls: {away.rerolls}</span>
          <span>Coaches: {away.assistantCoaches}</span>
          <span>Cheerleaders: {away.cheerleaders}</span>
          <span>Fan Factor: {away.fanFactor}</span>
        </span>
        <span className={styles.counter}>
          {touchdowns[1]} Touchdowns
          <TDButton
            outline
            variant="accent"
            size="sm"
            className={styles.inlineButton}
            ariaLabel={`Record touchdown for ${away.name}`}
            onSubmit={(player, type) => onTD("away", player, type)}
            players={away.players}
            journeymen={away.journeymen}
            stars={away.starPlayers.map((p) => p.name)}
          >
            +1
          </TDButton>
        </span>
        <span className={styles.counter}>
          {casualties[1]} Casualties
          <InjuryButton
            outline
            variant="accent"
            size="sm"
            className={styles.inlineButton}
            ariaLabel={`Record casualty caused by ${away.name}`}
            onSubmit={dispatchEvent}
            actors={{
              players: away.players,
              journeymen: away.journeymen,
              stars: away.starPlayers,
            }}
            targets={{
              players: home.players,
              journeymen: home.journeymen,
              stars: home.starPlayers,
            }}
          >
            +1
          </InjuryButton>
        </span>
        <SPPButton
          onSubmit={dispatchEvent}
          players={away.players}
          journeymen={away.journeymen}
          outline
          variant="accent"
          size="sm"
          ariaLabel={`Record SPP for ${away.name}`}
        >
          SPP
        </SPPButton>
        {away.song && <audio src={`/songs/${away.id}`} ref={awaySongRef} />}
      </div>
      <Join className={styles.controls}>
        <SubmitButton
          events={gameState}
          gameId={gameId}
          homeTeam={home}
          awayTeam={away}
          outline
        />
        <InjuryButton
          onSubmit={dispatchEvent}
          targets={{
            players: home.players,
            journeymen: home.journeymen,
            stars: home.starPlayers,
          }}
          outline
        >
          Casualty (non-Block) (home)
        </InjuryButton>
        <InjuryButton
          onSubmit={dispatchEvent}
          targets={{
            players: away.players,
            journeymen: away.journeymen,
            stars: away.starPlayers,
          }}
          outline
        >
          Casualty (non-Block) (away)
        </InjuryButton>
        <PlayerUpdatesButton
          events={gameState}
          removeEvent={(eventId) =>
            setGameState((old) => old.filter((e) => e.eventId !== eventId))
          }
          playerMap={idToPlayerMap}
        />
      </Join>
    </div>
  );
}
