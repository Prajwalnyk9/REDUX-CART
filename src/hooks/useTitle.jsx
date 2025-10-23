import { useEffect } from "react";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | REDUX CART`;
  }, [title]);
  return null;
};
