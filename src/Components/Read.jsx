import React, {  useState } from "react";
import { Link } from "react-router-dom";
import CustomModal from "./CustomModel";
import { useShowUserQuery,useDeleteUserMutation } from "../Features/InjectedUserApi";
import { useSelector } from "react-redux";

const Read = () => {
  const [id, setId] = useState();
  const [radioData, setRadioData] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const { data:users, isLoading } = useShowUserQuery();
  const [deleteUser] = useDeleteUserMutation();
  const {searchData} = useSelector(state=>state.app)
  
//if this condition true then if block will execute and code after return(inside if) will not execute bcz we know that code written after return will note execute, and will ignored
  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  return (
    <div>
      {showPopup && (
        <CustomModal
          id={id}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
        />
      )}
      <h2>All data</h2>
      <input
        className="form-check-input"
        name="gender"
        checked={radioData === ""}
        type="radio"
        onChange={(e) => setRadioData("")}
      />
      <label className="form-check-label">All</label>
      <input
        className="form-check-input"
        name="gender"
        checked={radioData === "Male"}
        value="Male"
        type="radio"
        onChange={(e) => setRadioData(e.target.value)}
      />
      <label className="form-check-label">Male</label>
      <input
        className="form-check-input"
        name="gender"
        value="Female"
        checked={radioData === "Female"}
        type="radio"
        onChange={(e) => setRadioData(e.target.value)}
      />
      <label className="form-check-label">Female</label>

      <div>
        {users &&
          users
            .filter((ele) => {
              if (searchData.length === 0) {
                return ele;
              } else {
                return ele.name
                  .toLowerCase()
                  .includes(searchData.toLowerCase());
              }
            })
            .filter((ele) => {
              if (radioData === "Male") {
                return ele.gender === radioData;
              } else if (radioData === "Female") {
                return ele.gender === radioData;
              } else return ele;
            })
            .map((ele) => (
              <div key={ele.id} className="card w-50 mx-auto my-2">
                <div className="card-body">
                  <h5 className="card-title">{ele.name}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{ele.email}</h6>
                  <p className="card-text">{ele.gender}</p>
                  <button className="card-link btn btn-primary btn-sm" onClick={() => [setId(ele.id), setShowPopup(true)]} > View </button>
                  <Link to={`/edit/${ele.id}`} className="card-link"> Edit </Link>
                  <Link onClick={() => deleteUser(ele.id)} className="card-link" > Delete </Link>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Read;
