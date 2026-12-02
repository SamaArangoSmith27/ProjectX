import "./PostCard.css";

const kindLabels = {
    shift_cover: "Shift cover needed!",
    extra_help: "Extra help needed!",
    volunteer_practicum: "Volunteer / practicum spot!",
};

export default function PostCard({ post }) {
    return (
        <div className={`post-card ${post.kind}`}>
            <h3>{kindLabels[post.kind]}</h3>
            <p><strong>{post.daycareName}</strong></p>
            <p>📅 {post.date}</p>
            <p>🕗 {post.startTime} – {post.endTime}</p>
            <p>👶 Age group: {post.ageGroup}</p>
            <p>{post.paid ? "💰 Paid" : "🎓 Unpaid – experience hours"}</p>
            <p><strong>Requires:</strong> {post.qualificationsRequired.join(", ")}</p>
        </div>
    );
}