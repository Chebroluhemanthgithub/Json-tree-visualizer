
export const parseJsonPath = (path) => {
  if (!path.startsWith("$")) return [];
  const pathSeg = [];
  let current = path.slice(1), i = 0;

  while (i < current.length) {
    if (current[i] === ".") {
      i++;
      let end = i;
      while (end < current.length && current[end] !== "." && current[end] !== "[") end++;
      pathSeg.push({ type: "key", value: current.slice(i, end) });
      i = end;
    } else if (current[i] === "[") {
      i++;
      let end = i;
      while (end < current.length && current[end] !== "]") end++;
      if (end >= current.length) return [];
      pathSeg.push({ type: "index", value: current.slice(i, end) });
      i = end + 1;
    } else i++;
  }
  return pathSeg;
};
