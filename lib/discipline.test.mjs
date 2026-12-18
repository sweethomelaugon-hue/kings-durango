import test from "node:test";
import assert from "node:assert/strict";

import { findNewlySuspendedScorer } from "./discipline.ts";

test("findNewlySuspendedScorer respeta la jornada de cumplimiento y goleadores ya guardados", () => {
  const dylan = { player: "Dylan Marin", team: "Rival" };
  const playerEight = { player: "Jugador 8", team: "Martxel" };

  assert.equal(
    findNewlySuspendedScorer(
      [dylan],
      [dylan, playerEight],
      [{ ...dylan, suspensionRoundTitles: ["Jornada 8"] }],
      "Jornada 8",
    ),
    undefined,
  );

  assert.equal(
    findNewlySuspendedScorer(
      [],
      [dylan],
      [{ ...dylan, suspensionRoundTitles: ["Jornada 9"] }],
      "Jornada 8",
    ),
    undefined,
  );

  assert.deepEqual(
    findNewlySuspendedScorer(
      [],
      [dylan],
      [{ ...dylan, suspensionRoundTitles: ["Jornada 9"] }],
      "Jornada 9",
    ),
    dylan,
  );
});