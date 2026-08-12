export function adaptMissionToChallenge(mission) {
  const challenge = mission.challenge;
  return Object.freeze({
    ...challenge,
    id: challenge.id,
    unitId: "mission-forge",
    skillIds: challenge.skills.slice(),
    ageBand: "9-15",
    mode: challenge.mode,
    starter: { python: challenge.starter.python, blocksXml: "" },
    solution: null,
    solutionNotes: "Reference solutions stay private for Mission Forge activities.",
    __forge: Object.freeze({
      missionId: mission.missionId,
      shortCode: mission.shortCode,
      revision: mission.revision,
      archetype: mission.archetype,
      theme: mission.theme,
      story: mission.studentStory,
      passportSummary: mission.passportSummary,
      solutionRevealAllowed: false
    })
  });
}
