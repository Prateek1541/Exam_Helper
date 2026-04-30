import { useState } from 'react';

function App() {
  const [searchWord, setSearchWord] = useState('');
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchWord) return;

    setLoading(true);
    setError('');
    setWordData(null);

    try {
      const response = await fetch('http://localhost:5000/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: searchWord }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();
      setWordData(data);
    } catch (err) {
      setError("AI couldn't process that word. Please try another one.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans">
      <div className="max-w-2xl w-full space-y-8">
        
        {/* Header section */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Vocab Builder</h1>
          <p className="text-gray-600">Master new words for your competitive exams.</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            placeholder="Type a word (e.g., Resilient)"
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors shadow-sm"
          >
            {loading ? 'Thinking...' : 'Search'}
          </button>
        </form>

        {/* Error Message */}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {/* Results Card */}
        {wordData && (
          <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 capitalize mb-4">
              {wordData.content || searchWord}
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Meaning</h3>
                <p className="text-lg text-gray-800 mt-1">{wordData.meaning}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Hindi Meaning</h3>
                <p className="text-2xl font-medium text-blue-800 mt-1">{wordData.hindiMeaning}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Example</h3>
                <p className="text-gray-800 italic border-l-4 border-blue-500 pl-4 mt-2">
                  "{wordData.example}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Synonyms</h3>
                  <div className="flex flex-wrap gap-2">
                    {wordData.synonyms?.map((syn, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {syn}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Antonyms</h3>
                  <div className="flex flex-wrap gap-2">
                    {wordData.antonyms?.map((ant, idx) => (
                      <span key={idx} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                        {ant}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;