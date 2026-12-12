module.exports = async (req, res) => {
  const { query = "", country = "eg" } = req.query;
  if (!query) return res.status(400).json({ error: "اكتبي كلمة بحث" });
  try {
    const url = "https://jsearch.p.rapidapi.com/search?" + new URLSearchParams({
      query, country, num_pages: "2", date_posted: "month"
    });
    const r = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
      }
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data.message || "مشكلة في المصدر" });
    res.status(200).json({ jobs: data.data || [] });
  } catch (e) {
    res.status(500).json({ error: "حصلت مشكلة، جربي تاني" });
  }
};
