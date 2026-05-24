import type { ApplicationExport } from "./types";
import { exportToJsonString } from "./export";

const WA_TEXT_LIMIT = 3500;

type SummaryLabels = {
  header: string;
  name: string;
  passport: string;
  destination: string;
  dates: string;
  jsonAttached: string;
  jsonClipboard: string;
  dataBlockHeader: string;
};

function sectionString(
  applicant: Record<string, unknown>,
  section: string,
  field: string,
): string {
  const block = applicant[section];
  if (!block || typeof block !== "object") return "";
  const value = (block as Record<string, unknown>)[field];
  return typeof value === "string" ? value : "";
}

export function buildWhatsAppApplicationMessage(
  payload: ApplicationExport,
  labels: SummaryLabels,
): string {
  const { applicant } = payload;
  const firstName = sectionString(applicant, "personal", "firstName");
  const lastName = sectionString(applicant, "personal", "lastName");
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim() || "—";
  const passportNo = sectionString(applicant, "passport", "passportNumber");
  const destination =
    payload.meta.formFlow === "schengen"
      ? sectionString(applicant, "travel", "mainDestinationMemberState")
      : sectionString(applicant, "travel", "destinationCountry") ||
        sectionString(applicant, "travel", "usStayCity");
  const arrival = sectionString(applicant, "travel", "arrivalDate");
  const departure = sectionString(applicant, "travel", "departureDate");
  const lengthOfStay = sectionString(applicant, "travel", "lengthOfStay");
  const dates =
    arrival && departure
      ? `${arrival} → ${departure}`
      : arrival || (lengthOfStay ? `${arrival || "—"} (${lengthOfStay} gün)` : "—");

  const lines = [
    labels.header,
    "",
    `${labels.name}: ${fullName}`,
    `${labels.passport}: ${passportNo || "—"}`,
    `${labels.destination}: ${destination || "—"}`,
    `${labels.dates}: ${dates}`,
    "",
    labels.jsonClipboard,
  ];

  const compactJson = exportToJsonString(payload, false);
  const block = `\n--- ${labels.dataBlockHeader} ---\n${compactJson}`;

  if (lines.join("\n").length + block.length <= WA_TEXT_LIMIT) {
    return lines.join("\n") + block;
  }

  return [...lines, "", labels.jsonAttached].join("\n");
}
