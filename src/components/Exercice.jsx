import '../style/Exercice.css';
import { useState } from 'react';

function ExerciceTemplate({ exercice, series, reps, muscles, onDelete }) {
  return (
    <div className="row-alignment">
      <p className="bold">{exercice}</p>
      <p>{series}</p>
      <p>{reps}</p>
      <p className="bold">{muscles}</p>
      <button
        className="delete-btn bold"
        onClick={onDelete}
      ></button>
    </div>
  );
}

function ExerciceInput({
  exercice,
  setExercice,
  series,
  setSeries,
  reps,
  setReps,
  muscles,
  setMuscles,
  onAdd
}) {
  return (
    <div className="row-alignment">
      <input
        type="text"
        placeholder="Nom de l'exercice"
        value={exercice}
        onChange={(e) => setExercice(e.target.value)}
      />
      <input
        type="number"
        placeholder="Séries"
        value={series}
        onChange={(e) => setSeries(e.target.value)}
      />
      <input
        type="number"
        placeholder="Reps"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
      />
      <input
        type="text"
        placeholder="Muscles travaillés"
        value={muscles}
        onChange={(e) => setMuscles(e.target.value)}
      />
      <button className="validate-btn bold" onClick={onAdd}></button>
    </div>
  );
}

function Exercice() {
  const [exercice, setExercice] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');
  const [muscles, setMuscles] = useState('');
  const [list, setList] = useState([]);
  const [showInputs, setShowInputs] = useState(false);

  const handleAddExercice = () => {
    if (!exercice) return;

    const newExercice = { exercice, series, reps, muscles };
    setList([...list, newExercice]);

    setExercice('');
    setSeries('');
    setReps('');
    setMuscles('');

    setShowInputs(false);
  };

  return (
    <>
      <div className="exercicesTable">
        <div className="row-alignment header">
          <p className="bold">Exercice</p>
          <p className="bold">Series</p>
          <p className="bold">Reps</p>
          <p className="bold">Muscles travaillés</p>
          <div></div>
        </div>

        {list.map((item, index) => (
          <ExerciceTemplate
            key={index}
            {...item}
            onDelete={() =>
              setList(list.filter((_, i) => i !== index))
            }
          />
        ))}

        {showInputs && (
          <ExerciceInput
            exercice={exercice}
            setExercice={setExercice}
            series={series}
            setSeries={setSeries}
            reps={reps}
            setReps={setReps}
            muscles={muscles}
            setMuscles={setMuscles}
            onAdd={handleAddExercice}
          />
        )}
      </div>

      {!showInputs && (
        <button
          className="add-btn bold isolate"
          onClick={() => setShowInputs(true)}
        ></button>
      )}
    </>
  );
}

export default Exercice;