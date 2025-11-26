import { useState } from "react";

function StudentQuiz() {
  const quiz = {
    title: "Algebra Quiz",
    subject: "Mathematics",
    questions: [
      {
        id: 1,
        type: "mcq",
        question: "What is 5 + 3?",
        options: ["6", "7", "8", "9"],
        answer: "8",
      },
      {
        id: 2,
        type: "text",
        question: "Simplify: 2x + 3x",
        answer: "5x",
      },
    ],
  };

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleChange = (qId, value) => setAnswers({ ...answers, [qId]: value });

  const handleSubmit = () => {
    let calculatedScore = 0;
    quiz.questions.forEach((q) => {
      if (answers[q.id]?.toString().trim() === q.answer.toString()) {
        calculatedScore += 1;
      }
    });
    setScore(calculatedScore);
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">{quiz.title}</h2>
      <p className="text-gray-500 mb-4">{quiz.subject}</p>

      {quiz.questions.map((q, idx) => (
        <div key={q.id} className="mb-4 sm:mb-6">
          <p className="font-semibold mb-2">{idx + 1}. {q.question}</p>

          {q.type === "mcq" && (
            <div className="flex flex-col space-y-2">
              {q.options.map((opt) => (
                <label key={opt} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={opt}
                    disabled={submitted}
                    checked={answers[q.id] === opt}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}

          {q.type === "text" && (
            <input
              type="text"
              className="border p-2 rounded w-full"
              disabled={submitted}
              value={answers[q.id] || ""}
              onChange={(e) => handleChange(q.id, e.target.value)}
            />
          )}
        </div>
      ))}

      {!submitted ? (
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
        >
          Submit Quiz
        </button>
      ) : (
        <div className="mt-4 p-4 bg-green-100 rounded">
          <p className="font-semibold text-green-700">
            You scored {score} out of {quiz.questions.length}
          </p>
        </div>
      )}
    </div>
  );
}

export default StudentQuiz;
