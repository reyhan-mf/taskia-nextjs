type TaskListWrapperProps = {
  children?: React.ReactNode;
};

export default function TaskListWrapper({ children }: TaskListWrapperProps) {
  return <div className="taskListWrapper flex flex-col gap-6">{children}</div>;
}
