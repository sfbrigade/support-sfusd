"use client";

import { useMemo, useState } from "react";
import { SURVEY } from "@/lib/recommender/survey";

export type SchoolOption = { stub: string; name: string; neighborhood: string };

type SpecificStepProps = {
  schools: SchoolOption[];
  selected: readonly string[];
  onChange: (next: string[]) => void;
  schoolStub: string;
  onSchoolStubChange: (stub: string) => void;
  neighborhood: string;
  onNeighborhoodChange: (neighborhood: string) => void;
};

const OPTIONS = SURVEY.specific.options;

export default function SpecificStep({
  schools,
  selected,
  onChange,
  schoolStub,
  onSchoolStubChange,
  neighborhood,
  onNeighborhoodChange,
}: SpecificStepProps) {
  const [showPriorityTooltip, setShowPriorityTooltip] = useState(false);

  const neighborhoods = useMemo(
    () =>
      Array.from(new Set(schools.map((s) => s.neighborhood))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [schools],
  );

  const toggle = (id: string) => {
    onChange(
      selected.includes(id)
        ? selected.filter((s) => s !== id)
        : [...selected, id],
    );
  };

  return (
    <div>
      <h2 className="font-fredoka text-[28px] font-semibold leading-tight text-brand-raisin">
        Is there a specific school or neighborhood you are interested in?
      </h2>
      <p className="mt-2 font-lato text-sm text-brand-raisin">
        Note the SF Ed Fund&apos;s{" "}
        <a
          href="https://sfedfund.org/who-we-serve"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-azure underline"
        >
          Priority Schools
        </a>
        .
      </p>
      <p className="mt-2 font-lato text-sm text-gray-500">
        Select all that applies
      </p>

      <div className="mt-4 flex flex-col gap-3">
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin transition-colors hover:border-brand-azure">
          <input
            type="checkbox"
            checked={selected.includes("specific_school")}
            onChange={() => toggle("specific_school")}
            className="h-4 w-4 shrink-0 accent-brand-azure"
          />
          {OPTIONS.specific_school}
          <select
            value={schoolStub}
            onChange={(e) => onSchoolStubChange(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            disabled={!selected.includes("specific_school")}
            className="ml-auto w-56 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 font-lato text-sm text-brand-raisin disabled:cursor-not-allowed"
          >
            <option value="">Select a school</option>
            {schools.map((school) => (
              <option key={school.stub} value={school.stub}>
                {school.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin transition-colors hover:border-brand-azure">
          <input
            type="checkbox"
            checked={selected.includes("specific_neighborhood")}
            onChange={() => toggle("specific_neighborhood")}
            className="h-4 w-4 shrink-0 accent-brand-azure"
          />
          {OPTIONS.specific_neighborhood}
          <select
            value={neighborhood}
            onChange={(e) => onNeighborhoodChange(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            disabled={!selected.includes("specific_neighborhood")}
            className="ml-auto w-56 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 font-lato text-sm text-brand-raisin disabled:cursor-not-allowed"
          >
            <option value="">Select neighborhood</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin transition-colors hover:border-brand-azure">
          <input
            type="checkbox"
            checked={selected.includes("priority_school")}
            onChange={() => toggle("priority_school")}
            className="h-4 w-4 shrink-0 accent-brand-azure"
          />
          {OPTIONS.priority_school}
          <span
            className="relative ml-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-azure font-lato text-[10px] font-bold text-white"
            onMouseEnter={(e) => {
              e.stopPropagation();
              setShowPriorityTooltip(true);
            }}
            onMouseLeave={(e) => {
              e.stopPropagation();
              setShowPriorityTooltip(false);
            }}
            onClick={(e) => e.stopPropagation()}
          >
            i
            {showPriorityTooltip && (
              <div className="absolute left-1/2 top-full z-20 mt-2 w-72 -translate-x-1/2 rounded-lg bg-white p-4 text-left font-lato text-sm normal-case text-brand-raisin shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
                <p className="font-semibold">
                  Priority Schools are schools where:
                </p>
                <ul className="mt-1 list-disc pl-4">
                  <li>50%+ of students are from low-income backgrounds</li>
                  <li>
                    50%+ of students are not yet meeting literacy standards
                  </li>
                </ul>
                <p className="mt-2">
                  These schools need additional support to ensure every student
                  has access to quality educational opportunities.
                </p>
              </div>
            )}
          </span>
        </label>
      </div>
    </div>
  );
}
