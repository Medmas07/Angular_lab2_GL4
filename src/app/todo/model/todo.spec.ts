import { Todo } from './todo';

describe('Todo', () => {
  it('should represent a valid todo value', () => {
    // Todo est une interface TypeScript, donc une valeur typée et non une classe à instancier.
    const todo: Todo = { id: 1, name: 'Réviser', content: 'TP2', status: 'waiting' };
    expect(todo.status).toBe('waiting');
  });
});
