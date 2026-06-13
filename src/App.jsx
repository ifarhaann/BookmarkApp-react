import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmark, setBookmark] = useState(() => {
    const save = localStorage.getItem('bookmark')
    return save ? JSON.parse(save) : []
  })
  const [error, setError] = useState(false)

  useEffect(() => {
    localStorage.setItem('bookmark', JSON.stringify(bookmark))
  }, [bookmark])

  function handleInputs(e) {
    e.preventDefault();
    if (title === '' || url === '') {
      setError(true)
    } else {
      setError(false)
      let copyBookmark = [...bookmark]
      copyBookmark.push({ title, url })
      setBookmark(copyBookmark)
      setTitle('')
      setUrl('')
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-10 sm:py-16 flex flex-col items-center">

      <div className="w-full max-w-md flex flex-col gap-6">

        <h1 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight text-center">
          Bookmarks <span className="h-3 px-3 text-sm  bg-red-500/20  rounded-full">{bookmark.length}</span>
        </h1>

        {/* Form Card */}
        <form
          onSubmit={(e) => {
            handleInputs(e)
          }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/30 p-5 sm:p-6 flex flex-col gap-4"
        >
          {/* Title Input */}
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
              }}
              className="peer w-full bg-white/5 border border-white/15 rounded-lg px-4 pt-5 pb-2 text-white text-sm sm:text-base placeholder-transparent outline-none focus:border-violet-400 focus:bg-white/10 transition-colors"
            />
            <label
              className="absolute left-4 top-3.5 text-white/40 text-sm transition-all duration-150
              peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-violet-300
              peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-violet-300"
            >
              Title
            </label>
          </div>

          {/* URL Input */}
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
              }}
              className="peer w-full bg-white/5 border border-white/15 rounded-lg px-4 pt-5 pb-2 text-white text-sm sm:text-base placeholder-transparent outline-none focus:border-violet-400 focus:bg-white/10 transition-colors"
            />
            <label
              className="absolute left-4 top-3.5 text-white/40 text-sm transition-all duration-150
              peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:text-violet-300
              peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:text-violet-300"
            >
              URL
            </label>
          </div>

          {error && (
            <p className="text-red-400 text-sm -mt-1 text-center">Can't save empty bookmark</p>
          )}

          <button className="bg-violet-500 hover:bg-violet-400 transition-colors text-white font-medium rounded-lg py-2.5 text-sm sm:text-base">
            Save
          </button>
        </form>

        {/* Empty State */}
        {bookmark.length == 0 && (
          <p className="text-white/40 text-sm text-center bg-black/10 py-5 rounded-full">
            No saved bookmark — add above
          </p>
        )}

        {/* Bookmark Grid */}
        {bookmark.length!=0 && <button
                  onClick={() => {
                    let copyBookmark = [...bookmark]
                    copyBookmark.splice(0,bookmark.length)
                    setBookmark(copyBookmark)
                  }}
                  className="self-start mt-1 bg-red-500/50 hover:bg-red-500/30 text-red-300 text-sm px-3 py-1.5 rounded-lg transition-colors self-end"
                >
                  Clear all
        </button>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {bookmark.map((b, id) => {
            return (
              <div
                key={id}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col gap-2 min-w-0"
              >
                <h1 className="text-white font-medium text-sm sm:text-base break-words min-w-0">
              {b.title}
                </h1>
                <p className="text-violet-300/70 text-xs sm:text-sm break-all min-w-0">
                  URL: {b.url}
                </p>
                <button
                  onClick={() => {
                    let copyBookmark = [...bookmark]
                    copyBookmark.splice(id, 1)
                    setBookmark(copyBookmark)
                  }}
                  className="self-start mt-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs px-3 py-1.5 rounded-lg transition-colors"
                >
                  Unsave
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}

export default App;