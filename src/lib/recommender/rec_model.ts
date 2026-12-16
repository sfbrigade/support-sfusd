import {
  PARTNERS,
  SURVEY,
  type OptionId,
  type Partner,
  type QuestionId,
  type Scores,
  type SurveyAnswers,
} from "./survey";

// Weights are whole numbers 0-5, as in the Model Template sheets.
export type Weight = 0 | 1 | 2 | 3 | 4 | 5;

// How strongly selecting an option points to each partner.
export type PartnerWeights = Readonly<Record<Partner, Weight>>;

// A weight for every option of every question.
export type Weights = {
  readonly [Q in QuestionId]: {
    readonly [O in OptionId<Q>]: PartnerWeights;
  };
};

export type RuleId = "contact" | "hs" | "ip" | "weekly" | "weekday";

// A rule passes when any of the listed options is selected.
export interface Rule {
  readonly description: string;
  readonly anyOf: { readonly [Q in QuestionId]?: readonly OptionId<Q>[] };
}

export type Rules = Readonly<Record<RuleId, Rule>>;

// The rules a volunteer must pass to be matched with each partner.
export type PartnerRequirements = Readonly<Record<Partner, readonly RuleId[]>>;

export type RuleResults = Record<RuleId, boolean>;
export type ValidPartners = Record<Partner, boolean>;

const keys = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];

export class Recommender {
  _weights: Weights = {
    motivation: {
      general_support: { "826": 0, MB: 0, EF: 0, GNL: 0 },
      local_school: { "826": 2, MB: 2, EF: 3, GNL: 5 },
      alumni: { "826": 0, MB: 0, EF: 0, GNL: 0 },
      current_parent: { "826": 0, MB: 0, EF: 0, GNL: 0 },
      alumni_parent: { "826": 0, MB: 0, EF: 0, GNL: 0 },
      share_skills: { "826": 3, MB: 4, EF: 3, GNL: 0 },
      other: { "826": 0, MB: 0, EF: 0, GNL: 0 },
    },
    interests: {
      cs_tutoring: { "826": 0, MB: 5, EF: 2, GNL: 0 },
      writing_literacy: { "826": 5, MB: 2, EF: 3, GNL: 0 },
      college_career: { "826": 1, MB: 4, EF: 4, GNL: 0 },
      classroom_support: { "826": 4, MB: 4, EF: 5, GNL: 0 },
      event: { "826": 0, MB: 5, EF: 0, GNL: 2 },
      admin: { "826": 0, MB: 2, EF: 0, GNL: 3 },
      translation: { "826": 0, MB: 0, EF: 0, GNL: 0 },
      flexible: { "826": 2, MB: 2, EF: 4, GNL: 5 },
      other: { "826": 0, MB: 0, EF: 0, GNL: 0 },
    },
    grade: {
      elementary: { "826": 4, MB: 0, EF: 3, GNL: 0 },
      middle: { "826": 4, MB: 0, EF: 3, GNL: 0 },
      high: { "826": 4, MB: 4, EF: 3, GNL: 0 },
    },
    student_contact: {
      direct_1to1: { "826": 4, MB: 2, EF: 5, GNL: 0 },
      classroom: { "826": 4, MB: 4, EF: 5, GNL: 0 },
      behind_scenes: { "826": 0, MB: 4, EF: 0, GNL: 5 },
    },
    availability: {
      weekday_morning_ip: { "826": 2, MB: 1, EF: 2, GNL: 1 },
      weekday_morning_remote: { "826": 0, MB: 1, EF: 0, GNL: 1 },
      weekday_afternoon_ip: { "826": 2, MB: 3, EF: 0, GNL: 1 },
      weekday_afternoon_remote: { "826": 0, MB: 3, EF: 0, GNL: 1 },
      weekday_evening: { "826": 0, MB: 0, EF: 0, GNL: 1 },
      weekends_ip: { "826": 2, MB: 0, EF: 0, GNL: 1 },
      flexible_schedule: { "826": 0, MB: 0, EF: 0, GNL: 0 },
    },
    frequency: {
      weekly: { "826": 1, MB: 1, EF: 2, GNL: 1 },
      monthly: { "826": 1, MB: 1, EF: 0, GNL: 1 },
      ad_hoc: { "826": 1, MB: 3, EF: 0, GNL: 2 },
      unsure: { "826": 0, MB: 0, EF: 0, GNL: 0 },
    },
    specific: {
      specific_school: { "826": 1, MB: 1, EF: 2, GNL: 3 },
      specific_neighborhood: { "826": 2, MB: 2, EF: 2, GNL: 5 },
      priority_school: { "826": 2, MB: 2, EF: 5, GNL: 1 },
    },
  };
  _rules: Rules = {
    contact: {
      description: "Willing to have direct contact with kids",
      anyOf: { student_contact: ["direct_1to1", "classroom"] },
    },
    hs: {
      description: "Wants to work with HS",
      anyOf: { grade: ["high"] },
    },
    ip: {
      description: "Available in-person",
      anyOf: {
        availability: [
          "weekday_morning_ip",
          "weekday_afternoon_ip",
          "weekends_ip",
        ],
      },
    },
    weekly: {
      description: "Weekly freq required",
      anyOf: { frequency: ["weekly"] },
    },
    weekday: {
      description: "Weekday avail required",
      anyOf: {
        availability: [
          "weekday_morning_ip",
          "weekday_morning_remote",
          "weekday_afternoon_ip",
          "weekday_afternoon_remote",
          "flexible_schedule",
        ],
      },
    },
  };

