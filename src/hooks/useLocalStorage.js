import React from "react";
import { readJson, writeJson } from "../lib/storage.js";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = React.useState(() => readJson(key, initialValue));

  React.useEffect(() => {
    writeJson(key, value);
  }, [key, value]);

  return [value, setValue];
}
