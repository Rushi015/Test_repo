export default function TodoList({ prioritiesEnabled }) {
  return (
    <main>
      <h1>Team Tasks</h1>
      {prioritiesEnabled && <p>Priority preview enabled</p>}
      <ul>
        <li>Submit the hackathon video</li>
        <li>Review the pull request</li>
        <li>Update the README</li>
      </ul>
    </main>
  );
}
