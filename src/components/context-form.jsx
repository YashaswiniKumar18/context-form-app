import ContextFields from "./context-fields";
import ContextBtn from "./context-btn";

export default function ContextForm() {
  return (
    <div className="form-container">
      <h2>React Context Form</h2>
      <ContextFields />
      <ContextBtn />
    </div>
  );
}