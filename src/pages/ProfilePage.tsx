import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setUser, setProfileLoading } from "../features/profile/profileSlice";
import { fetchUsers } from "../services/users.service";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading } = useAppSelector((state) => state.profile);

  useEffect(() => {
    if (!user) {
      dispatch(setProfileLoading(true));
      fetchUsers()
        .then((res) => dispatch(setUser(res[0])))
        .finally(() => dispatch(setProfileLoading(false)));
    }
  }, [dispatch, user]);

  if (loading || !user) {
    return <div className="text-lg">Loading profile…</div>;
  }

  const initials = user.name
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={18} />
        <span className="font-medium">Welcome, {user.name}</span>
      </button>
      <div className="bg-white rounded shadow p-8 flex gap-8">
        <div className="w-24 h-24 rounded-full bg-emerald-500 text-white flex items-center justify-center text-3xl font-bold">
          {initials}
        </div>
        <div className="flex-1 space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">User ID</p>
              <p className="font-medium">{user.id}</p>
            </div>

            <div>
              <p className="text-gray-500">Phone</p>
              <p className="font-medium">{user.phone}</p>
            </div>

            <div>
              <p className="text-gray-500">Company</p>
              <p className="font-medium">{user.company?.name}</p>
            </div>

            <div>
              <p className="text-gray-500">Website</p>
              <p className="font-medium">{user.website}</p>
            </div>

            <div className="col-span-2">
              <p className="text-gray-500">Address</p>
              <p className="font-medium">
                {user.address.street}, {user.address.city}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
