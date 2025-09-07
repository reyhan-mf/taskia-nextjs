export default function TaskWrapperHeader({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="task-wrapper-header flex justify-between items-center">
      {children}
    </div>
  );
}
