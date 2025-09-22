import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { actions, selectItems } from '../cartSlice.js';

export default function CartPersistence() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart_state');
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch(actions.hydrate(parsed));
      }
    } catch {}
  }, [dispatch]);

  useEffect(() => {
    const ctrl = new AbortController();
    if (!ctrl.signal.aborted) {
      localStorage.setItem('cart_state', JSON.stringify({ items }));
    }
    return () => ctrl.abort();
  }, [items]);

  return null;
}
