export function objectNames(model, type) {
  const bytes = model.names;
  const decoder = new TextDecoder();
  return Array.from(model[`name_${type}adr`], (i) => {
    if (i < 0) return '';
    let end = i;
    while (end < bytes.length && bytes[end] !== 0) end++;
    return decoder.decode(bytes.subarray(i, end)).replace(/^arm\//, '');
  });
}
