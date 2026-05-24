import type { SourceDefinition } from "../models/source-definition";

export type ParsedFeeRow = {
  visa_type: string;
  amount: number;
  currency: string;
};

export type ParseContext = {
  source: SourceDefinition;
  fetchedAt: string;
};

export type ParseResult = {
  rows: ParsedFeeRow[];
  parser_version: string;
  confidence: number;
};

export type FeeParser = {
  version: string;
  parse: (html: string, context: ParseContext) => ParseResult;
};
