import {
  GetTasksParams,
  ResponseTaskDTOResponse,
} from "@/src/api/todoApi.schemas";
import { HTTPMethods } from "@/src/constants/httpMethods";
import { NodeTodoApi } from "..";

const todoQueries = NodeTodoApi.injectEndpoints({
  overrideExisting: false,
  endpoints: (builder) => ({
    getTodos: builder.query<ResponseTaskDTOResponse, GetTasksParams | void>({
      query: (params) => ({
        url: "/tasks",
        method: HTTPMethods.GET,
        params: params || undefined,
      }),
    }),
  }),
});

export const { useGetTodosQuery, useLazyGetTodosQuery } = todoQueries;
