import CreateProductForm from "../components/CreateProductForm";
import { Link } from "react-router-dom"

function CreateProductPage() {
  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm />
      <button><Link to="/">Back to Home</Link></button>
    </div>
  );
}

export default CreateProductPage;
