export interface Todo {
  id: number;
  text: string;
  checked: boolean;
}

let TODOS: Todo[] = [];

export async function addTodo(text: string) {
  TODOS.push({ id: Date.now(), text, checked: false });
}

export async function getTodo(): Promise<Todo[]> {
  return TODOS;
};
export async function editTodo(text:string,id:number): Promise<Todo[]> {
  for (let i = 0; i < TODOS.length; i++) {
    if(TODOS[i].id===id){
      TODOS[i].text=text
    }
  }
  return TODOS;
}

export async function deleteTodo(id:number): Promise<Todo[]>{
  TODOS=TODOS.filter((todo)=>todo.id!==id);
  return TODOS;
}

export async function searchTodo(text:string): Promise<Todo[]>{
  TODOS = TODOS.filter((todo)=>todo.text===text);
  return TODOS;
}