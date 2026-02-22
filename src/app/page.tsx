"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../store";
import { useGetTodosQuery } from "../store/api/todo/queries";
import { addTodos, getTodos, removeTodo, TodoState } from "../store/todo";

export default function Home() {
  const { data, isFetching, refetch } = useGetTodosQuery();
  const dispatch = useAppDispatch();
  const useTodos = useSelector(getTodos);

  const [isEditing, setIsEditing] = useState<boolean>(false);

  useEffect(() => {
    if (isFetching || !data?.data) return;

    const todos: TodoState[] =
      data.data.map(
        (todo) =>
          ({
            id: todo._id,
            title: todo.title,
            completed: todo.completed,
          }) as TodoState,
      ) ?? [];

    dispatch(addTodos(todos));
  }, [isFetching, data, dispatch]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
        <div>
          {useTodos.length > 0 ? (
            useTodos.map((todo, index) => (
              <div
                key={todo.id}
                className="w-full h-auto flex items-center gap-5 border border-white rounded-md shadow-md px-4 py-3"
              >
                <p>{index + 1 + "."}</p>

                {!isEditing ? (
                  <>
                    <p>{todo.title}</p>
                    <button
                      className="bg-white px-1.5 py-1 rounded-md text-black hover:bg-white/80 hover:scale-95 transition-all"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      className="border border-yellow-500 rounded-md p-1.5 focus:outline focus:outline-green-700"
                      value={todo.title}
                    ></input>
                    <button
                      className="bg-white px-1.5 py-1 rounded-md text-black hover:bg-white/80 hover:scale-95 transition-all"
                      onClick={() => setIsEditing(false)}
                    >
                      ok
                    </button>
                  </>
                )}

                <button
                  key={"editBtn"}
                  className="bg-white px-1.5 py-1 rounded-md text-black hover:bg-white/80 hover:scale-95 transition-all"
                  onClick={() => dispatch(removeTodo(todo))}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <div className="w-full h-auto flex items-center gap-5 border border-white rounded-md shadow-md px-4 py-3">
              <p>No Tasks Found</p>
              <button
                className="bg-white px-1.5 py-1 rounded-md text-black hover:bg-white/80 hover:scale-95 transition-all"
                onClick={() => {
                  refetch();
                }}
              >
                Refech
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
