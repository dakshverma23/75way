const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const Total_Items =50;

app.get('/api/items', (req, res) => { const page =Number(req.query.page) || 1;
    const limit =Number(req.query.limit) || 10;
    const start = (page-1)*limit;
    const end = start + limit;
    const items = Array.from({ length: Total_Items }, (_, i) => ({
        id: i + 1,
        title: `Item ${i + 1}`
    }));
    res.json(items.slice(start, end));
});
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});