"use client";
import classNames from "classnames";
import useTooltip from "~/app/components/tooltip";
import tooltipStyles from "~/app/components/tooltip.module.css";
import styles from "./skill.module.css";

type Props = {
  skill: { name: string; rules: string; faq?: Array<{ q: string; a: string }> };
};

export default function Skill({ skill }: Props) {
  const [Tooltip, tooltipId] = useTooltip();
  return (
    <>
      <a
        className={styles.name}
        data-tooltip-id={tooltipId}
        data-tooltip-position-strategy="fixed"
      >
        {skill.name}
      </a>
      <Tooltip
        clickable
        className={classNames(tooltipStyles.content, tooltipStyles.hanging)}
      >
        {skill.rules.split("\n").map((text, i) => (
          <p className={tooltipStyles.paragraph} key={i}>
            {text}
          </p>
        ))}
        {skill.faq && (
          <ul className={tooltipStyles.faq}>
            {skill.faq.map(({ q, a }, x) => (
              <li key={x}>
                Q: {q}
                <br />
                A: {a}
              </li>
            ))}
          </ul>
        )}
      </Tooltip>
    </>
  );
}
