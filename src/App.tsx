import { useAppDispatch, useAppSelector } from "./app/hooks";
import { setPage, setPageSize } from "./features/comments/commentsSlice";


export default function App() {
  const dispatch = useAppDispatch();
  const page = useAppSelector((state: any) => state.comments.page);
  const pageSize = useAppSelector((state: any) => state.comments.pageSize);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Redux Test</h1>

      <p>Page: {page}</p>
      <p>Page Size: {pageSize}</p>

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => dispatch(setPage(page + 1))}
      >
        Next Page
      </button>

      <button
        className="px-4 py-2 bg-green-600 text-white rounded ml-2"
        onClick={() => dispatch(setPageSize(50))}
      >
        Set Page Size 50
      </button>
    </div>
  );
}
