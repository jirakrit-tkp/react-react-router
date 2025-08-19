import EditProductForm from "../components/EditProductForm";
import { Link } from "react-router-dom";

function EditProductPage() {

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm />
      <button><Link to="/">Back to Home</Link></button>
    </div>
  );
}

export default EditProductPage;
