import type { ReactNode } from "react";

type TaskWrapperProps = {
  children?: ReactNode;
};

export default function TaskWrapper({ children }: TaskWrapperProps) {
  return (
    <div className="task-wrapper flex flex-col gap-[30px]">{children}</div>
  );
}
