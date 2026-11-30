import { posts } from "../data/mockData";
import PostCard from "../components/PostCard";

export default function Home() {
    return (
        <div>
            <h1>Open Alerts</h1>

            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}