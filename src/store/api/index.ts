import { API_URL } from "@/src/constants/env";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
  retry,
} from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  validateStatus(response, body) {
    return response.status === 200 && body?.status;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = retry(async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    // try to get a new token
    const refreshResult = await baseQuery("/refreshToken", api, extraOptions);
    if (refreshResult.data) {
      // retry the initial query
      result = await baseQuery(args, api, extraOptions);
    } else {
    }
  }
  return result;
});

export const NodeTodoApi = createApi({
  reducerPath: "NodeTodoApi",
  baseQuery,
  endpoints: () => ({}),
});
