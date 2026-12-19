import useFetch from "./hooks/useFetch";
import { getDishes } from "./services/api";
export default function App() {
  const { data, loading, error } = useFetch(getDishes);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  return <p>Dishes loaded: {data.length}</p>;
}
