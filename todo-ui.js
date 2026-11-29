export default function TodoList({ prioritiesEnabled }) {
  if (prioritiesEnabled) {
    return (
      <main>
        <h1>Team Tasks</h1>
        <h2>High priority</h2>
        <p>Showing high-priority tasks only.</p>
        <ul>
          <li>Submit the hackathon video <span className="badge">High</span></li>
          <li>Review the pull request <span className="badge">High</span></li>
        </ul>
        <h2>Medium priority</h2>
        <ul>
          <li>Update the README <span className="badge">Medium</span></li>
        </ul>
      </main>
    );
  }

  return (
    <main>
      <h1>Team Tasks</h1>
      <ul>
        <li>Submit the hackathon video</li>
        <li>Review the pull request</li>
        <li>Update the README</li>
      </ul>
    </main>
  );
}
