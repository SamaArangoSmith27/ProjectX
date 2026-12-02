import { useState } from "react";
import { posts } from "../data/mockData";
import PostCard from "../components/PostCard";

export default function Home() {
    const [selectedKind, setSelectedKind] = useState("all");

    const visiblePosts = posts.filter((post) => selectedKind === "all" || post.kind === selectedKind);

    return (
        <div className="page">
            <h1>Open Alerts</h1>

            <div className="filter-bar">
                <button onClick={() => setSelectedKind("all")}>All</button>
                <button onClick={() => setSelectedKind("shift_cover")}>Shift Cover</button>
                <button onClick={() => setSelectedKind("extra_help")}>Extra Help</button>
                <button onClick={() => setSelectedKind("volunteer_practicum")}>Volunteer / Practicum</button>
            </div>

            <div className="post-list">
                {visiblePosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}