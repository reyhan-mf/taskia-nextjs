import Content from "../../components/content";
export default function AddTaskPage() {
  return (
    <Content>
      <div className="flex flex-col gap-[30px]">
        <div className="content-header flex justify-between items-center">
          <div>
            <h1 className="font-extrabold text-[30px] leading-[45px]">
              Add New Task
            </h1>
            <p className="leading-[21px] text-sm">
              Set the goals to grow your company
            </p>
          </div>
        </div>
        <form
          id="taskForm"
          className="group/form flex w-fit shrink-0 gap-[30px]"
        >
          <div className="flex flex-col gap-5 p-5 bg-white rounded-[30px] w-[500px] shrink-0 h-fit">
            <div className="group/taskname">
              <label htmlFor="taskname" className="font-semibold">
                Task Name
              </label>
              <div className="peer flex items-center p-[12px_16px] h-12 rounded-full border border-taskia-background-grey mt-[6px] focus-within:ring-2 focus-within:ring-taskia-purple">
                <div className="mr-[10px] w-6 h-6 flex items-center justify-center shrink-0">
                  <img
                    src="/img/icons/note-favorite-outline.svg"
                    className="h-full"
                    alt="icon"
                  />
                </div>
                <input
                  id="taskName"
                  type="text"
                  className="font-semibold placeholder:text-taskia-grey placeholder:font-normal focus:outline-none w-full"
                  placeholder="Type task name"
                  name="taskname"
                  required
                />
              </div>
            </div>
            <div className="group/priority">
              <label htmlFor="priority" className="font-semibold">
                Priority Level
              </label>
              <div className="peer flex items-center p-[12px_16px] h-12 rounded-full border border-taskia-background-grey mt-[6px]">
                <div className="mr-[10px] w-6 h-6 flex items-center justify-center shrink-0">
                  <img
                    src="/img/icons/layer.svg"
                    className="h-full"
                    alt="icon"
                  />
                </div>
                <select
                  id="taskPriority"
                  className="font-semibold focus:outline-none w-full invalid:text-taskia-grey invalid:font-normal appearance-none bg-[url(img/icons/arrow-down.svg)] bg-no-repeat bg-right"
                  name="priority"
                  required
                >
                  <option value="" disabled="" selected="" hidden="">
                    Select the level of task
                  </option>
                  <option
                    value="Low"
                    className="font-semibold text-taskia-black"
                  >
                    Low
                  </option>
                  <option
                    value="Medium"
                    className="font-semibold text-taskia-black"
                  >
                    Medium
                  </option>
                  <option
                    value="High"
                    className="font-semibold text-taskia-black"
                  >
                    High
                  </option>
                </select>
              </div>
            </div>
            <button className="flex gap-[10px] justify-center items-center text-white p-[12px_16px] h-12 font-semibold bg-gradient-to-b from-[#977FFF] to-[#6F4FFF] rounded-full w-full border border-taskia-background-grey">
              Save New Task
            </button>
          </div>
          {/* <div className="flex flex-col gap-5 p-5 bg-white rounded-[30px] w-[300px] h-fit shrink-0">
            <p className="font-bold text-lg leading-[27px]">Add to Project</p>
            <label htmlFor="umbrella" className="group relative">
              <div className="flex items-center gap-3 p-4 border border-taskia-background-grey rounded-2xl group-has-[:checked]:ring-[3px] group-has-[:checked]:ring-taskia-purple">
                <div className="w-[50px] h-[50px] flex shrink-0 items-center justify-center bg-[#CABDFF] rounded-full">
                  <img src="/img/icons/code.svg" alt="icon" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="font-bold text-lg leading-[27px]">Umbrella</p>
                  <p className="text-sm leading-[21px] text-taskia-grey">
                    183,049 tasks
                  </p>
                </div>
                <div className="w-6 h-6 hidden group-has-[:checked]:flex items-center justify-center ml-auto">
                  <img
                    src="/img/icons/tick-circle.svg"
                    className="w-full"
                    alt="icon"
                  />
                </div>
              </div>
              <input
                id="umbrella"
                name="Projects"
                type="radio"
                className="absolute bottom-0 left-1/2 -z-10"
              />
            </label>
            <label htmlFor="sinaria" className="group relative">
              <div className="flex items-center gap-3 p-4 border border-taskia-background-grey rounded-2xl group-has-[:checked]:ring-[3px] group-has-[:checked]:ring-taskia-purple">
                <div className="w-[50px] h-[50px] flex shrink-0 items-center justify-center bg-[#BDEBFF] rounded-full">
                  <img src="/img/icons/ghost.svg" alt="icon" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="font-bold text-lg leading-[27px]">Sinaria</p>
                  <p className="text-sm leading-[21px] text-taskia-grey">
                    183,049 tasks
                  </p>
                </div>
                <div className="w-6 h-6 hidden group-has-[:checked]:flex items-center justify-center ml-auto">
                  <img
                    src="/img/icons/tick-circle.svg"
                    className="w-full"
                    alt="icon"
                  />
                </div>
              </div>
              <input
                id="sinaria"
                name="Projects"
                type="radio"
                className="absolute bottom-0 left-1/2 -z-10"
                defaultChecked
              />
            </label>
            <label htmlFor="jupyter" className="group relative">
              <div className="flex items-center gap-3 p-4 border border-taskia-background-grey rounded-2xl group-has-[:checked]:ring-[3px] group-has-[:checked]:ring-taskia-purple">
                <div className="w-[50px] h-[50px] flex shrink-0 items-center justify-center bg-[#FFD88D] rounded-full">
                  <img src="/img/icons/bank.svg" alt="icon" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="font-bold text-lg leading-[27px]">Jupyter</p>
                  <p className="text-sm leading-[21px] text-taskia-grey">
                    183,049 tasks
                  </p>
                </div>
                <div className="w-6 h-6 hidden group-has-[:checked]:flex items-center justify-center ml-auto">
                  <img
                    src="/img/icons/tick-circle.svg"
                    className="w-full"
                    alt="icon"
                  />
                </div>
              </div>
              <input
                id="jupyter"
                name="Projects"
                type="radio"
                className="absolute bottom-0 left-1/2 -z-10"
              />
            </label>
          </div> */}
        </form>
      </div>
    </Content>
  );
}
