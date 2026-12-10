import { NumberInput } from "~/app/components/number-input";
import { Divider } from "~/app/components/divider";
import { Checkbox } from "~/app/components/form";
import { groupStars, isStarDisabled } from "./star-selection";
import type { SelectableStar } from "./star-selection";
import styles from "./inducements.module.css";
import localStyles from "./inducement-selector.module.css";

type Props = {
  inducements: Array<{ name: string; max: number; price: number }>;
  stars: SelectableStar[];
  choices: { inducements: Record<string, number>; stars: string[] };
  onUpdate: (
    options:
      | {
          inducement: string;
          quantity: number;
        }
      | { star: string; chosen: boolean },
  ) => void;
};
export default function InducementSelector({
  inducements,
  stars,
  choices,
  onUpdate,
}: Props) {
  const renderStar = (star: SelectableStar) => (
    <label>
      <Checkbox
        size="sm"
        checked={choices.stars.includes(star.name)}
        disabled={isStarDisabled(star, choices.stars, stars)}
        onChange={(e): void => {
          onUpdate({ star: star.name, chosen: e.target.checked });
        }}
      />
      <span>{star.name}</span>
      <span>{star.hiringFee.toLocaleString()}</span>
    </label>
  );

  return (
    <>
      <ul className={localStyles.list}>
        {groupStars(stars).map((group) =>
          group.length === 1 ? (
            <li key={group[0].name}>{renderStar(group[0])}</li>
          ) : (
            <li key={group[0].name}>
              <ul
                aria-label={`${group.map((s) => s.name).join(" and ")} (hired together)`}
              >
                {group.map((star) => (
                  <li key={star.name}>{renderStar(star)}</li>
                ))}
              </ul>
            </li>
          ),
        )}
      </ul>
      <Divider />
      <ul className={styles.inducementList}>
        {inducements.map((ind) => (
          <li key={ind.name}>
            {
              <>
                <NumberInput
                  className={styles.inputFull}
                  min={0}
                  max={ind.max}
                  value={choices.inducements[ind.name] ?? 0}
                  label={ind.name}
                  labelElement={
                    <>
                      <span className={styles.inducementName}>{ind.name}</span>
                      <span className={styles.inducementPrice}>
                        {ind.price.toLocaleString()}
                      </span>
                    </>
                  }
                  showLabel
                  onChange={(val): void => {
                    onUpdate({
                      inducement: ind.name,
                      quantity: val,
                    });
                  }}
                />
              </>
            }
          </li>
        ))}
      </ul>
    </>
  );
}
