import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  setComments,
  setCommentsLoading,
  setPage,
  setPageSize,
  setSearchText,
  setSort,
  clearSort,
} from "../features/comments/commentsSlice";
import { fetchComments } from "../services/comments.service";
import { Search, ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";

export default function DashboardPage() {
  const dispatch = useAppDispatch();

  const { data, loading, page, pageSize, searchText, sortKey, sortOrder } =
    useAppSelector((state) => state.comments);

  useEffect(() => {
    if (data.length === 0) {
      dispatch(setCommentsLoading(true));
      fetchComments()
        .then((res) => dispatch(setComments(res)))
        .finally(() => dispatch(setCommentsLoading(false)));
    }
  }, [dispatch, data.length]);

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    const q = searchText.toLowerCase();
    return data.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q),
    );
  }, [data, searchText]);

  const sortedData = useMemo(() => {
    if (!sortKey || !sortOrder) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === "number") {
        return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
      }

      return sortOrder === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [filteredData, sortKey, sortOrder]);

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  const handleSort = (key: "postId" | "name" | "email") => {
    if (sortKey !== key) {
      dispatch(setSort({ key, order: "asc" }));
    } else if (sortOrder === "asc") {
      dispatch(setSort({ key, order: "desc" }));
    } else {
      dispatch(clearSort());
    }
  };

  const renderSortIcon = (key: "postId" | "name" | "email") => {
    if (sortKey !== key) return <ArrowUpDown size={14} />;
    if (sortOrder === "asc") return <ArrowUp size={14} />;
    if (sortOrder === "desc") return <ArrowDown size={14} />;
    return <ArrowUpDown size={14} />;
  };

  return (
    <div className="bg-white rounded shadow p-4 space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleSort("postId")}
            className="flex items-center gap-1 border px-3 py-1 rounded text-sm hover:bg-gray-100"
          >
            Sort Post ID
            {renderSortIcon("postId")}
          </button>

          <button
            onClick={() => handleSort("name")}
            className="flex items-center gap-1 border px-3 py-1 rounded text-sm hover:bg-gray-100"
          >
            Sort Name
            {renderSortIcon("name")}
          </button>

          <button
            onClick={() => handleSort("email")}
            className="flex items-center gap-1 border px-3 py-1 rounded text-sm hover:bg-gray-100"
          >
            Sort Email
            {renderSortIcon("email")}
          </button>
        </div>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search name, email"
            value={searchText}
            onChange={(e) => dispatch(setSearchText(e.target.value))}
            className="border pl-10 pr-3 py-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="overflow-x-auto border rounded">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-3 text-left">Post ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={3} className="p-6 text-center">
                  Loading comments...
                </td>
              </tr>
            )}

            {!loading && paginatedData.length === 0 && (
              <tr>
                <td colSpan={3} className="p-6 text-center">
                  No results found
                </td>
              </tr>
            )}

            {!loading &&
              paginatedData.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{item.postId}</td>
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.email}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-between items-center gap-4 text-sm text-gray-600">
        <span>
          {(page - 1) * pageSize + 1}–
          {Math.min(page * pageSize, sortedData.length)} of {sortedData.length}{" "}
          items
        </span>

        <div className="flex items-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => dispatch(setPage(page - 1))}
            className="px-2 py-1 border rounded disabled:opacity-50"
          >
            ‹
          </button>

          <span className="border px-3 py-1 rounded">{page}</span>

          <button
            disabled={page === totalPages}
            onClick={() => dispatch(setPage(page + 1))}
            className="px-2 py-1 border rounded disabled:opacity-50"
          >
            ›
          </button>

          <select
            value={pageSize}
            onChange={(e) => dispatch(setPageSize(Number(e.target.value)))}
            className="border px-2 py-1 rounded"
          >
            <option value={10}>10 / Page</option>
            <option value={50}>50 / Page</option>
            <option value={100}>100 / Page</option>
          </select>
        </div>
      </div>
    </div>
  );
}
