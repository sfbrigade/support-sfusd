"use client";

import type { ReactNode } from "react";

type CheckboxStepProps = {
  title: string;
  options: Record<string, string>;
  selected: readonly string[];
  onChange: (next: string[]) => void;
  otherText?: string;
  onOtherTextChange?: (text: string) => void;
  note?: ReactNode;
};

export default function CheckboxStep({
  title,
  options,
  selected,
  onChange,
  otherText = "",
  onOtherTextChange,
  note,
}: CheckboxStepProps) {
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
        {title}
      </h2>
      {note}
      <p className="mt-2 font-lato text-sm text-gray-500">
        Select all that apply
      </p>

      <div className="mt-4 flex flex-col gap-3">
        {Object.entries(options).map(([id, label]) => (
          <label
            key={id}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-lato text-base text-brand-raisin transition-colors hover:border-brand-azure"
          >
            <input
              type="checkbox"
              checked={selected.includes(id)}
              onChange={() => toggle(id)}
              className="h-4 w-4 shrink-0 accent-brand-azure"
            />
            {label}
            {id === "other" && (
              <input
                type="text"
                value={otherText}
                onChange={(e) => onOtherTextChange?.(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                placeholder="Specify here"
                disabled={!selected.includes("other")}
                className="ml-auto w-64 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 font-lato text-sm text-brand-raisin placeholder:text-gray-400 disabled:cursor-not-allowed"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}
