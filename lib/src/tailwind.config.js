module.exports = {
  darkMode: 'class',
  content: [__dirname + '/../../index.html'],
  safelist: [2, 3, 4, 5, 6].map(n => 'md:grid-cols-' + n)
};
