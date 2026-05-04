function FeedbackList({ feedbacks }) {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Submitted Feedback</h2>

      {feedbacks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No feedback yet</p>
      ) : (
        feedbacks.map((fb, index) => (
          <div key={index} className="feedback-card">
            <p><strong>Name:</strong> {fb.name}</p>
            <p><strong>Email:</strong> {fb.email}</p>
            <p><strong>Contact:</strong> {fb.contact}</p>
            <p><strong>Message:</strong> {fb.message}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default FeedbackList;