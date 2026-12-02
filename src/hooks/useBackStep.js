import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';

/**
 * Makes an in-page view change (a tab, an opened editor, a selected item) a browser
 * history step, so Back returns to the previous view before leaving the page.
 *
 * key       unique name for this piece of state on the page
 * value     current state; setValue its setter
 * empty     the "closed" / default value (null, '', or the first tab)
 * serialize turns the value into something small to keep in history (default: as is)
 * restore   turns that back into a value when going Forward; omit to only support Back
 */
export default function useBackStep(key, value, setValue, { empty = null, serialize = v => v, restore } = {}) {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const emptyKey = serialize(empty) ?? null;
  const current = serialize(value) ?? null;
  const previous = useRef(current);
  const fromHistory = useRef(false);
  const pushed = useRef(false);
  const here = `${location.pathname}${location.search}${location.hash}`;

  // The user changed the view: add a history step (or step back when they close what they opened).
  useEffect(() => {
    if (Object.is(previous.current, current)) return;
    const was = previous.current;
    previous.current = current;
    if (fromHistory.current) { fromHistory.current = false; return; }
    const usr = window.history.state?.usr || {};
    const steps = usr.steps || {};
    if (Object.is(current, emptyKey) && pushed.current && Object.is(steps[key], was)) {
      pushed.current = false;
      navigate(-1);
      return;
    }
    pushed.current = !Object.is(current, emptyKey);
    navigate(here, { replace: !pushed.current, state: { ...usr, steps: { ...steps, [key]: current } } });
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  // Back / Forward: show the view that history step recorded.
  useEffect(() => {
    if (navigationType !== 'POP') return;
    const target = location.state?.steps?.[key] ?? emptyKey;
    if (Object.is(target, current)) return;
    if (Object.is(target, emptyKey)) { fromHistory.current = true; pushed.current = false; setValue(empty); return; }
    const next = restore ? restore(target) : (typeof target === 'object' ? undefined : target);
    if (next === undefined || next === null) return;
    fromHistory.current = true;
    setValue(next);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
}
