import '../style/Exercise.css';
import { useState } from 'react';

function Exercise({ exercise, series, reps, muscles, onDelete }) {
  return (
    <div className="exercise">
      <p className="bold">{exercise}</p>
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

function ExerciseInput() {
  const [exercise, setExercise] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');
  const [muscles, setMuscles] = useState('');
  const [list, setList] = useState([]);
  const [showInputs, setShowInputs] = useState(false);

  const handleAddExercise = () => {
    if (!exercise) return;

    const newExercise = { exercise, series, reps, muscles };
    setList([...list, newExercise]);

    // reset inputs
    setExercise('');
    setSeries('');
    setReps('');
    setMuscles('');

    setShowInputs(false);
  };

  return (
    <>
      {!showInputs && (
        <button
          className="add-btn bold"
          onClick={() => setShowInputs(true)}
        ></button>
      )}

      {showInputs && (
        <div className="Exercise">
          <input
            type="text"
            placeholder="Nom de l'exercice"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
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
          <button
            className="validate-btn bold"
            onClick={handleAddExercise}
          ></button>
        </div>
      )}

      {/* Liste des exercices */}
      {list.map((item, index) => (
        <Exercise
          key={index}
          {...item}
          onDelete={() =>
            setList(list.filter((_, i) => i !== index))
          }
        />
      ))}
    </>
  );
}

export default ExerciseInput;