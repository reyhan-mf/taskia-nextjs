import type { ReactNode } from "react";

type SectionProps = {
  children?: ReactNode;
};

export default function Content({ children }: SectionProps) {
  return (
    <div
      id="Content"
      className="flex flex-col bg-taskia-background-grey rounded-l-[60px] w-full h-screen overflow-y-scroll p-[50px] gap-[30px]"
    >
      {children}
    </div>
  );
}
