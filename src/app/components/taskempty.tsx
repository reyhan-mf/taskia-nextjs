export default function TaskEmpty() {
  return (
    <div
      className="flex justify-center items-center h-[420px] mx-auto"
      id="taskWrapperEmpty"
    >
      <div className="bg-white p-[30px] gap-[30px] rounded-[30px] w-[350px] shrink-0 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-[#FEE7BA] flex shrink-0 items-center justify-center">
          <img src="img/icons/note-favorite-dark-orange.svg" alt="icon" />
        </div>
        <div className="flex flex-col gap-[10px] text-center">
          <p className="font-bold text-xl leading-[30px]">Oops! No Task</p>
          <p className="text-sm text-taskia-grey leading-6">
            You need to create some tasks for
            <br />
            your employees to work on
          </p>
        </div>
        <div className="flex gap-2 w-full">
          <button className="p-[12px_20px] rounded-full border border-taskia-black w-full font-semibold">
            Import
          </button>
          <a
            href="dashboard-manage-task-add.html"
            className="p-[12px_20px] bg-gradient-to-b from-[#977FFF] to-[#6F4FFF] rounded-full w-full border border-taskia-background-grey font-semibold text-white text-center"
          >
            Add New
          </a>
        </div>
      </div>
    </div>
  );
}
