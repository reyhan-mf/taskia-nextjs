import TaskWrapperHeader from "@/app/components/task-wrapper-header";
import TaskListContent from "@/app/components/tasklist-content";
import TaskListWrapper from "@/app/components/tasklist-wrapper";
import TaskWrapper from "@/app/components/taskwrapper";
import TitleComponent from "@/app/components/title";
import Content from "../../components/content";
export default function Settings() {
  return (
    <Content>
      <TaskWrapper>
        <TaskWrapperHeader>
          <TitleComponent
            h1Content="Settings"
            pContent="Manage your account settings"
          />
        </TaskWrapperHeader>
        {/* if task != 0 */}
        <TaskListWrapper>
          <TaskListContent />
        </TaskListWrapper>

        {/* Task Empty */}
      </TaskWrapper>
    </Content>
  );
}
