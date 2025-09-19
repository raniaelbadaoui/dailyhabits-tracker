import React from "react";

function AddRoutineForm({
  newRoutineName,
  setNewRoutineName,
  selectedUserId,
  setSelectedUserId,
  users,
  addRoutine,
}) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") addRoutine();
  };

  return (
    <div className="input-section">
      <div className="input-form">
        <input
          type="text"
          placeholder="Nouvelle routine..."
          value={newRoutineName}
          onChange={(e) => setNewRoutineName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="routine-input"
        />
        <select
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(e.target.value)}
          className="user-select"
        >
          <option value="">Sélectionnez un utilisateur</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name} {/* This will show Salma, Salah, Rania */}
            </option>
          ))}
        </select>

        <button onClick={addRoutine} className="add-button">
          Ajouter
        </button>
      </div>
    </div>
  );
}

export default AddRoutineForm;
