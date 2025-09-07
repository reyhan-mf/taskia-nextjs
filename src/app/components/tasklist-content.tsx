import ButtonComponent from "./buttonComponent";
type Props = {
  title: string;
  createdDate: string;
  priority: string;
  status: string;
};
export default function TaskListContent({
  title,
  createdDate,
  priority,
  status,
}: Props) {
  return (
    <div className="flex justify-between bg-white p-5 w-full rounded-3xl">
      <div className="task-card flex flex-col gap-5">
        <div className="flex gap-3 items-center">
          <div className="w-[50px] h-[50px] flex shrink-0 items-center justify-center bg-[#BDEBFF] rounded-full">
            <img src="/img/icons/ghost.svg" alt="icon" />
          </div>
          <div className="flex flex-col">
            <p className="font-bold text-lg leading-[27px]">{title}</p>
            <p className="text-sm leading-[21px] text-taskia-grey">
              Created at {createdDate}
            </p>
          </div>
        </div>
        <div className="flex gap-4 font-semibold text-sm leading-[21px]">
          <div className="flex gap-1 items-center">
            <div className="flex shrink-0 w-5 h-5">
              <img src="/img/icons/layer.svg" alt="icon" />
            </div>
            <p>{priority}</p>
          </div>
          {status === "Completed" ? (
            <div className="flex gap-1 items-center text-taskia-green">
              <div className="flex shrink-0 w-5 h-5">
                <svg
                  width={20}
                  height={21}
                  viewBox="0 0 20 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.29163 2.16663V18.8333"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeMiterlimit={10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.29163 3.83337H13.625C15.875 3.83337 16.375 5.08337 14.7916 6.66671L13.7916 7.66671C13.125 8.33337 13.125 9.41671 13.7916 10L14.7916 11C16.375 12.5834 15.7916 13.8334 13.625 13.8334H4.29163"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeMiterlimit={10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p>Completed</p>
            </div>
          ) : (
            <div className="flex gap-1 items-center">
              <div className="flex shrink-0 w-5 h-5">
                <svg
                  width={20}
                  height={21}
                  viewBox="0 0 20 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.29163 2.16663V18.8333"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeMiterlimit={10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.29163 3.83337H13.625C15.875 3.83337 16.375 5.08337 14.7916 6.66671L13.7916 7.66671C13.125 8.33337 13.125 9.41671 13.7916 10L14.7916 11C16.375 12.5834 15.7916 13.8334 13.625 13.8334H4.29163"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeMiterlimit={10}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p>{status}</p>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-row items-center gap-x-3">
        <ButtonComponent buttonContent="Delete" link="#" />
        <ButtonComponent buttonContent="Complete" link="#" />
      </div>
    </div>
  );
}
