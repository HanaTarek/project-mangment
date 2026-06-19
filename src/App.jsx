import {useState} from 'react';
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectsSidebar from "./components/ProjectsSidebar";
import SelectProject from './components/SelectProject';


function App() {
  const [ projecstState , setProjectsState] = useState({
    selectedProjectId : undefined,
    projects : [],
    tasks:[]
  });

  function handleAddTask(text){
      setProjectsState( prevState =>{
      const newTask={
        text:text,
        projectID:prevState.selectedProjectId,
        id: Math.random()
      }
      return{
        ...prevState,
        tasks: [newTask , ...prevState.tasks ]

      }
    }
    );

  }
  function handleDeleteTask(id){
      setProjectsState((prevState) => {
      return{
        ...prevState,
        tasks: prevState.tasks.filter(
          (task) => id !== task.id ),
      }

    });
  }

  function handleStartProject(){
    setProjectsState(prevState =>{
      return{
       ...prevState,
       selectedProjectId:null,
      }
    });
  }
  function handleAddProject(ProjectData){
    setProjectsState( prevState =>{
      const newProject={
        ...ProjectData,
        id: Math.random()
      }
      return{
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects , newProject]

      }
    }
    );
  }
  function handeCancelAddProject(){
        setProjectsState(prevState =>{
      return{
       ...prevState,
       selectedProjectId:undefined,
      }
    });
  }
  function handleSelectedProject(id){
      setProjectsState(prevState =>{
      return{
       ...prevState,
       selectedProjectId:id,
      }
    });
  }
  function handleDeleteProject(){
    setProjectsState((prevState) => {
      return{
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.selectedProjectId ),
      }

    });
  }

  const selectedProjectt = projecstState.projects.find(project => project.id === projecstState.selectedProjectId);
  let selectedProjectTasks = projecstState.tasks.find(task => task.projectID === projecstState.selectedProjectId) || [];
  let content = <SelectProject 
  project={selectedProjectt}  
  onDeleteProject={handleDeleteProject}
  OnAddTask={handleAddTask}
  OnDeleteTask={handleDeleteTask}
  tasks={projecstState.tasks}/>

  if(projecstState.selectedProjectId === null){
    content = <NewProject onAddProject={handleAddProject} onCancel={handeCancelAddProject} />
  }
  else if (projecstState.selectedProjectId === undefined){
    content = <NoProjectSelected onStartProject={handleStartProject}/>
  }

  console.log(projecstState);
  
  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar 
      onStartProject={handleStartProject} 
      projects={projecstState.projects}
      onSelectProject={handleSelectedProject}
      selectedProjectId={projecstState.selectedProjectId}/>
      {content}
    </main>
  );
}

export default App;
