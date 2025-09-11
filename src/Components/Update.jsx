import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useShowUserQuery, useUpdateUserMutation } from "../Features/InjectedUserApi";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [updateData, setUpdateData] = useState({});
  const { data: users } = useShowUserQuery();
  const [updateUser] = useUpdateUserMutation();

  useEffect(() => {
    if (id && users) {
      const singleUser = users.filter((ele) => ele.id === id);
      setUpdateData(singleUser[0]);
      // console.log(singleUser[0]);
    }
  }, []);

  const newData = (e) => {
    setUpdateData({ ...updateData, [e.target.name]: e.target.value });
  };
  // console.log("updated data", updateData);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUser(updateData);
    navigate("/read");
  };

  return (
    <div>
      <h2 className="my-2">Edit the data</h2>
      <form className="w-50 mx-auto my-5" onSubmit={handleUpdate}>
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input type="text" name="name" class="form-control" value={updateData && updateData.name} onChange={newData} />
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" name="email" class="form-control" value={updateData && updateData.email} onChange={newData} />
        </div>
        <div class="mb-3">
          <label class="form-label">Age</label>
          <input type="text" name="age" class="form-control" value={updateData && updateData.age} onChange={newData} />
        </div>
        <div class="mb-3">
          <input class="form-check-input" name="gender" value="Male" type="radio" checked={updateData && updateData.gender === "Male"} onChange={newData} />
          <label class="form-check-label">Male</label>
        </div>
        <div class="mb-3">
          <input class="form-check-input" name="gender" value="Female" type="radio" checked={updateData && updateData.gender === "Female"} onChange={newData} />
          <label class="form-check-label">Female</label>
        </div>
        <button type="submit" class="btn btn-primary"> Submit </button>
      </form>
    </div>
  );
};

export default Update;
