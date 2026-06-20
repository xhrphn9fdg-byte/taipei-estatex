export const ORACLE_STORAGE_KEY = "taipei-estatex-oracle-snapshot";

export const oracleScenarios = [
  {
    id: "fully-occupied",
    label: "Fully Occupied",
    occupancyRate: 1,
    marketAdjustment: 1
  },
  {
    id: "normal-month",
    label: "Normal Month",
    occupancyRate: 0.92,
    marketAdjustment: 1.02
  },
  {
    id: "vacancy-risk",
    label: "Vacancy Risk",
    occupancyRate: 0.85,
    marketAdjustment: 0.95
  }
] as const;

export type OracleScenarioId = (typeof oracleScenarios)[number]["id"];

export type OracleSnapshot = {
  scenarioId: OracleScenarioId;
  updatedAt: string;
};

export const defaultOracleScenarioId: OracleScenarioId = "normal-month";

export function getOracleScenario(scenarioId: OracleScenarioId) {
  return (
    oracleScenarios.find((scenario) => scenario.id === scenarioId) ??
    oracleScenarios[1]
  );
}

export function calculateOracleGrossRent(
  baseRent: number,
  scenarioId: OracleScenarioId
) {
  const scenario = getOracleScenario(scenarioId);
  return baseRent * scenario.occupancyRate * scenario.marketAdjustment;
}

export function createOracleSnapshot(
  scenarioId: OracleScenarioId = defaultOracleScenarioId
): OracleSnapshot {
  return { scenarioId, updatedAt: new Date().toISOString() };
}

export function readOracleSnapshot(): OracleSnapshot | null {
  if (typeof window === "undefined") return null;

  try {
    const saved = JSON.parse(localStorage.getItem(ORACLE_STORAGE_KEY) ?? "null") as
      | Partial<OracleSnapshot>
      | null;
    const scenarioExists = oracleScenarios.some(
      (scenario) => scenario.id === saved?.scenarioId
    );

    if (scenarioExists && typeof saved?.updatedAt === "string") {
      return saved as OracleSnapshot;
    }
  } catch {
    // Ignore invalid local data and restore the default snapshot.
  }

  return null;
}

export function saveOracleSnapshot(snapshot: OracleSnapshot) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ORACLE_STORAGE_KEY, JSON.stringify(snapshot));
}
