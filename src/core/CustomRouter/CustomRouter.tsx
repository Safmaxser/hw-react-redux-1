import { useState, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { Router } from 'react-router';
import { history } from '../../utils/history';

export type CustomRouterProps = {
  history: typeof history,
  children: ReactNode
}

export function CustomRouter({ history, children }: CustomRouterProps) {
  const [state, setState] = useState({
    action: history.action,
    location: history.location,
  });
  useLayoutEffect(() => history.listen(setState), [history]);

  return (
    <Router
      location={state.location}
      navigationType={state.action}
      navigator={history}
    >
      {children}
    </Router>
  );
}
