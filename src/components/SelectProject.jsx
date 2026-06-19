import Tasks from "./Tasks";

export default function SelectProject({project , onDeleteProject ,OnAddTask ,OnDeleteTask , tasks}){
new Date(project.dueDate)

// This converts your date (usually a string like "2024-06-01") into a JavaScript Date object.
// year: 'numeric' Shows full year Example: 2024
// month: 'short' jun instead of june , Other options:"long" → June ,,"numeric" → 6
// day: 'numeric' ,, Shows day number ,,, Example: 1

    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US',{
        year:'numeric',
        month: 'short',
        day: 'numeric'
    });

    return(<>
    <div className="w-[35rem] mt-16" >
        <header className="pb-4 mb-4 border-b-2 border-stone-300" >
            <div className="flex items-center justify-between" >
            <h1 className="text-3xl font-bold text-stone-600 mb-2">{project.title}</h1>
            <button className="text-stone-600 hover:text-stone-950" onClick={onDeleteProject}>Delete</button>
            </div>
            <p className="mb-4 text-stone-400" >{project.dueDate}</p>
            <p className="text-stone-600 whitespace-pre-wrap" >{project.description}</p>
        </header>
        <Tasks OnAdd={OnAddTask} OnDelete={OnDeleteTask} tasks={tasks}/>
    </div>
    </>);
}