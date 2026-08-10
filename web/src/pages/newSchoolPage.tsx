import { useState } from "react";
import { api } from "../services/api";
import type { School } from "../services/schoolServices";
import "../styles/newSchoolPage.css";
import { useNavigate } from "react-router-dom";

export function NewSchoolPage() {
  const navigate = useNavigate();

  function newRoomInput() {
    setRooms((prevRooms) => [...prevRooms, ""]);
  }

  function removeRoomInput() {
    setRooms((prevRooms) => prevRooms.slice(0, -1));
  }

  function handleRoomChange(index: number, value: string) {
    setRooms((prevRooms) => {
      const newRooms = [...prevRooms];
      newRooms[index] = value;

      return newRooms;
    });
  }

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event?.preventDefault();

    const formatedRooms = rooms.map(
      (rooms, index) => rooms.trim() || `Sala ${index + 1}`,
    );

    const school: School = {
      name,
      rooms: formatedRooms,
    };

    await api.post("/school", school);

    navigate("/explorer");
  }

  const [name, setName] = useState<string>("");
  const [rooms, setRooms] = useState<string[]>([""]);

  return (
    <div className="newSchoolPage">
      <form onSubmit={handleSubmit}>
        <h1>Criar nova escola</h1>
        <label htmlFor="name">Nome da escola: </label>
        <input
          type="text"
          id="name"
          placeholder="Escolha um novo nome"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          required
        />
        <div className="roomsContainer">
          <label htmlFor="rooms">Salas: </label>
          {rooms.map((room, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Sala ${index + 1}`}
              value={room}
              onChange={(e) => handleRoomChange(index, e.target.value)}
            />
          ))}
        </div>
        <button type="button" className="minusButton" onClick={removeRoomInput}>
          -
        </button>
        <button type="button" className="plusButton" onClick={newRoomInput}>
          +
        </button>
        <button type="submit" className="createButton">
          Criar
        </button>
      </form>
    </div>
  );
}
