import type { FormFlow } from "./flow";
import { getFormStepIds, type GetFormStepIdsOptions } from "./step-ids";
import type { ApplicationFormData, FormStepId } from "./types";
import { validateUsAddressStep } from "./validate-us-address";
import { validateUsContactStep } from "./validate-us-contact";
import { validateUsFamilyStep } from "./validate-us-family";
import { validateUsAdditionalPointOfContactStep } from "./validate-us-additional-point-of-contact";
import { validateUsCrewVisaStep } from "./validate-us-crew-visa";
import { validateUsSevisStep } from "./validate-us-sevis";
import { validateUsWorkEducationStep } from "./validate-us-work-education";
import { validateUsPreviousTravelStep } from "./validate-us-previous-travel";
import { validateUsTravelCompanionsStep } from "./validate-us-travel-companions";
import { validateUsTravelStep } from "./validate-us-travel";
import { validateUsPassportStep } from "./validate-us-passport";
import { validateUsPersonalStep } from "./validate-us-personal";
import { validateUsSecurityBackgroundStep } from "./validate-us-security-background";
import { validateSchengenPersonalStep } from "./validate-schengen-personal";
import { validateSchengenPassportStep } from "./validate-schengen-passport";
import { validateSchengenAddressStep } from "./validate-schengen-address";
import { validateSchengenProfessionStep } from "./validate-schengen-profession";
import { validateSchengenTravelStep } from "./validate-schengen-travel";
import { validateSchengenExpensesStep } from "./validate-schengen-expenses";
import { validateSimpleAddressStep } from "./validate-simple-address";

const REQUIRED: Partial<Record<FormStepId, readonly string[]>> = {
  personal: ["firstName", "lastName", "birthDate"],
  passport: ["tcKimlikNo", "passportNumber", "expiryDate"],
  address: ["street", "city", "country"],
  profession: ["occupation"],
  travel: ["destinationCountry", "arrivalDate", "departureDate"],
  education: ["level"],
};

function sectionValue(section: Record<string, string>, key: string): string {
  return section[key] ?? "";
}

export function validateStep(stepId: FormStepId, data: ApplicationFormData): string[] {
  const keys = REQUIRED[stepId];
  if (!keys) return [];
  const section = data[stepId as keyof ApplicationFormData] as Record<string, string>;
  return keys.filter((key) => !sectionValue(section, key).trim());
}

const FLOW_REQUIRED: Record<FormFlow, Partial<Record<FormStepId, readonly string[]>>> = {
  general: REQUIRED,
  us: {},
  schengen: { ...REQUIRED, education: [] },
};

export function validateStepForFlow(
  stepId: FormStepId,
  data: ApplicationFormData,
  flow: FormFlow,
): string[] {
  if (flow === "us" && stepId === "personal") {
    return validateUsPersonalStep(data);
  }
  if (flow === "schengen" && stepId === "personal") {
    return validateSchengenPersonalStep(data);
  }
  if (flow === "schengen" && stepId === "address") {
    return validateSchengenAddressStep(data);
  }
  if (flow === "general" && stepId === "address") {
    return validateSimpleAddressStep(data);
  }
  if (flow === "schengen" && stepId === "passport") {
    return validateSchengenPassportStep(data);
  }
  if (flow === "schengen" && stepId === "profession") {
    return validateSchengenProfessionStep(data);
  }
  if (flow === "schengen" && stepId === "travel") {
    return validateSchengenTravelStep(data);
  }
  if (flow === "schengen" && stepId === "education") {
    return validateSchengenExpensesStep(data);
  }
  if (flow === "us" && stepId === "passport") {
    return validateUsPassportStep(data);
  }
  if (flow === "us" && stepId === "address") {
    return validateUsAddressStep(data);
  }
  if (flow === "us" && stepId === "travel") {
    return validateUsTravelStep(data);
  }
  if (flow === "us" && stepId === "travelCompanions") {
    return validateUsTravelCompanionsStep(data);
  }
  if (flow === "us" && stepId === "previousUsTravel") {
    return validateUsPreviousTravelStep(data);
  }
  if (flow === "us" && stepId === "usContact") {
    return validateUsContactStep(data);
  }
  if (flow === "us" && stepId === "family") {
    return validateUsFamilyStep(data);
  }
  if (flow === "us" && stepId === "workEducation") {
    return validateUsWorkEducationStep(data);
  }
  if (flow === "us" && stepId === "additionalPointOfContact") {
    return validateUsAdditionalPointOfContactStep(data);
  }
  if (flow === "us" && stepId === "sevis") {
    return validateUsSevisStep(data);
  }
  if (flow === "us" && stepId === "crewVisa") {
    return validateUsCrewVisaStep(data);
  }
  if (flow === "us" && stepId === "securityBackground") {
    return validateUsSecurityBackgroundStep(data);
  }
  const keys = FLOW_REQUIRED[flow][stepId];
  if (!keys) return [];
  const section = data[stepId as keyof ApplicationFormData] as Record<string, string>;
  return keys.filter((key) => !sectionValue(section, key).trim());
}

export function validateAll(
  data: ApplicationFormData,
  flow: FormFlow = "general",
  options?: GetFormStepIdsOptions,
): Partial<Record<FormStepId, string[]>> {
  const steps = getFormStepIds(flow, options);
  const errors: Partial<Record<FormStepId, string[]>> = {};
  for (const step of steps) {
    const miss = validateStepForFlow(step, data, flow);
    if (miss.length) errors[step] = miss;
  }
  return errors;
}