  _partners = PARTNERS;
  _partner_requirements: PartnerRequirements = {
    "826": ["contact", "ip"],
    MB: ["hs", "contact"],
    EF: ["weekday", "weekly", "ip"],
    GNL: [],
  };

  // The option ids selected for a question, as plain strings.
  selected(x: SurveyAnswers, q: QuestionId): readonly string[] {
    return x[q] as readonly string[];
  }
  apply_rules(x: SurveyAnswers): RuleResults {
    const results = {} as RuleResults;
    for (const id of keys(this._rules)) {
      const anyOf = this._rules[id].anyOf;
      results[id] = keys(anyOf).some((q) =>
        (anyOf[q] as readonly string[]).some((o) =>
          this.selected(x, q).includes(o),
        ),
      );
    }
    return results;
  }
  valid_partners(x: SurveyAnswers): ValidPartners {
    const passed = this.apply_rules(x);
    const valid = {} as ValidPartners;
    for (const p of this._partners) {
      valid[p] = this._partner_requirements[p].every((rule) => passed[rule]);
    }
    return valid;
  }
  create_faker(): SurveyAnswers {
    const faker = {} as Record<QuestionId, readonly string[]>;
    for (const q of keys(SURVEY)) {
      faker[q] = keys(SURVEY[q].options).filter(() => Math.random() < 0.5);
    }
    return faker as SurveyAnswers;
  }
  score(x: SurveyAnswers): Scores {
    const keepers = this.valid_partners(x);
    const scores = {} as Scores;
    for (const p of this._partners) {
      let total = 0;
      for (const q of keys(this._weights)) {
        const options = this._weights[q] as Record<string, PartnerWeights>;
        for (const o of keys(options)) {
          if (this.selected(x, q).includes(o)) total += options[o][p];
        }
      }
      scores[p] = keepers[p] ? total : 0;
    }
    return scores;
  }
  // The highest scoring partner, or null if no partner scores above 0.
  // Ties go to the partner listed later in PARTNERS (826, MB, EF, GNL).
  recommend(x: SurveyAnswers): Partner | null {
    const scores = this.score(x);
    const winner = this._partners.reduce((acc, curr) =>
      scores[acc] > scores[curr] ? acc : curr,
    );
    return scores[winner] > 0 ? winner : null;
  }
}
