function validateInput(text) {
  return typeof text === 'string' && text.trim().length > 3;
}

module.exports = validateInput;