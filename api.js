import fetch from "node-fetch";

export default async function handler(req, res) {
  const { category = "general", q = "" } = req.query;

  const API_KEY = process.env.GNEWS_API_KEY;

  const url = q
    ? `https://gnews.io/api/v4/search?q=${q}&lang=en&apikey=${API_KEY}`
    : `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&apikey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
}
