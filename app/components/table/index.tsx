import classNames from "classnames";
import type { ComponentProps, FunctionComponent } from "react";
import styles from "./table.module.css";

type BaseTableProps = ComponentProps<"table"> & {
  zebra?: boolean;
  size?: "sm";
};

export function BaseTable({ zebra, size, className, ...rest }: BaseTableProps) {
  return (
    <table
      className={classNames(
        styles.table,
        zebra && styles.zebra,
        size && styles[size],
        className,
      )}
      {...rest}
    />
  );
}

type Props<T extends { id: string }> = {
  rows: Array<T>;
  columns: Array<{
    id: string;
    name: string;
    Component: FunctionComponent<T>;
  }>;
  className?: string;
  size?: BaseTableProps["size"];
};

export default function Table<T extends { id: string }>({
  rows,
  columns,
  className,
  size,
}: Props<T>) {
  return (
    <div className={styles.scroll}>
      <BaseTable zebra size={size} className={className}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.id}>{col.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.id}>
                  <col.Component {...row} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </BaseTable>
    </div>
  );
}
