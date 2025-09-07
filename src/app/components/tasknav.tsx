import { ReactNode } from "react";

type SectionProps = {
  children?: ReactNode;
};

export default function TaskNav({ children }: SectionProps) {
  return (
    <div className="task-nav flex justify-center items-center ">
      <div className=" bg-white flex justify-center items-center w-[600px] gap-x-3 p-4 rounded-[18px] ">
        {children}
      </div>
    </div>
  );
}
