
const nonBlockingForEach = (items, cb, chunkSize = 10000) => {
  let currentIndex = 0;

  const iterate = () => {
    const endIndex = Math.min(currentIndex + chunkSize, items.length);

    while (currentIndex < endIndex) {
      cb?.(items[currentIndex], currentIndex, items)
      currentIndex++
    }

    if (currentIndex < items.length) {
      setImmediate(iterate);
    }
  };

  iterate();
};

process.on('exit', () => console.timeEnd('took'))

for (let i = 0; i < 100; i++) {
  setTimeout(() => console.log('I am timeout', i), i * 100)
}

const mockArray = new Array()
mockArray.length = 1e9

console.time('took')
mockArray.forEach(() => {})
// nonBlockingForEach(mockArray, () => {})
