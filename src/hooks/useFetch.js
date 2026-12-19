import { useEffect, useState } from "react";

// Pass the function itself: useFetch(getDishes). NOT useFetch(() => getDishes()).
export default function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    // setLoading(true);

    fetcher()
      .then((result) => {
        if (!ignore) {
          setData(result);
          setError(null);
        }
      })
      .catch(() => {
        if (!ignore) setError("Something went wrong. Please try again.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // cleanup: ignore old results if the component goes away
    return () => {
      ignore = true;
    };
  }, [fetcher]);

  return { data, loading, error };
}
