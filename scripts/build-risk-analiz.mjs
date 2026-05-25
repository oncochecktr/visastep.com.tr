import fs from "node:fs";

const src = fs.readFileSync("app/degerlendirme/RiskAnaliz.tsx", "utf8").split(/\r?\n/);
const header = `"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ResultDisclaimer } from "@/app/components/assessment/AssessmentDisclaimers";
import { assessmentCopy } from "@/lib/locales/assessment";
import type { Locale } from "@/lib/locales/home";
import type {
  AktifVize,
  Amac,
  AssessmentEngineResult,
  AssessmentFormData,
  AssessmentSeverity,
  Bakiye,
  Gelir,
  GelirDuzen,
  Hedef,
  Istihdam,
  Masraf,
  Medeni,
  Ret,
  RetSebep,
  Sure,
  Yas,
  Yurtdisi,
} from "@/lib/visa-assessment/form-types";
import { runAssessment } from "@/lib/visa-assessment/engine";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

type FormData = AssessmentFormData;
type AnalysisResult = AssessmentEngineResult;

`;

const body = src.slice(323).join("\n");
fs.writeFileSync("app/components/assessment/RiskAnaliz.tsx", header + body, "utf8");
