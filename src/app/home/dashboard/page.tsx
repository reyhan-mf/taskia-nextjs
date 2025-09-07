import ButtonComponent from "@/app/components/buttonComponent";
import Greetsbar from "@/app/components/greetsbar";
import TaskWrapperHeader from "@/app/components/task-wrapper-header";
import TaskListContent from "@/app/components/tasklist-content";
import TaskListWrapper from "@/app/components/tasklist-wrapper";
import TaskNav from "@/app/components/tasknav";
import TaskWrapper from "@/app/components/taskwrapper";
import TitleComponent from "@/app/components/title";
import Content from "../../components/content";
import Searchbar from "../../components/searchbar";
export default function Dashboard() {
  return (
    <Content>
      <TaskNav>
        <Searchbar></Searchbar>
        <Greetsbar userName="Alice"></Greetsbar>
      </TaskNav>

      <TaskWrapper>
        <TaskWrapperHeader>
          <TitleComponent
            h1Content="Dashboard"
            pContent="Overview of your tasks"
          />
          <ButtonComponent link="/home/add-task" buttonContent="Add New Task" />
        </TaskWrapperHeader>
        {/* if task != 0 */}
        <TaskListWrapper>
          <TaskListContent
            title="Task 1"
            createdDate="01/01/2023"
            priority="High"
            status="In Progress"
          />
          <TaskListContent
            title="Task 1"
            createdDate="01/01/2023"
            priority="High"
            status="Completed"
          />
        </TaskListWrapper>

        {/* Task Empty */}
      </TaskWrapper>
    </Content>
  );
}
