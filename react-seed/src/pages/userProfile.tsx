import { fetchUsers } from "../store/APICalls/fetchUsers";
import { useEffect } from "react";
import { clearUsers } from "../store/slices/userSlice";
import { type AppDispatch, type RootState } from "../store/store";
import type { IUser } from "../common/interfaces";
import { useDispatch, useSelector } from "react-redux";

const UserProfile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <button onClick={() => dispatch(clearUsers())}>
        Clear Users
      </button>

      <ul>
        {data.map((user: IUser) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default UserProfile;
