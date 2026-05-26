export default async function handler(req, res) {
    const { number } = req.query;
    if (!number) {
        return res.status(400).json({ status: 'error', message: 'Missing "number" parameter' });
    }

    try {
        const response = await fetch(`http://13.234.33.39:5000/lookup?number=${encodeURIComponent(number)}`);
        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(502).json({ status: 'error', message: 'Upstream unreachable', upstream_error: error.message });
    }
}