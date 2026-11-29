export default function TodoList({ prioritiesEnabled }) {
  if (prioritiesEnabled) {
    return (
      <main>
        <h1>Team Tasks</h1>
        <h2>High priority</h2>
        <ul>
          <li>Submit the hackathon video <span className="badge">High</span></li>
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
