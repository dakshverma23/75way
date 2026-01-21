import React, { useState, useEffect } from 'react';
import useInfiniteScroll from '../../hooks/infitnitescroll';
import { fetchitems } from '../../api/fetchitems';
import './infinitescroll.css';

const InfiniteScroll = () => {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState(null);

    const loadMore = async () => {
        if (loading || !hasMore) return;
        try {
            setLoading(true);
            setError(null);
            const res = await fetch('http://localhost:5000/api/items?page=${page}&limit=10');
            if (!res.ok){
                throw new Error ("failed to fetch from data");
            }
            const data = await res.json ();
            setItems(prev => [...prev, ...data]);
            setHasMore(data.length > 0);
            setPage(prev => prev +1);
        } catch (err){            
            setError("something went wrong ");
        } finally {
            setLoading (false);
        }    

    }
    const lastItemRef = useInfiniteScroll (loading , hasMore ,loadMore);
    useEffect(() => {
        loadMore();
    }, []);
    return (
        <div classname = "container">
            <h2> infinite scroll</h2>
            {items.map((item, index)=> {
                if (index === items.length - 1 ){
                    return (
                        <div ref ={lastItemRef} key = {item.id} classname = "card">
                            
                    )
                }
            })}
        </div>
    )