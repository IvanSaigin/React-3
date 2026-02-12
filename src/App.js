import React from 'react';

const mode = process.env.REACT_APP_CALC_MODE_AST === 'true';

const Calculate = React.lazy(() => {

  if (mode === true) { // или просто if (mode)
    return import('./ASTCalculate'); // с большой буквы!
  } else {
    return import('./SimpleCalculate'); // с большой буквы!
  }
});

function App() {
  return (
    <React.Suspense fallback={<div>Загрузка...</div>}>
      <Calculate />
    </React.Suspense>
  );
}

export default App;