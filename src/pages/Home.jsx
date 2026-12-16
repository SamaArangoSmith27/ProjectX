import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import PostCard from "../components/PostCard";

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [selectedKind, setSelectedKind] = useState("all");

    useEffect(() => {
        async function loadPosts() {
            const { data, error } = await supabase
                .from("posts")
                .select("id, daycareName:daycare_name, kind, date, startTime:start_time, endTime:end_time, ageGroup:age_group, qualificationsRequired:qualifications_required, paid");

            if (error) {
                console.error("Could not load posts:", error);
                return;
            }

            setPosts(data);
        }

        loadPosts();
    }, []);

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