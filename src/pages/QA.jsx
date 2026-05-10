import { useState, useEffect } from "react";
import Accordion from "../components/Shared/Accordion";
import { supabase } from "../libs/supabase";
import { Icon, Icons } from "../components/UI/Icons";

export default function QA({ dark }) {
  const [search, setSearch] = useState("");
  const [qaData, setQaData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [form, setForm] = useState({ 
    question: "", 
    answer: "", 
    category: "General", 
    chapter: 1 
  });

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setQaData(data);
    setLoading(false);
  };

  const handleAddQA = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from("questions")
      .insert([form])
      .select();

    if (!error) {
      setQaData([data[0], ...qaData]);
      setForm({ question: "", answer: "", category: "General", chapter: 1 });
      setShowForm(false);
    }
  };

  const filteredItems = qaData.filter(item => 
    item.question.toLowerCase().includes(search.toLowerCase()) ||
    item.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header & Add Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-xl font-bold ${dark ? "text-white" : "text-gray-800"}`}>Defense Q&A</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-[#c72321] text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-all"
        >
          <Icon d={showForm ? Icons.x : Icons.plus} size={16} />
          {showForm ? "Cancel" : "Add Question"}
        </button>
      </div>

      {/* Add Question Form */}
      {showForm && (
        <form onSubmit={handleAddQA} className={`mb-8 p-5 rounded-2xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200 shadow-sm"}`}>
          <div className="grid gap-4">
            <textarea 
              placeholder="Enter Question"
              className={`w-full p-3 rounded-xl border ${dark ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-100"}`}
              value={form.question}
              onChange={e => setForm({...form, question: e.target.value})}
              required
            />
            <textarea 
              placeholder="Enter Answer"
              className={`w-full p-3 rounded-xl border ${dark ? "bg-gray-700 border-gray-600 text-white" : "bg-gray-50 border-gray-100"}`}
              value={form.answer}
              onChange={e => setForm({...form, answer: e.target.value})}
              required
            />
            <div className="flex gap-4">
              <select 
                className={`flex-1 p-2 rounded-xl border ${dark ? "bg-gray-700 border-gray-600" : "bg-gray-50"}`}
                value={form.chapter}
                onChange={e => setForm({...form, chapter: parseInt(e.target.value)})}
              >
                {[1, 2, 3, 4, 5].map(num => <option key={num} value={num}>Chapter {num}</option>)}
              </select>
              <button type="submit" className="bg-[#c72321] text-white px-6 py-2 rounded-xl font-bold">Save Question</button>
            </div>
          </div>
        </form>
      )}

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute left-3 top-3.5 text-gray-400">
          <Icon d={Icons.search} size={18} />
        </div>
        <input 
          className={`w-full pl-10 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#c72321] outline-none transition-all ${dark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-100"}`}
          placeholder="Search by keyword, chapter, or category..." 
          value={search}
          onChange={e => setSearch(e.target.value)} 
        />
      </div>

      {/* Accordion List */}
      <div className="flex flex-col gap-3">
        {loading ? (
          <p className="text-center py-10 opacity-50">Loading questions...</p>
        ) : filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Accordion 
              key={item.id} 
              title={item.question} 
              dark={dark}
              badge={`Chapter ${item.chapter} • ${item.category}`}
            >
              <div className={`p-4 rounded-xl ${dark ? "bg-gray-900/50" : "bg-gray-50"}`} style={{ borderLeft: "4px solid #c72321" }}>
                <p className={`text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-700"}`}>
                  {item.answer}
                </p>
              </div>
            </Accordion>
          ))
        ) : (
          <p className="text-center py-10 opacity-50">No questions found matching your search.</p>
        )}
      </div>
    </div>
  );
}