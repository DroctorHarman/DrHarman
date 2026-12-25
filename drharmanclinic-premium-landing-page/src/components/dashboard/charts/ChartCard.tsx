import type { ComponentType, ReactNode } from "react";

import { cx } from "@/lib/dashboard/cx";
import type { Tone } from "@/lib/dashboard/types";

import { Card, CardFooter, CardHeader } from "../ui/Card";

export type SrTable = {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
};

export function ChartCard({
  title,
  subtitle,
  icon,
  tone = "primary",
  action,
  children,
  footer,
  srTable,
  className,
}: {
  title: string;
  subtitle?: string;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  tone?: Tone;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  srTable?: SrTable;
  className?: string;
}) {
  return (
    <Card className={cx("flex flex-col", className)}>
      <CardHeader title={title} subtitle={subtitle} icon={icon} tone={tone} action={action} />
      <div className="flex-1 px-5 pb-5">{children}</div>
      {footer ? <CardFooter>{footer}</CardFooter> : null}
      {srTable ? (
        <table className="sr-only">
          <caption>{srTable.caption}</caption>
          <thead>
            <tr>
              {srTable.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {srTable.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </Card>
  );
}

export function ChartLegend({
  items,
  className,
}: {
  items: { label: string; color: string; muted?: boolean }[];
  className?: string;
}) {
  return (
    <ul className={cx("flex flex-wrap items-center gap-x-4 gap-y-1.5", className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5 text-[11px] text-dash-muted">
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: item.color, opacity: item.muted ? 0.35 : 1 }}
            aria-hidden
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
