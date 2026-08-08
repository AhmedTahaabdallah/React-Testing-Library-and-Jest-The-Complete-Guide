import { renderHook, act } from '@testing-library/react';
import useUsers from './useUsers';

test("it adds a user", () => {
  const { result } = renderHook(() => useUsers());

  act(() => {
    result.current.onUserAdd({
      name: "jane",
      email: "jane@jane.com",
    });
  });

  expect(result.current.users).toHaveLength(1);
});