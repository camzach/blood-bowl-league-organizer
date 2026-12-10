import classNames from "classnames";
import { Link as RouterLink, type LinkProps } from "react-router";
import styles from "./link.module.css";

type LinkStyleProps = {
  hover?: boolean;
  className?: string;
};

export function linkClassName({ hover, className }: LinkStyleProps = {}) {
  return classNames(styles.link, hover && styles.hover, className);
}

type Props = LinkProps & Pick<LinkStyleProps, "hover">;

export function Link({ hover, className, ...rest }: Props) {
  return (
    <RouterLink className={linkClassName({ hover, className })} {...rest} />
  );
}
