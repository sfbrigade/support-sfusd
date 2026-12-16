import type { Partner } from "@/lib/recommender/survey";
import {
  SF_EDUCATION_FUND,
  VALENCIA_826,
  MISSION_BIT,
  GOOD_NEIGHBOR_LAB,
  type MatchResult,
} from "./matchResults";

export const PARTNER_MATCH_RESULTS: Record<Partner, MatchResult> = {
  "826": VALENCIA_826,
  MB: MISSION_BIT,
  EF: SF_EDUCATION_FUND,
  GNL: GOOD_NEIGHBOR_LAB,
};
