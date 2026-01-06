# Interactive-To-Do-List
This project is a javascript based Interactive To-Do list application that allows users to efficiently manage daily tasks. Users can add, edit, delete and mark tasks as completed, with all data persisted using browser localStorage. The application follows single-source-of-truth state model and includes comprehensive manual test cases. 
# Live Features
1. Add new task.
2. Edit existing task.
3. Delete single task.
4. Mark tasks as completed.
5. Clear all tasks.
6. Persist tasks using browser localStorage.
7. Responsive and user-friendly UI.
# Tech Stack
1. HTML.
2. CSS.
3. Javascript.
# Application Workflow
1. User adds a task via input field.
2. Task is stored in an array.
3. Tasks are persisted to localStorage.
4. UI is rendered dynamically from the task array.
5. Any update i.e. adding, editing, deleting triggers:
   1. State Update.
   2. Storage update.
   3. UI re-render. 
