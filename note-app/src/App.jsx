
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) {
      alert("Please enter both heading and details!");
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      details: details.trim(),
      date: new Date().toLocaleDateString(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);

    setTitle("");
    setDetails("");
  };

  const deleteHandler = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white lg:flex">

      {/* Left Section - Add Notes */}
      <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-14">

        <h1 className="text-4xl font-bold mb-3">
          My Notes<span className="text-yellow-400">.</span>
        </h1>

        <p className="text-gray-400 mb-10">
          Capture your thoughts, one note at a time.
        </p>

        <form
          onSubmit={submitHandler}
          className="flex flex-col gap-5"
        >

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300">
              Note Heading
            </label>

            <input
              type="text"
              placeholder="Enter note heading..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl bg-gray-800 border border-gray-700 px-5 py-3 outline-none focus:border-yellow-400 transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300">
              Note Details
            </label>

            <textarea
              placeholder="Write your thoughts here..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows="6"
              className="w-full rounded-xl bg-gray-800 border border-gray-700 px-5 py-3 outline-none resize-none focus:border-yellow-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-300 active:scale-95 transition text-gray-900 font-bold py-3 rounded-xl"
          >
            + Add Note
          </button>

        </form>
      </div>

      {/* Right Section - Recent Notes */}
      <div className="w-full lg:w-1/2 bg-[#1f2937] p-6 sm:p-10 lg:p-14 lg:border-l border-gray-700">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">
            Recent Notes
          </h2>

          <span className="text-sm bg-gray-700 px-4 py-2 rounded-full text-gray-300">
            {tasks.length} Notes
          </span>
        </div>

        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-64 text-center">
            <div className="text-6xl mb-4">📝</div>

            <h3 className="text-xl font-semibold text-gray-300">
              No notes yet!
            </h3>

            <p className="text-gray-500 mt-2">
              Your saved notes will appear here.
            </p>
          </div>
        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-5">

            {tasks.map((elem) => (

              <div
                key={elem.id}
                className="relative min-h-52 bg-yellow-200 text-gray-900 rounded-xl p-5 shadow-lg hover:-translate-y-1 transition duration-300"
              >

                <h3 className="text-xl font-bold break-words pr-6">
                  {elem.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap break-words text-gray-700">
                  {elem.details}
                </p>

                <p className="mt-5 text-xs text-gray-500">
                  {elem.date}
                </p>

                <button
                  onClick={() => deleteHandler(elem.id)}
                  className="absolute top-3 right-3 text-gray-600 hover:text-red-600 font-bold text-lg"
                  title="Delete note"
                  aria-label={`Delete ${elem.title}`}
                >
                  ×
                </button>

              </div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default App;
