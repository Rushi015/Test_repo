import { prioritiesEnabled } from "../todo-service.js";
import TodoList from "../todo-ui.js";

export default async function TodoPage() {
  const enabled = await prioritiesEnabled();
  return <TodoList prioritiesEnabled={enabled} />;
}
