import { useEffect, useState } from 'react';
import { AppDataState, loadAppDataStore, subscribeAppDataStore } from './AppDataStore';

export function useSharedStore(): AppDataState {
  const [state, setState] = useState<AppDataState>(() => loadAppDataStore());
  useEffect(() => subscribeAppDataStore(setState), []);
  return state;
}
