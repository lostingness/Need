export default async function handler(req, res) {
    const { number } = req.query;
    if (!number) return res.status(400).json({ status: 'error', message: 'Missing number' });

    const upstream = `http://13.234.33.39:5000/lookup?number=${encodeURIComponent(number)}`;
    const upstreamRes = await fetch(upstream);
    const data = await upstreamRes.json();
    res.status(200).json(data);
}