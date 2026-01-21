export const fetchitems = async (page, limit=10) => {
    await new Promise(res=> 
        setTimeout(res, 800));

        const start = (page-1)*limit;
        const total =50;
        if (start >= total) return [];
        return Array.from({ length : limit} , (_, i) => ({
            id : start + i + 1,
            title: 'Item ${start + i + 1}'
        }));
    };