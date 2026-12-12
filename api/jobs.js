module.exports = async (req, res) => {
  const { query = "", country = "eg" } = req.query;
  if (!query) return res.status(400).json({ error: "اكتبي كلمة بحث" });
  try {
    const url = "https://jsearch.p.rapidapi.com/search-v2?" + new URLSearchParams({
      query, country, date_posted: "month"
    });
    const r = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
      }
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data.message || "مشكلة في المصدر" });
    const jobs = Array.isArray(data.data) ? data.data : (data.data && data.data.jobs) || [];
    res.status(200).json({ jobs });
  } catch (e) {
    res.status(500).json({ error: "حصلت مشكلة، جربي تاني" });
  }
};
