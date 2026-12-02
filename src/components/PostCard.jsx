import "./PostCard.css";

// 👉 1. Make a lookup object that turns each post.kind into a friendly label
const kindLabels = {
    extra_help: "Extra help needed!",
    shift_cover: "Shift cover needed!",
    volunteer_practicum: "Volunteer / Practicum Spot.",
};

export default function PostCard({ post }) {
    return (
        <div className={`post-card ${post.kind}`}>

            {/* 👉 3. Show the kind label */}
            <h3>{kindLabels[post.kind]}</h3>
            {/* 👉 4. Daycare name, date, start–end time, age group */}
            <p><strong> {post.daycareName} </strong></p>
            <p> {post.date} </p>
            <p> Age group: {post.ageGroup} </p>
            <p> {post.startTime} - {post.endTime} </p>
            {/* 👉 5. "Paid" or "Unpaid – experience hours" */}
            <p>{post.paid ? "Paid" : "Unpaid - experience hours"}</p>
            {/* 👉 6. Bonus: qualifications. They're an array, so .join(", ") works */}
            <p>{post.qualificationsRequired.join(", ")}</p>

        </div>
    );
}