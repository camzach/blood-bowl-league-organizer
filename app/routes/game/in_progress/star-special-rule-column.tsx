"use client";
import classNames from "classnames";
import useTooltip from "~/app/components/tooltip";
import tooltipStyles from "~/app/components/tooltip.module.css";

type SpecialRuleColumnProps = {
  specialAbility: string;
};

export function SpecialRuleColumn({ specialAbility }: SpecialRuleColumnProps) {
  const [Tooltip, tooltipId] = useTooltip();
  const [ruleName, ruleText] = specialAbility.split(": ");
  return (
    <>
      <a data-tooltip-id={tooltipId}>{ruleName}</a>
      <Tooltip
        className={classNames(tooltipStyles.content, tooltipStyles.plain)}
      >
        {ruleText}
      </Tooltip>
    </>
  );
}
