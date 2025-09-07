type Props = {
  link: string;
  buttonContent: string;
};

export default function ButtonComponent({ link, buttonContent }: Props) {
  return buttonContent === "Add New Task" || buttonContent === "Complete" ? (
    <div className="flex gap-3 items-center">
      <a
        id="btnAddTaskHeader"
        href={link}
        className="flex gap-[10px] justify-center items-center text-white p-[12px_20px] h-12 font-semibold bg-gradient-to-b from-[#977FFF] to-[#6F4FFF] rounded-full w-full border border-taskia-background-grey"
      >
        {buttonContent}
      </a>
    </div>
  ) : (
    <a
      href="#"
      className="my-auto font-semibold text-taskia-red border border-taskia-red p-[12px_20px] h-12 rounded-full"
    >
      Delete
    </a>
  );
}
