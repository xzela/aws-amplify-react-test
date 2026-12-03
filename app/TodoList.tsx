"use client";

import { useEffect, useState } from "react";
import { generateClient } from "aws-amplify/data";
import type { Schema } from "@/amplify/data/resource";

const client = generateClient<Schema>();

export default function TodoList() {
  const [todos, setTodos] = useState<Schema["Todo"]["type"][]>([]);

  useEffect(() => {
    const sub = client.models.Todo.observeQuery().subscribe({
      next: ({ items }) => setTodos([...items]),
    });
    return () => sub.unsubscribe();
  }, []);

  function createTodo() {
    const content = window.prompt("Todo content");
    if (content) client.models.Todo.create({ content });
  }

  return (
    <section className="flex w-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Todos (Amplify Data)</h2>
        <button
          onClick={createTodo}
          className="rounded-full bg-foreground px-4 py-2 text-sm text-background"
        >
          + New
        </button>
      </div>
      <ul className="flex flex-col gap-1">
        {todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => client.models.Todo.delete({ id: todo.id })}
            className="cursor-pointer rounded border border-black/10 px-3 py-2 dark:border-white/15"
            title="Click to delete"
          >
            {todo.content}
          </li>
        ))}
      </ul>
    </section>
  );
}
