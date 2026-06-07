import { ModuleId, moduleLabels } from "../data/mockData";

const moduleClass: Record<ModuleId, string> = {
  "technical-deep-dive": "tag-tdd",
  "system-design": "tag-sd",
  behavioral: "tag-behavioral",
  "design-review": "tag-review",
  fluency: "tag-fluency",
};

interface Props {
  module: ModuleId;
}

export function ModuleTag({ module }: Props) {
  return (
    <span className={`module-tag ${moduleClass[module]}`}>
      {moduleLabels[module]}
    </span>
  );
}
