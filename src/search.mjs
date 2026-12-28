// A multi-word query can span the name, summary and extra terms.
export function rank(fields, words) {
  let text = '';
  return fields.findIndex(field => {
    text += ' ' + field;
    return words.every(word => text.includes(word));
  });
}
